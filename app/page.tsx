"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowDown, ArrowLeft, ArrowUpRight, X } from "lucide-react";

const projects = [
 { id:"01", name:"VIROX", type:"STREETWEAR / E-COMMERCE", year:"2024 — NOW", color:"#d7ff36", mark:"VX", summary:"A bold streetwear identity and independent digital storefront built around self-expression.", role:"BRAND IDENTITY · E-COMMERCE · DIGITAL DESIGN" },
 { id:"02", name:"DIGITALTRADE", type:"DESIGN / TECHNOLOGY", year:"2024 — NOW", color:"#b8a8ff", mark:"DT", summary:"A creative platform exploring the intersection of design, technology, business and AI.", role:"ART DIRECTION · WEB DESIGN · CONTENT" },
 { id:"03", name:"ZEVARANSH JEWELS", type:"JEWELLERY / COMMERCE", year:"2025 — NOW", color:"#f3b8d9", mark:"ZJ", summary:"A contemporary jewellery identity created to make everyday elegance feel accessible.", role:"BRAND DIRECTION · PRODUCT PRESENTATION" },
 { id:"04", name:"AAYU WATER SOLUTION", type:"WATER / SERVICE", year:"2025 — NOW", color:"#9ddbd3", mark:"AWS", summary:"A clear and dependable visual direction for water purification sales and service.", role:"IDENTITY · DIGITAL COMMUNICATION" }
];
export default function Home(){
 const [active,setActive]=useState<(typeof projects)[number]|null>(null);
 const [preview,setPreview]=useState(false);
 return <main className="min-h-screen overflow-hidden">
  <header className="relative z-20 flex items-center justify-between px-6 py-5 md:px-12">
   <a href="#" className="font-display text-4xl leading-none tracking-tight">IP<span className="align-top font-mono text-[9px]">®</span></a>
   <div className="hidden text-[10px] leading-relaxed tracking-[.12em] md:block">INDEPENDENT DESIGNER & DEVELOPER<br/>RAIPUR, INDIA · AVAILABLE FOR PROJECTS</div>
   <a href="mailto:indrajeetpisda@gmail.com" className="text-[10px] tracking-widest hover:text-[var(--purple)]">LET’S TALK ↗</a>
  </header>
  <section className="px-6 pb-20 pt-16 md:px-12 md:pt-24">
   <motion.div initial={{opacity:0,y:22}} animate={{opacity:1,y:0}} transition={{duration:.7,ease:[.22,1,.36,1]}} className="mb-8 flex items-center justify-between text-[9px] tracking-[.16em] text-[var(--muted)]"><span>INDEPENDENT CREATIVE PRACTICE</span><span>PORTFOLIO — 2026</span></motion.div>
   <div className="overflow-hidden"><motion.h1 initial={{y:"110%"}} animate={{y:0}} transition={{duration:1,ease:[.16,1,.3,1]}} className="font-display text-[clamp(5.8rem,19vw,19rem)] leading-[.76] tracking-[-.035em]">SELECTED<br/><span className="text-[var(--purple)]">WORK<span className="text-[var(--pink)]">.</span></span></motion.h1></div>
   <div className="mt-12 flex flex-col justify-between gap-7 border-t border-black/20 pt-5 md:flex-row md:items-end"><p className="max-w-lg text-sm leading-7 md:text-base">I design brands, digital experiences and websites that look distinctive, communicate clearly, and are built to perform.</p><p className="text-[10px] leading-6 tracking-widest text-[var(--purple)]">BRAND IDENTITY · UI/UX · WEB DESIGN<br/>CREATIVE DEVELOPMENT · E-COMMERCE</p></div>
  </section>
  <section className="px-6 pb-24 md:px-12">
   <div className="mb-5 flex items-center justify-between border-b border-black/30 pb-3 text-[10px] tracking-widest"><span>SELECTED PROJECTS</span><span>04 / 04</span></div>
   <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
    {projects.map((p,i)=><motion.button key={p.id} layoutId={`project-${p.id}`} onClick={()=>{setActive(p);setPreview(false)}} initial={{opacity:0,y:35}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.2}} transition={{duration:.6,delay:i*.08,ease:[.22,1,.36,1]}} whileHover={{y:-7}} className="group relative min-h-[330px] overflow-hidden p-5 text-left md:min-h-[430px]" style={{background:p.color}}>
     <div className="flex justify-between text-[9px] tracking-widest"><span>{p.id} / PROJECT</span><span>{p.year}</span></div>
     <motion.div layoutId={`art-${p.id}`} className="absolute inset-0 grid place-items-center"><span className="font-display text-[clamp(8rem,19vw,17rem)] leading-none tracking-[-.08em] transition-transform duration-700 group-hover:scale-110 group-hover:-rotate-6">{p.mark}</span></motion.div>
     <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between"><div><p className="mb-2 text-[9px] tracking-widest">{p.type}</p><h2 className="font-display text-5xl leading-none md:text-6xl">{p.name}</h2></div><span className="grid size-11 place-items-center rounded-full border border-black transition-all duration-300 group-hover:rotate-45 group-hover:bg-black group-hover:text-white"><ArrowUpRight size={19}/></span></div>
    </motion.button>)}
   </div>
  </section>
  <section className="bg-[var(--ink)] px-6 py-20 text-[var(--paper)] md:px-12"><p className="mb-8 text-[10px] tracking-widest text-[var(--acid)]">A LITTLE ABOUT MY PRACTICE</p><h2 className="max-w-5xl font-display text-6xl leading-[.88] md:text-8xl">GOOD DESIGN SHOULD <span className="text-[var(--acid)]">FEEL</span> AS GOOD AS IT WORKS.</h2><a href="mailto:indrajeetpisda@gmail.com" className="mt-12 inline-flex items-center gap-3 border-b border-white/40 pb-2 text-xs tracking-widest">START A PROJECT <ArrowUpRight size={16}/></a></section>
  <footer className="flex flex-col justify-between gap-4 px-6 py-6 text-[9px] tracking-widest md:flex-row md:px-12"><span>© 2026 INDRAJEET PISDA</span><span>DESIGN WITH PURPOSE · BUILD WITH INTENTION</span><span>RAIPUR, INDIA ↗</span></footer>
  <AnimatePresence>
   {active&&<motion.div className="fixed inset-0 z-50 overflow-y-auto bg-[var(--paper)]" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} transition={{duration:.35}}>
    <div className="flex items-center justify-between px-6 py-5 md:px-12"><button onClick={()=>{setActive(null);setPreview(false)}} className="flex items-center gap-2 text-[10px] tracking-widest"><ArrowLeft size={16}/> BACK TO WORK</button><button onClick={()=>{setActive(null);setPreview(false)}} aria-label="Close project" className="grid size-10 place-items-center rounded-full border border-black"><X size={18}/></button></div>
    <motion.div layoutId={`project-${active.id}`} className="mx-6 grid min-h-[68vh] overflow-hidden md:mx-12 md:grid-cols-[1.1fr_.9fr]" style={{background:active.color}}>
     <motion.div layoutId={`art-${active.id}`} className="grid min-h-[40vh] place-items-center"><span className="font-display text-[clamp(10rem,28vw,25rem)] leading-none tracking-[-.08em]">{active.mark}</span></motion.div>
     <div className="flex flex-col justify-between p-7 md:p-12"><div><p className="text-[10px] tracking-widest">{active.id} / {active.type}</p><h2 className="mt-8 font-display text-7xl leading-[.8] md:text-8xl">{active.name}</h2><p className="mt-8 max-w-md text-sm leading-7">{active.summary}</p></div><div className="mt-12"><p className="mb-5 text-[9px] tracking-widest">{active.role}</p><button onClick={()=>setPreview(!preview)} className="inline-flex items-center gap-3 border-b border-black pb-2 text-[10px] tracking-widest">{preview?"CLOSE PRESENTATION":"OPEN PROJECT PRESENTATION"} <ArrowUpRight size={15}/></button></div></div>
    </motion.div>
    <AnimatePresence>{preview&&<motion.div initial={{opacity:0,y:30,rotateX:-8}} animate={{opacity:1,y:0,rotateX:0}} exit={{opacity:0,y:20}} transition={{duration:.55,ease:[.22,1,.36,1]}} className="mx-6 my-8 grid min-h-[350px] grid-cols-2 overflow-hidden border border-black/20 bg-white shadow-2xl md:mx-12"><div className="grid place-items-center border-r border-black/10 p-6" style={{background:active.color}}><span className="font-display text-7xl md:text-9xl">{active.mark}</span></div><div className="flex flex-col justify-between p-6 md:p-12"><span className="text-[9px] tracking-widest">CASE STUDY / {active.id}</span><div><h3 className="font-display text-4xl md:text-6xl">DESIGN<br/>IN MOTION.</h3><p className="mt-4 text-xs leading-6">Identity, experience and detail — presented as a layered project story. Final imagery and project material will replace these placeholders.</p></div><span className="text-[9px] tracking-widest">INDRAJEET PISDA — 2026</span></div></motion.div>}</AnimatePresence>
   </motion.div>}
  </AnimatePresence>
 </main>
}
