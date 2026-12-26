"use client";

import { useState, type CSSProperties } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const views = {
 exterior: {
   label: "Exterior", image: "porsche",
   before: "Porsche grafite com poeira e respingos de lama na carroceria",
   after: "Porsche lavado com reflexos na pintura e gotas de água no capô",
 },
 interior: {
   label: "Interior", image: "interior",
   before: "Interior do Porsche com marcas de sapato no tapete e migalhas no banco",
   after: "Interior do Porsche com tapete aspirado e banco de couro caramelo limpo",
 }
};

export default function PorscheCompare({cover = false}: {cover?: boolean}) {
 const [view, setView] = useState<keyof typeof views>(cover ? "exterior" : "interior");
 const [position, setPosition] = useState(50);
 const {label, image, before, after} = views[view];
 const loading = cover ? "eager" : "lazy";
 return <div className={"comparison "+view} style={{"--fraction":position/100} as CSSProperties}>
  <div className="compare-photos" key={view}>
   <img src={"/"+image+".webp"} alt={after} loading={loading} fetchPriority={cover?"high":"auto"} draggable="false"/>
   <div className="before-photo" style={{visibility:position===0?"hidden":"visible"}}>
    <img src={"/"+image+"-antes.webp"} alt={before} loading={loading} draggable="false"/>
   </div>
  </div>
  <div className="compare-tools">
   <div className="compare-range">
    <div className="compare-labels" aria-hidden="true">
     <span style={{opacity: Math.min(1,position/20)}}>Antes</span>
     <span style={{opacity: Math.min(1,(100-position)/20)}}>Depois</span>
    </div>
    <div aria-hidden="true" className="divider"/>
    <div aria-hidden="true" className="grip"><ChevronLeft/><ChevronRight/></div>
    <input type="range" min="0" max="100" value={position}
     aria-label={label+" do Porsche. Arraste para comparar antes e depois da limpeza"}
     aria-valuetext={position+"% antes da limpeza, "+(100-position)+"% depois"}
     onChange={e=>setPosition(e.target.valueAsNumber)}/>
   </div>
   {cover && <div className="view-switch" role="group" aria-label="Vista do Porsche">
    {(["exterior","interior"] as const).map(id=>
     <button key={id} type="button" aria-pressed={view===id} onClick={()=>{
       if(id!==view){setView(id);setPosition(50)}
     }}>{views[id].label}</button>)}
   </div>}
  </div>
 </div>
}
