"use client";

import { useState, type CSSProperties } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Photo from "@/components/Photo";

const views = {
 exterior: {
   label: "Exterior", image: "porsche", size: {width: 1860, height: 845},
   before: "Porsche grafite com poeira e respingos de lama na carroceria",
   after: "Porsche limpo e seco com reflexos na pintura grafite",
 },
 interior: {
   label: "Interior", image: "interior", size: {width: 1536, height: 1024},
   before: "Interior do Porsche com marcas de sapato no tapete e migalhas no banco",
   after: "Interior do Porsche com tapete aspirado e banco de couro caramelo limpo",
 }
};

export default function PorscheCompare({cover = false}: {cover?: boolean}) {
 const [view, setView] = useState<keyof typeof views>(cover ? "exterior" : "interior");
 const [position, setPosition] = useState(50);
 const [animate, setAnimate] = useState(false);
 const {label, image, size, before, after} = views[view];
 function reveal(value: number) {
   setAnimate(true);
   setPosition(current => current===value ? 50 : value);
 }
 function move(value: number) {
   setAnimate(false);
   setPosition(Math.min(100, Math.max(0, value)));
 }
 return <div className={"comparison "+view} data-sweep={animate || undefined}
   style={{"--fraction":position/100} as CSSProperties}>
  <div className="compare-photos" key={view}>
   {/* The second comparison also warms the two interior images for the cover switch. */}
   <Photo name={image} {...size} alt={after} loading="eager" fetchPriority={cover?"high":"low"}/>
   <div className="before-photo">
    <Photo name={image+"-antes"} {...size} alt={before} loading="eager" fetchPriority={cover?"auto":"low"}/>
   </div>
  </div>
  <div className="compare-tools">
   <div className="compare-range">
    <div className="compare-labels" role="group" aria-label={"Comparar "+label.toLowerCase()+" do Porsche"}>
     <button type="button" aria-pressed={position===100} onClick={()=>reveal(100)}>Antes</button>
     <button type="button" aria-pressed={position===0} onClick={()=>reveal(0)}>Depois</button>
    </div>
    <div aria-hidden="true" className="divider">
     <div className="grip"><ChevronLeft/><ChevronRight/></div>
    </div>
    <input type="range" min="0" max="100" step="0.1" value={position}
     aria-label={label+" do Porsche. Arraste para comparar antes e depois da limpeza"}
     aria-valuetext={Math.round(position)+"% antes da limpeza, "+(100-Math.round(position))+"% depois"}
     onKeyDown={e=>{
       const direction = ["ArrowLeft","ArrowDown"].includes(e.key) ? -1 :
         ["ArrowRight","ArrowUp"].includes(e.key) ? 1 : 0;
       if(direction) {
         e.preventDefault();
         move(Math.round(position) + direction * (e.shiftKey ? 10 : 1));
       }
     }}
     onChange={e=>move(e.target.valueAsNumber)}/>
   </div>
   {cover && <div className="view-switch" role="group" aria-label="Vista do Porsche">
    {(["exterior","interior"] as const).map(id=>
     <button key={id} type="button" aria-pressed={view===id} onClick={()=>{
       if(id!==view){setView(id);move(50)}
     }}>{views[id].label}</button>)}
   </div>}
  </div>
 </div>
}
