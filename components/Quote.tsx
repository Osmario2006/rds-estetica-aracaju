"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { services, vehicles, whatsappUrl } from "@/lib/catalog";
import "./quote.css";

function useQuoteLink(service: string, vehicle: string) {
  const expected = whatsappUrl(service, vehicle);
  const [link, setLink] = useState("");

  useEffect(() => {
    const controller = new AbortController();
    const params = new URLSearchParams({ service, vehicle });
    const timer = window.setTimeout(() => controller.abort(), 5000);

    async function loadQuote() {
      try {
        const response = await fetch(`/api/orcamento?${params}`, {
          signal: controller.signal,
          redirect: "error",
        });
        if (!response.ok) return;
        const payload: unknown = await response.json();
        if (!payload || typeof payload !== "object" || !("url" in payload)) return;
        const { url } = payload;
        if (typeof url !== "string" || url !== expected || controller.signal.aborted) return;
        const parsed = new URL(url);
        if (parsed.origin === "https://wa.me" && parsed.pathname === "/5579999575737") {
          setLink(url);
        }
      } catch {
        // Keep the locally composed link available on slow or unavailable connections.
      } finally {
        window.clearTimeout(timer);
      }
    }

    void loadQuote();
    return () => {
      controller.abort();
      window.clearTimeout(timer);
    };
  }, [service, vehicle, expected]);

  return link === expected ? link : expected;
}

export default function Quote({ initialService, onClose }: {
  initialService: string;
  onClose: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [service, setService] = useState(
    () => services.find(({ id }) => id === initialService)?.id ?? services[0].id,
  );
  const [carType, setCarType] = useState("Carro");
  const isMoto = service === "motos";
  const vehicle = isMoto ? "Moto" : carType;
  const href = useQuoteLink(service, vehicle);
  const message = new URL(href).searchParams.get("text");

  useLayoutEffect(() => {
    const el = dialog.current!;
    const trigger = document.activeElement;
    const root = document.documentElement;
    const previous = root.style.overflow;
    root.style.overflow = "hidden";
    el.showModal();
    return () => {
      el.close();
      root.style.overflow = previous;
      if (trigger instanceof HTMLElement && trigger.isConnected) {
        trigger.focus({ preventScroll: true });
      }
    };
  }, []);

  return (
    <dialog
      ref={dialog}
      className="rds-quote"
      aria-labelledby="rds-quote-heading"
      onCancel={(event) => { event.preventDefault(); onClose(); }}
      onClick={(event) => { if (event.target === event.currentTarget) onClose(); }}
    >
      <div className="rq-content">
        <div className="rq-heading">
          <h2 id="rds-quote-heading">Solicitar orçamento</h2>
          <button className="rq-close" type="button" aria-label="Fechar orçamento" onClick={onClose}>
            <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" aria-hidden="true">
              <path d="M5 5l14 14M19 5L5 19" />
            </svg>
          </button>
        </div>
        <p className="rq-info">Confirme o valor e o horário com a RDS pelo WhatsApp.</p>
        <fieldset>
          <legend>Serviço</legend>
          <div className="rq-options">
            {services.map(({ id, title, price }) => (
              <label key={id}>
                <input type="radio" name="rq-service" value={id} checked={service === id} onChange={() => setService(id)} />
                <span className="rq-service">
                  {title}
                  <span className="rq-price">{price.replace("R$ ", "R$\u00a0")}</span>
                </span>
              </label>
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend>Veículo</legend>
          <div className="rq-options">
            {vehicles.filter((name) => (name === "Moto") === isMoto).map((name) => (
              <label key={name}>
                <input type="radio" name="rq-vehicle" value={name} checked={vehicle === name} onChange={() => setCarType(name)} />
                <span>{name}</span>
              </label>
            ))}
          </div>
        </fieldset>
        <details className="rq-preview">
          <summary>Conferir mensagem</summary>
          <p aria-live="polite">{message}</p>
        </details>
        <a className="rq-whatsapp" href={href} target="_blank" rel="noopener noreferrer">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path fillRule="evenodd" d="M12.06 1.05A10.92 10.92 0 0 0 2.6 17.43L1 23.25l5.96-1.56A10.92 10.92 0 1 0 12.06 1.05Zm0 1.85a9.07 9.07 0 1 1-4.52 16.94l-.34-.2-3.54.94.95-3.46-.22-.36A9.07 9.07 0 0 1 12.06 2.9Z" />
            <path d="M9.5 7.34c-.2-.45-.4-.46-.6-.46h-.52c-.26 0-.52.1-.76.35-.31.35-1.12 1.11-1.12 2.64 0 1.55 1.14 3.04 1.3 3.23.17.25 2.21 3.49 5.45 4.64 2.68.97 3.21.42 3.8.08.66-.41 1.1-1.43 1.12-2.09.01-.23-.1-.37-.34-.49l-2.26-1.1c-.28-.11-.44-.12-.62.13l-1 1.2c-.16.19-.34.21-.63.08a8.3 8.3 0 0 1-3.88-3.37c-.16-.27-.02-.42.12-.59.34-.4.89-.95.89-1.28 0-.18-.07-.33-.14-.51Z" />
          </svg>
          Abrir WhatsApp
        </a>
      </div>
    </dialog>
  );
}
