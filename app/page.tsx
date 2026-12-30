"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Bookmark, Search, X } from "lucide-react";

const projects = [
 {id:"01",name:"VIROX",type:"STREETWEAR / E-COMMERCE",year:"2024 — NOW",color:"#c9ed53",ink:"#1e2a1e",mark:"VX",summary:"A bold streetwear identity and independent digital storefront built around self-expression.",role:"BRAND IDENTITY · E-COMMERCE · DIGITAL DESIGN",detail:"A visual world built for a new generation of streetwear. Strong typography, expressive graphics and a focused shopping experience bring the brand voice to life."},
 {id:"02",name:"DIGITALTRADE",type:"DESIGN / TECHNOLOGY",year:"2024 — NOW",color:"#c8b9ee",ink:"#29233d",mark:"DT",summary:"A creative platform exploring the intersection of design, technology, business and AI.",role:"ART DIRECTION · WEB DESIGN · CONTENT",detail:"A digital-first creative platform translating design and technology into accessible stories, useful resources and a distinctive visual language."},
 {id:"03",name:"ZEVARANSH JEWELS",type:"JEWELLERY / COMMERCE",year:"2025 — NOW",color:"#efc6d8",ink:"#382633",mark:"ZJ",summary:"A contemporary jewellery identity created to make everyday elegance feel accessible.",role:"BRAND DIRECTION · PRODUCT PRESENTATION",detail:"A warm and contemporary jewellery presentation, balancing product clarity with a refined and approachable brand character."},
 {id:"04",name:"AAYU WATER SOLUTION",type:"WATER / SERVICE",year:"2025 — NOW",color:"#b8dcd8",ink:"#203a3a",mark:"AWS",summary:"A clear and dependable visual direction for water purification sales and service.",role:"IDENTITY · DIGITAL COMMUNICATION",detail:"A clear communication system for a water solutions business, helping customers understand products, services and the value of clean water."}
];
type Project=typeof projects[number];
export default function Home(){
 const [active,setActive]=useState<Project|null>(null);
 const [preview,setPreview]=useState(false);
 const [saved,setSaved]=useState(false);
 const open=(p:Project)=>{setActive(p);setPreview(false);setSaved(false)};
 const close=()=>{setPreview(false);setActive(null)};
 return <main className="min-h-screen overflow-hidden bg-[#f2f0e9] text-[#202522]">
  <header className="relative z-20 flex h-[74px] items-center justify-between border-b border-black/10 px-5 md:px-12">
   <a href="#" className="font-display text-4xl leading-none tracking-tight">IP<span className="align-top font-mono text-[9px]">®</span></a>
   <div className="hidden text-[9px] leading-relaxed tracking-[.14em] md:block">INDEPENDENT DESIGNER & DEVELOPER<br/>RAIPUR, INDIA · AVAILABLE FOR PROJECTS</div>
   <a href="mailto:indrajeetpisda@gmail.com" className="text-[10px] tracking-widest hover:text-[#6850c8]">LET’S TALK ↗</a>
  </header>

  <AnimatePresence mode="wait">
   {!active ? <motion.section key="library" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0,scale:.97}} transition={{duration:.35}} className="min-h-[calc(100svh-74px)] px-5 pb-16 pt-8 md:px-12">
    <div className="mb-10 flex items-center justify-between text-[9px] tracking-[.15em] text-black/50"><span>INDEPENDENT CREATIVE PRACTICE</span><span>PORTFOLIO / 2026</span></div>
    <div className="mx-auto max-w-[1240px]">
     <div className="mb-5 flex items-end justify-between"><div><p className="mb-2 text-[9px] uppercase tracking-[.2em] text-black/50">A curated selection</p><h1 className="font-display text-6xl leading-[.85] md:text-8xl">Selected work<span className="text-[#d65bc1]">.</span></h1></div><Search size={17} strokeWidth={1.2}/></div>
     <div className="relative overflow-hidden bg-[#e9e3d8] px-4 py-8 md:px-8 md:py-12">
      <div className="pointer-events-none absolute -right-12 -top-20 h-72 w-72 rounded-full border border-black/10"/><div className="pointer-events-none absolute -right-4 -top-12 h-56 w-56 rounded-full border border-black/10"/>
      <div className="mb-7 flex items-center justify-between text-[9px] tracking-widest text-black/50"><span>PROJECT COLLECTION</span><span>01 — 04</span></div>
      <div className="flex snap-x gap-5 overflow-x-auto pb-4 [scrollbar-width:thin]">
       {projects.map((p,i)=><motion.button key={p.id} layoutId={`project-${p.id}`} onClick={()=>open(p)} whileHover={{y:-7}} transition={{type:"spring",stiffness:240,damping:24}} className="group relative flex min-w-[245px] snap-start flex-col text-left md:min-w-[285px]">
        <motion.div layoutId={`cover-${p.id}`} className="relative grid h-[285px] place-items-center overflow-hidden shadow-[0_18px_35px_rgba(0,0,0,.12)] md:h-[330px]" style={{background:p.color,color:p.ink}}>
         <div className="absolute inset-4 border border-current/20"/><span className="absolute left-7 top-7 text-[8px] tracking-[.18em]">IP / SELECTED WORK</span><span className="font-display text-[130px] leading-none tracking-[-.08em] transition-transform duration-700 group-hover:scale-110 group-hover:-rotate-6">{p.mark}</span><span className="absolute bottom-7 left-7 right-7 text-[9px] tracking-widest">{p.type}</span>
        </motion.div>
        <div className="flex items-start justify-between pt-4"><div><h2 className="font-display text-3xl leading-none">{p.name}</h2><p className="mt-2 text-[8px] tracking-widest text-black/50">{p.year}</p></div><span className="mt-1 grid size-8 place-items-center rounded-full border border-black/25 transition-all group-hover:rotate-45 group-hover:bg-black group-hover:text-white"><ArrowUpRight size={15}/></span></div>
       </motion.button>)}
      </div>
      <div className="mt-5 flex items-center justify-between border-t border-black/10 pt-4 text-[8px] tracking-widest text-black/45"><span>SELECT A PROJECT TO EXPLORE</span><span>SCROLL HORIZONTALLY ↔</span></div>
     </div>
     <div className="mt-12 grid gap-8 border-t border-black/15 pt-6 md:grid-cols-[1fr_auto] md:items-end"><p className="max-w-xl text-sm leading-7">I design brands, digital experiences and websites that look distinctive, communicate clearly, and are built to perform.</p><p className="text-[9px] leading-6 tracking-widest text-[#6850c8]">BRAND IDENTITY · UI/UX · WEB DESIGN<br/>CREATIVE DEVELOPMENT · E-COMMERCE</p></div>
    </div>
   </motion.section> : <motion.section key="detail" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} className="relative min-h-[calc(100svh-74px)] overflow-hidden px-5 py-5 md:px-12 md:py-8" style={{background:active.color}}>
    <div className="pointer-events-none absolute -left-20 top-24 h-[560px] w-[560px] rounded-full border-[42px] border-black/5"/><div className="pointer-events-none absolute left-20 top-44 h-[360px] w-[360px] rounded-full border-[2px] border-black/10"/><div className="pointer-events-none absolute left-[15%] top-[20%] h-[470px] w-5 -rotate-[28deg] bg-black/10"/>
    <div className="relative z-10 mb-8 flex items-center justify-between"><button onClick={close} className="flex items-center gap-2 text-[10px] tracking-widest"><ArrowLeft size={15}/> BACK TO WORK</button><span className="text-[9px] tracking-widest">{active.id} / 04</span></div>
    <div className="relative z-10 mx-auto grid max-w-[1120px] items-center gap-8 md:min-h-[65vh] md:grid-cols-[.85fr_1.15fr] md:gap-12">
     <motion.div layoutId={`cover-${active.id}`} className="relative mx-auto grid aspect-[.72] w-[min(66vw,330px)] place-items-center overflow-hidden shadow-[18px_24px_55px_rgba(0,0,0,.22)] md:w-[min(27vw,360px)]" style={{background:active.color,color:active.ink}}>
      <div className="absolute inset-4 border border-current/25"/><span className="absolute left-7 top-7 text-[8px] tracking-[.18em]">INDRAJEET PISDA / {active.id}</span><span className="font-display text-[clamp(7rem,15vw,13rem)] leading-none tracking-[-.08em]">{active.mark}</span><span className="absolute bottom-7 left-7 right-7 text-[9px] tracking-widest">{active.type}</span>
     </motion.div>
     <motion.div initial={{opacity:0,x:35}} animate={{opacity:1,x:0}} transition={{duration:.55,delay:.12,ease:[.22,1,.36,1]}} className="relative bg-[#faf9f5] p-7 shadow-[0_22px_60px_rgba(0,0,0,.10)] md:p-12">
      <div className="flex items-start justify-between"><p className="text-[9px] tracking-[.16em] text-black/45">PROJECT / {active.id}</p><button onClick={()=>setSaved(!saved)} aria-label="Save project" className={saved?"text-[#bd8b22]":"text-black/50"}><Bookmark size={17} fill={saved?"currentColor":"none"}/></button></div>
      <h1 className="mt-10 max-w-xl font-display text-6xl leading-[.82] md:text-8xl">{active.name}</h1>
      <p className="mt-7 text-[10px] tracking-widest text-[#9b7830]">{active.type} · {active.year}</p>
      <p className="mt-7 max-w-lg text-sm leading-7 text-black/65">{active.summary}</p>
      <div className="mt-8 border-t border-black/10 pt-5"><p className="text-[8px] tracking-widest text-black/40">MY CONTRIBUTION</p><p className="mt-2 text-[9px] leading-5 tracking-wider">{active.role}</p></div>
      <div className="mt-8 flex flex-wrap items-center gap-6"><button onClick={()=>setPreview(true)} className="flex items-center gap-3 border-b border-black pb-2 text-[9px] tracking-widest">VIEW CASE STUDY <ArrowRight size={15}/></button><button onClick={close} className="text-[9px] tracking-widest text-black/45">CLOSE</button></div>
     </motion.div>
    </div>
    <div className="relative z-10 mx-auto mt-10 flex max-w-[1120px] justify-between text-[8px] tracking-widest text-black/45"><span>CREATIVE WORK / {active.name}</span><span>INDRAJEET PISDA — 2026</span></div>
   </motion.section>}
  </AnimatePresence>

  <AnimatePresence>
   {active&&preview&&<motion.div className="fixed inset-0 z-50 overflow-y-auto bg-[#d9d5cb]/95 px-4 py-5 backdrop-blur-sm md:px-12" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}}>
    <div className="mx-auto flex max-w-[1120px] items-center justify-between"><button onClick={()=>setPreview(false)} className="flex items-center gap-2 text-[10px] tracking-widest"><ArrowLeft size={15}/> BACK TO PROJECT</button><button onClick={()=>setPreview(false)} className="grid size-9 place-items-center rounded-full border border-black/30"><X size={16}/></button></div>
    <div className="mx-auto mt-10 grid max-w-[1000px] gap-0 shadow-[0_25px_70px_rgba(0,0,0,.2)] md:grid-cols-2" style={{perspective:"1800px"}}>
     <motion.article initial={{rotateY:22,opacity:0,x:40}} animate={{rotateY:0,opacity:1,x:0}} exit={{rotateY:20,opacity:0}} transition={{duration:.7,ease:[.22,1,.36,1]}} style={{transformOrigin:"right center",background:active.color}} className="relative flex min-h-[430px] flex-col justify-between overflow-hidden p-8 md:p-12">
      <span className="text-[9px] tracking-widest">INDRAJEET PISDA / PROJECT {active.id}</span><div className="relative z-10"><p className="mb-4 text-[9px] tracking-widest">SELECTED WORK — 2026</p><h2 className="font-display text-7xl leading-[.8] md:text-8xl">{active.name}</h2><p className="mt-8 max-w-sm text-sm leading-7">{active.detail}</p></div><span className="text-[9px] tracking-widest">01 / THE PROJECT</span>
      <span className="pointer-events-none absolute -bottom-12 -right-8 font-display text-[250px] leading-none opacity-[.08]">{active.mark}</span>
     </motion.article>
     <motion.article initial={{rotateY:-22,opacity:0,x:-40}} animate={{rotateY:0,opacity:1,x:0}} exit={{rotateY:-20,opacity:0}} transition={{duration:.7,delay:.08,ease:[.22,1,.36,1]}} style={{transformOrigin:"left center"}} className="flex min-h-[430px] flex-col justify-between border-l border-black/10 bg-[#fbfaf6] p-8 md:p-12">
      <div className="flex justify-between text-[9px] tracking-widest"><span>CASE STUDY / NOTES</span><span>02</span></div><div><h3 className="font-display text-5xl leading-[.88] md:text-6xl">DESIGN<br/>WITH<br/>INTENTION.</h3><p className="mt-7 text-sm leading-7 text-black/65">A considered system of identity, digital experience and communication. The final project visuals, assets and detailed outcomes will be added from your supplied PNGs and source material.</p></div><div className="flex items-end justify-between"><span className="text-[9px] tracking-widest">{active.role}</span><span className="font-display text-3xl">{active.id}</span></div>
     </motion.article>
    </div>
    <div className="mx-auto mt-7 flex max-w-[1000px] justify-between text-[8px] tracking-widest text-black/45"><span>PROJECT PRESENTATION</span><button onClick={()=>setPreview(false)} className="underline underline-offset-4">CLOSE PRESENTATION</button></div>
   </motion.div>}
  </AnimatePresence>
  <footer className="flex flex-col justify-between gap-4 border-t border-black/10 px-5 py-6 text-[9px] tracking-widest md:flex-row md:px-12"><span>© 2026 INDRAJEET PISDA</span><span>DESIGN WITH PURPOSE · BUILD WITH INTENTION</span><a href="mailto:indrajeetpisda@gmail.com">START A PROJECT ↗</a></footer>
 </main>
}
