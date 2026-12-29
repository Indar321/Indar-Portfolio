"use client";
import {useEffect,useState} from "react";
import Link from "next/link";
import SiteShell from "./components/site-shell";
import {ArrowUpRight,ArrowDown} from "lucide-react";
export default function Home(){
 const [pointer,setPointer]=useState({x:0,y:0});
 useEffect(()=>{const move=(e:MouseEvent)=>setPointer({x:(e.clientX/window.innerWidth-.5)*12,y:(e.clientY/window.innerHeight-.5)*12});window.addEventListener("mousemove",move);return()=>window.removeEventListener("mousemove",move)},[]);
 return <SiteShell><section className="hero gridpaper" id="top">
 <div className="hero-corner">PORTFOLIO<br/><small>GRAPHIC DESIGN / DIGITAL</small></div>
 <div className="hero-stamp">CREATIVE DESIGNER<br/>AND TECHNOLOGY DEVELOPER<br/><b>SINCE 2024</b></div>
 <div className="hero-center"><p className="eyebrow">CREATIVE DESIGNER & DIGITAL EXPERIENCE DEVELOPER</p>
 <h1 className="hero-title" style={{transform:`translate3d(${pointer.x}px,${pointer.y}px,0)`}} aria-label="Portfolio">PORTFOLIO</h1>
 <p className="hero-desc">I design brands, digital experiences, and websites that look distinctive,<br className="desktop"/> communicate clearly, and are built to perform.</p>
 <p className="hero-skills">BRAND IDENTITY · UI/UX · WEB DESIGN · SHOPIFY · CREATIVE DEVELOPMENT</p>
 <div className="hero-actions"><Link href="/work">[ VIEW MY WORK ] <ArrowUpRight size={16}/></Link><Link href="/contact">[ LET’S WORK TOGETHER ] <ArrowUpRight size={16}/></Link></div></div>
 <div className="scribble scribble-a">✳</div><div className="scribble scribble-b">↗</div>
 <div className="hero-bottom"><span>SCROLL TO EXPLORE</span><ArrowDown size={16}/><span>01 — 05</span></div>
 </section><section className="home-intro"><p className="eyebrow">01 / A LITTLE INTRODUCTION</p><h2>DESIGN IS HOW<br/>I MAKE IDEAS <i>VISIBLE.</i></h2><p>I work across brand identity, UI/UX, web design, development and e-commerce—bringing strategy, creativity and technology together.</p><Link className="text-link" href="/about">MORE ABOUT ME ↗</Link></section><section className="home-projects"><p className="eyebrow">02 / SELECTED WORK</p><h2>BRANDS BUILT<br/>WITH <i>INTENTION.</i></h2><div className="mini-projects">{["VIROX","DIGITALTRADE","ZEVARANSH JEWELS","AAYU WATER SOLUTION"].map((x,i)=><Link href="/work" key={x}><span>0{i+1}</span><b>{x}</b><ArrowUpRight/></Link>)}</div><Link className="text-link" href="/work">VIEW ALL PROJECTS ↗</Link></section></SiteShell>}