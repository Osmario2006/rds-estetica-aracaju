"use client";

import { useEffect, useRef, useState } from "react";
import { MapPin, ChevronLeft, ChevronRight, ChevronDown, Menu, X, Check, Droplet, Flag, Gem, Plus, CalendarDays, MessageCircle, SlidersHorizontal } from "lucide-react";
import { Logo, Whatsapp, Insta } from "@/components/Brand";
import { services } from "@/lib/catalog";
import Motion from "@/components/Motion";
import Quote from "@/components/Quote";

const links = [["inicio", "Início"],["lavagens","Lavagens"],["servicos","Serviços"],["atendimento","Atendimento"],["duvidas","Dúvidas"]];
const ig = "https://www.instagram.com/garage.rds79/";
const wa = "https://wa.me/5579999575737";
const slides = [
  {image:"porsche", alt:"Porsche grafite com gotas de água na pintura", title:"Cuidado que se vê.", second:"Brilho que fica.", description:"Lavagem e detalhamento de carros e motos com atendimento a domicílio em Aracaju.", id:"comfort"},
  {image:"bmw", alt:"Reflexos na pintura de um BMW grafite",title:"Polimento que", second:"realça a cor.",description:"Recupere o brilho da pintura e suavize marcas superficiais com o polimento da RDS.",id:"polimento"},
  {image:"moto",alt:"Moto preta com detalhes dourados",title:"Duas rodas.",second:"Mesmo cuidado.",description:"Da carenagem às rodas, uma limpeza minuciosa para cada detalhe da sua moto.",id:"motos"}
];
const questions = [
 ["Qual lavagem devo escolher?","Para a limpeza de rotina, a Comfort combina lavagem externa e aspiração. A Sport acrescenta cera e cuidados com pneus, plásticos e couro. Para tratar também os vidros e descontaminar a pintura, escolha a Sportplus."],
 ["A RDS atende no meu endereço?","O atendimento é a domicílio em Aracaju. Informe seu bairro pelo WhatsApp para a equipe confirmar a disponibilidade e as condições necessárias no local."],
 ["Como saber o valor final?","A Comfort custa R$ 80,00. Os valores da Sport e da Sportplus são iniciais. Informe o modelo e o estado do veículo à equipe para confirmar o orçamento antes de agendar."],
 ["Vocês também atendem motos?","Sim. Escolha Estética de motos ao solicitar o orçamento. A equipe confirma o que está incluído e o valor para o modelo da sua moto."],
 ["Quando meu horário fica reservado?","O pedido no site prepara a mensagem. Envie pelo WhatsApp e combine os detalhes com a RDS. O horário fica reservado depois que a equipe confirmar."]
];
const plans = services.filter(s=>s.features.length);
const extras = services.filter(s=>!s.features.length);
const icons = [Droplet,Flag,Gem];

function Header(){
 const [show,setShow] = useState(false);
 const [solid,setSolid] = useState(false);
 const [active,setActive] = useState("inicio");
 const toggle = useRef<HTMLButtonElement>(null);
 useEffect(()=>{
   const sections = links.map(([id])=>document.getElementById(id)!);
   function update(){
     setSolid(scrollY>35);
     const current = sections.filter(el=>el.getBoundingClientRect().top <= innerHeight*.34);
     setActive(innerHeight+scrollY>=document.documentElement.scrollHeight-2 ? "duvidas" : current.at(-1)?.id??"inicio");
   }
   function key(e:KeyboardEvent){if(e.key==="Escape" && show){setShow(false);toggle.current?.focus()}}
   update();
   window.addEventListener("scroll",update,{passive:true});
   window.addEventListener("resize",update);
   document.addEventListener("keydown",key);
   return ()=>{window.removeEventListener("scroll",update);window.removeEventListener("resize",update);document.removeEventListener("keydown",key)};
 },[show]);
 return <header className={solid||show?"solid":""} onBlur={e=>{if(!e.currentTarget.contains(e.relatedTarget))setShow(false)}}>
  <div className="shell top" onClick={e=>{if((e.target as Element).closest("a"))setShow(false)}}>
   <Logo/>
   <button ref={toggle} aria-controls="nav" aria-label={show?"Fechar menu":"Abrir menu"} aria-expanded={show} className="menu" onClick={()=>setShow(!show)}>{show?<X/>:<Menu/>}</button>
   <nav id="nav" className={show?"expanded":""} aria-label="Navegação principal">
    {links.map(([id,label])=><a href={"#"+id} key={id} aria-current={active===id?"location":undefined}>{label}</a>)}
   </nav>
   <a className="whats" href={wa} target="_blank" rel="noopener noreferrer" data-magnet><Whatsapp/> WhatsApp</a>
  </div>
 </header>
}

type RequestQuote = {requestQuote:(id:string)=>void};
function Hero({requestQuote}:RequestQuote){
 const [slide,go] = useState(0);
 const current=slides[slide];
 const touch=useRef([0,0]);
 function shift(n:number){go(old=>(old+n+slides.length)%slides.length)}
 return <section id="inicio" aria-label="Destaques da RDS" aria-roledescription="carrossel"
 onTouchStart={e=>{const t=e.touches[0];touch.current=[t.clientX,t.clientY]}}
 onTouchEnd={e=>{const t=e.changedTouches[0];const dx=t.clientX-touch.current[0];if(Math.abs(dx)>60 && Math.abs(dx)>1.5*Math.abs(t.clientY-touch.current[1]))shift(dx>0?-1:1)}}>
   <div className="stage" data-parallax>
     {slides.map(({image,alt},index)=>
     <div key={image} className={"shot shot-"+index+(index===slide?" lit":"")} aria-hidden={index!==slide}>
       <img src={"/"+image+".webp"} alt={alt} fetchPriority={!index?"high":"low"} draggable="false"/>
       {index===0 && <div className="rinse" aria-hidden="true"><img src="/espuma.webp" alt="" fetchPriority="low" draggable="false"/></div>}
     </div>)}
   </div>
   <div className="shell hero-layout">
    <div className="copy">
     <p className="kicker"><i/>Estética automotiva</p>
     <div aria-live="polite" aria-atomic="true">
      <div className="hero-text" key={slide}>
       <h1><span>{current.title}</span> <span className="gold">{current.second}</span></h1>
       <p>{current.description}</p>
      </div>
     </div>
     <div className="actions">
      <button className="btn primary" data-magnet onClick={()=>requestQuote(current.id)}><CalendarDays size={19} strokeWidth={2}/> <span>Agendar<span className="long-label">&nbsp;serviço</span></span></button>
      <a href="#lavagens" className="btn secondary">Ver lavagens <ChevronDown size={17}/></a>
     </div>
    </div>
    <div className="hero-footer">
      <div className="stepper" role="group" aria-label="Imagens em destaque">
       <button className="round" aria-label="Destaque anterior" onClick={()=>shift(-1)}><ChevronLeft/></button>
       <button className="round" aria-label="Próximo destaque" onClick={()=>shift(1)}><ChevronRight/></button>
       <span className="slide-num" aria-hidden="true">0{slide+1}</span>
       <div className="tracks">{slides.map((s,index)=><button key={s.id} aria-label={"Mostrar "+s.title+" "+s.second} aria-pressed={slide===index} onClick={()=>go(index)}/>)}</div>
       <span className="slide-total" aria-hidden="true">03</span>
      </div>
      <a className="explore" href="#lavagens"><i/>Role para explorar</a>
      <a className="location" href="#atendimento"><MapPin aria-hidden="true" size={18}/>Aracaju, SE</a>
    </div>
   </div>
 </section>
}

function Compare(){
 const [position,setPosition] = useState(50);
 const area=useRef<HTMLDivElement>(null);
 const manual=useRef(false);
 useEffect(()=>{
  const box=area.current;
  if(!box || !window.IntersectionObserver) return;
  const motion=matchMedia("(prefers-reduced-motion: reduce)");
  let frame=0;
  const reveal=()=>{
    if(manual.current || motion.matches) return;
    const rect=box.getBoundingClientRect();
    const progress=Math.min(1,Math.max(0,(innerHeight-rect.top)/(innerHeight*.72)));
    setPosition(Math.round(88-43*progress));
  };
  function schedule(){cancelAnimationFrame(frame);frame=requestAnimationFrame(reveal)}
  const observer=new IntersectionObserver(([entry])=>{
   if(entry.isIntersecting){window.addEventListener("scroll",schedule,{passive:true});schedule()}
   else window.removeEventListener("scroll",schedule)
  });
  observer.observe(box);
  return ()=>{cancelAnimationFrame(frame);observer.disconnect();window.removeEventListener("scroll",schedule)};
 },[]);
 return <div className="comparison" ref={area}>
  <img src="/porsche.webp" alt="Simulação do acabamento após a lavagem" loading="lazy"/>
  <img className="foam" style={{clipPath:"inset(0 "+(100-position)+"% 0 0)"}} src="/espuma.webp" alt="Simulação da lavagem com espuma" loading="lazy"/>
  <div className="divider" style={{left:position+"%"}}><span><ChevronLeft/><ChevronRight/></span></div>
  <input type="range" min="0" max="100" value={position} aria-label="Arraste para comparar a espuma e o acabamento" aria-valuetext={position+"% com espuma"} onPointerDown={()=>manual.current=true} onChange={e=>{manual.current=true;setPosition(Number(e.target.value))}}/>
 </div>
}

export default function Home(){
 const [selected,setSelected] = useState("");
 function select(id:string){setSelected(id)}
 function close(){setSelected("")}
 return <>
  <Motion/>
  <Header/>
  <main>
   <Hero requestQuote={select}/>
   <section className="section washes" id="lavagens">
    <div className="shell">
     <div className="intro" data-reveal>
      <div><p className="kicker"><i/>Lavagens para carros</p><h2>Escolha sua <em>lavagem</em></h2></div>
      <p className="note">Compare os pacotes e confirme o valor e o horário com a RDS pelo WhatsApp.</p>
     </div>
     <div className="plans">
      {plans.map(({id,title,features,price},i)=>{
        const Icon=icons[i];
        const name=title.replace("Lavagem ","");
        return <article className="plan" key={id} data-reveal={i*75}>
          <div className="plan-title"><Icon strokeWidth={1.6} size={29}/><h3>{name}</h3></div>
          <div className="price"><small>{price.startsWith("A partir")?"A partir de":"Valor"}</small><span>R$</span> {price.split("R$ ")[1]}</div>
          <ul>{features.map(f=><li key={f}><Check size={17}/>{f}</li>)}</ul>
          <button className="btn secondary" onClick={()=>select(id)}>Agendar {name}</button>
        </article>
      })}
     </div>
    </div>
   </section>
   <section id="servicos" className="section shell">
    <div className="intro" data-reveal>
     <div><p className="kicker"><i/>Outros serviços</p><h2>Além da <em>lavagem</em></h2></div>
     <a href={ig} className="ig" target="_blank" rel="noopener noreferrer"><Insta/>Ver trabalhos no Instagram</a>
    </div>
    <div className="services">
     {extras.map(({id,title,description},i)=>
      <article key={id} data-reveal={i*60}>
       <div className="media" data-tilt><img loading="lazy" src={"/"+id+".webp"} alt="" width="760" height="504"/></div>
       <h3>{title}</h3><p>{description}</p>
       <button className="under" onClick={()=>select(id)} aria-label={"Pedir orçamento para "+title}>Pedir orçamento</button>
      </article>)}
    </div>
   </section>
   <section id="atendimento" className="section at-home">
    <div className="shell split">
     <div data-reveal>
      <p className="kicker"><i/>Atendimento a domicílio</p>
      <h2>A RDS vai <em>até você</em></h2>
      <ol className="steps">
       <li><SlidersHorizontal/><div><strong>Escolha o serviço</strong><p>Selecione a lavagem ou o cuidado ideal para o seu veículo.</p></div></li>
       <li><MessageCircle/><div><strong>Converse com a RDS</strong><p>Informe o modelo e seu bairro em Aracaju pelo WhatsApp.</p></div></li>
       <li><CalendarDays/><div><strong>Combine o atendimento</strong><p>Confirme o valor, o local e o melhor horário com a equipe.</p></div></li>
      </ol>
      <button className="btn primary" onClick={()=>select("comfort")} data-magnet><CalendarDays size={19}/>Agendar serviço</button>
     </div>
     <figure data-reveal="80"><Compare/><figcaption>Arraste para revelar o brilho. Imagem ilustrativa.</figcaption></figure>
    </div>
   </section>
   <section className="section shell split faq" id="duvidas">
    <div data-reveal>
     <p className="kicker"><i/>Dúvidas frequentes</p>
     <h2>Antes de <em>agendar</em></h2>
     <a href={wa} target="_blank" rel="noopener noreferrer" className="ig"><Whatsapp/>Falar com a RDS</a>
    </div>
    <div data-reveal="80">
     {questions.map(([question,answer])=>
       <details key={question} name="duvidas"><summary>{question}<Plus size={21}/></summary><p>{answer}</p></details>)}
    </div>
   </section>
  </main>
  <footer>
   <div className="shell">
    <div className="contact"><Logo/><a href={wa} target="_blank" rel="noopener noreferrer"><Whatsapp/>(79) 99957-5737</a><a href={ig} target="_blank" rel="noopener noreferrer"><Insta/>@garage.rds79</a><span><MapPin size={19}/>Aracaju, SE</span></div>
    <div className="legal"><span>© RDS Estética Automotiva</span><span>Imagens ilustrativas</span></div>
   </div>
  </footer>
  {selected && <Quote initialService={selected} onClose={close}/>}
 </>
}
