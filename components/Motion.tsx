"use client";

import { useEffect } from "react";
import "./motion.css";

const clamp = (n: number, min: number, max: number) => Math.max(min, Math.min(max, n));

function bindMotion() {
  const listeners = new AbortController();
  const options = { passive: true, signal: listeners.signal };
  const hero = document.getElementById("inicio");
  const layers = hero?.querySelectorAll<HTMLElement>("[data-parallax]");
  let frame = 0;
  let previous = -1;

  function paintHero() {
    frame = 0;
    if (!hero || !layers?.length) return;
    const { top, height } = hero.getBoundingClientRect();
    const p = clamp(-top / Math.max(1, height), 0, 1);
    if (previous === p) return;
    previous = p;
    layers.forEach(layer => {
      // The foam sweeps diagonally over the same car as the visitor scrolls to the washes.
      const wash = clamp((p - .015) / .49, 0, 1);
      layer.style.setProperty("--wash", (wash * 116 - 8).toFixed(2) + "%");
      layer.style.setProperty("--rds-scale", (1.03 + p * 0.1).toFixed(4));
      layer.style.setProperty("--rds-travel", (p * 5.5).toFixed(3) + "%");
    });
  }

  function queuePaint() {
    if (!frame) frame = requestAnimationFrame(paintHero);
  }

  let heroObserver: IntersectionObserver | undefined;
  if (hero && layers?.length) {
    paintHero();
    if (typeof IntersectionObserver !== "undefined") {
      heroObserver = new IntersectionObserver(([entry]) => {
        if (listeners.signal.aborted) return;
        if (entry.isIntersecting) {
          window.addEventListener("scroll", queuePaint, options);
          window.addEventListener("resize", queuePaint, options);
        } else {
          window.removeEventListener("scroll", queuePaint);
          window.removeEventListener("resize", queuePaint);
        }
        queuePaint();
      }, { rootMargin: "128px 0px" });
      heroObserver.observe(hero);
    } else {
      window.addEventListener("scroll", queuePaint, options);
      window.addEventListener("resize", queuePaint, options);
    }
  }

  // Visible by default. Only animate items that enter from below after hydration.
  const reveals = document.querySelectorAll<HTMLElement>("[data-reveal]");
  const observer = typeof IntersectionObserver !== "undefined" ? new IntersectionObserver(entries => {
    if (listeners.signal.aborted) return;
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      const el = entry.target as HTMLElement;
      observer?.unobserve(el);
      if (entry.boundingClientRect.top < 0 || el.matches(":focus-within")) continue;
      const delay = clamp(Number(el.dataset.reveal) || 0, 0, 240);
      el.style.setProperty("--rds-delay", delay + "ms");
      el.classList.add("rds-revealing");
      el.addEventListener("animationend", () => el.classList.remove("rds-revealing"),
        { ...options, once: true });
    }
  }, { rootMargin: "0px 0px 32px" }) : null;
  if (observer) {
    for (const el of reveals) {
      if (el.getBoundingClientRect().top >= window.innerHeight) observer.observe(el);
    }
  }

  const targets = document.querySelectorAll<HTMLElement>("[data-tilt], [data-magnet]");
  if (matchMedia("(hover: hover) and (pointer: fine)").matches) {
    for (const el of targets) {
      let pending = 0;
      const isButton = el.hasAttribute("data-magnet");
      function rest() {
        cancelAnimationFrame(pending);
        el.style.removeProperty("--rds-x");
        el.style.removeProperty("--rds-y");
      }
      function move(event: PointerEvent) {
        if (event.pointerType !== "mouse") return;
        cancelAnimationFrame(pending);
        pending = requestAnimationFrame(() => {
          const box = el.getBoundingClientRect();
          if (!box.width || !box.height) return;
          const x = clamp((event.clientX - box.left) / box.width * 2 - 1, -1, 1);
          const y = clamp((event.clientY - box.top) / box.height * 2 - 1, -1, 1);
          el.style.setProperty("--rds-x", isButton ? 5 * x + "px" : 3 * x + "deg");
          el.style.setProperty("--rds-y", isButton ? 3 * y + "px" : -2.5 * y + "deg");
        });
      }
      el.addEventListener("pointermove", move, options);
      el.addEventListener("pointerleave", rest, options);
      el.addEventListener("pointercancel", rest, options);
      listeners.signal.addEventListener("abort", rest);
    }
  }

  return () => {
    listeners.abort();
    cancelAnimationFrame(frame);
    heroObserver?.disconnect();
    observer?.disconnect();
    layers?.forEach(el => {
      el.style.removeProperty("--rds-scale");
      el.style.removeProperty("--rds-travel");
    });
    reveals.forEach(el => {
      el.classList.remove("rds-revealing");
      el.style.removeProperty("--rds-delay");
    });
  };
}

export default function Motion() {
  useEffect(() => {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let cleanup: (() => void) | undefined;
    function sync() {
      cleanup?.();
      cleanup = reduced.matches ? undefined : bindMotion();
    }
    sync();
    reduced.addEventListener("change", sync);
    return () => {
      cleanup?.();
      reduced.removeEventListener("change", sync);
    };
  }, []);
  return null;
}
