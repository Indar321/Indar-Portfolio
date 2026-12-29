"use client";
import Link from "next/link";
import {useState} from "react";
import {Menu,X,ArrowUpRight} from "lucide-react";
const nav=[["INDEX","/"],["WORK","/work"],["SERVICES","/services"],["ABOUT","/about"],["CONTACT","/contact"]];
export default function SiteShell({children}:{children:React.ReactNode}) {
 const [open,setOpen]=useState(false);
 return <>
  <header className="topbar">
   <Link className="wordmark" href="/">IP<span>®</span></Link>
   <div className="topmeta">INDEPENDENT DESIGNER & DEVELOPER<br/>RAIPUR, INDIA · AVAILABLE FOR PROJECTS</div>
   <button className="menubtn" onClick={()=>setOpen(!open)} aria-label="Toggle navigation">{open?<X/>:<Menu/>}<span>{open?"CLOSE":"MENU"}</span></button>
  </header>
  {open&&<nav className="menuoverlay">{nav.map(([n,u],i)=><Link key={u} href={u} onClick={()=>setOpen(false)}><small>0{i+1}</small>{n}<ArrowUpRight/></Link>)}</nav>}
  <main className="inner-page">{children}</main>
  <footer className="site-footer">
   <span>© 2026 INDRAJEET PISDA</span>
   <span>DESIGN WITH PURPOSE · BUILD WITH INTENTION</span>
   <Link href="/contact">START A PROJECT ↗</Link>
  </footer>
 </>;
}
