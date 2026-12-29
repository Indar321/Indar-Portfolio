"use client";

import { useEffect, useState } from "react";
import { ArrowDownRight, ArrowUpRight, ArrowRight, Menu, X, Plus, MoveUpRight } from "lucide-react";

const services = [
  { n: "01", title: "Brand identity", desc: "Build a visual language people recognise, remember and trust.", tone: "lime", tag: "STRATEGY · IDENTITY" },
  { n: "02", title: "Digital experiences", desc: "Websites and interfaces with purpose, personality and precision.", tone: "purple", tag: "WEB · UX · UI" },
  { n: "03", title: "Commerce", desc: "Online stores designed to make every interaction feel effortless.", tone: "lime", tag: "SHOPIFY · BLOGGER" },
];
const projects = [
  { id: "DT—01", name: "DIGITALTRADE", type: "Brand system / Studio identity", note: "OUR OWN VISUAL LANGUAGE", colour: "project-lime" },
  { id: "DT—02", name: "VIROX", type: "Streetwear / E-commerce", note: "INDEPENDENT APPAREL BRAND", colour: "project-purple" },
  { id: "DT—03", name: "AAYU WATER SOLUTION", type: "Website / Digital presence", note: "CLIENT PROJECT", colour: "project-paper" },
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState(1);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => { const fn = () => setScrolled(window.scrollY > 24); window.addEventListener("scroll", fn, { passive: true }); return () => window.removeEventListener("scroll", fn); }, []);
  return <main>
    <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
      <a className="wordmark" href="#top" aria-label="DigitalTrade home">DIGITAL<span>TRADE</span><sup>®</sup></a>
      <div className="header-center"><span>INDEPENDENT DESIGN STUDIO</span><i /> <span>CHHATTISGARH, INDIA</span></div>
      <button className="menu-trigger" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen} aria-label={menuOpen ? "Close menu" : "Open menu"}>{menuOpen ? "CLOSE" : "MENU"} <span className="menu-icon">{menuOpen ? <X size={16}/> : <Menu size={16}/>}</span></button>
    </header>
    {menuOpen && <nav className="menu-overlay"><div className="menu-kicker">INDEX / DIGITALTRADE®</div>{[["01","HOME","#top"],["02","EXPERTISE","#expertise"],["03","SELECTED WORK","#work"],["04","START A PROJECT","#contact"]].map(([n,t,h])=><a key={n} href={h} onClick={()=>setMenuOpen(false)}><small>{n}</small>{t}<ArrowUpRight/></a>)}<p>GOOD IDEAS DESERVE GOOD DESIGN.</p></nav>}

    <section className="hero" id="top">
      <div className="hero-meta"><span>[ INDEPENDENT CREATIVE PRACTICE ]</span><span>EST. [YEAR TO CONFIRM]</span></div>
      <div className="hero-title-wrap"><div className="hero-stamp">DT®<br/><span>DESIGN<br/>STUDIO</span></div><h1>MAKE<br/><span className="hero-line-two">IT <em>MATTER.</em></span></h1></div>
      <div className="hero-bottom"><p className="hero-intro">We turn ambitious ideas into <b>distinctive brands</b>, thoughtful digital experiences and things worth remembering.</p><div className="hero-side"><span>BRAND / WEB / COMMERCE</span><a href="#expertise" className="round-link" aria-label="Explore expertise"><ArrowDownRight/></a></div></div>
      <div className="hero-footline"><span>DESIGN WITH INTENTION.</span><span>BUILT TO BE REMEMBERED.</span><span>RAIPUR · INDIA</span></div>
    </section>

    <section className="expertise section-pad" id="expertise">
      <div className="section-top"><div><span className="eyebrow">[ 01 — WHAT WE DO ]</span><h2>OUR<br/>EXPERTISE<span className="lime-dot">.</span></h2></div><p className="section-aside">Transforming ideas into reality through creativity, strategy and considered execution.</p></div>
      <div className="service-grid">{services.map((s,i)=><button key={s.n} className={`service-card ${s.tone} ${active===i ? "active" : ""}`} onMouseEnter={()=>setActive(i)} onFocus={()=>setActive(i)} onClick={()=>setActive(i)}><div className="service-top"><span>{s.n} / {s.tag}</span><span className="service-arrow"><ArrowUpRight size={22}/></span></div><h3>{s.title}</h3><p>{s.desc}</p><div className="service-graphic" aria-hidden="true"><span>{s.n}</span><i/></div><div className="service-bottom"><span>EXPLORE CAPABILITY</span><MoveUpRight size={17}/></div></button>)}</div>
      <div className="impact-row"><h3>WE CREATE<br/>IMPACTFUL<br/>EXPERIENCES<span>.</span></h3><div className="impact-copy"><div className="orbit-badge"><span>IDEAS INTO IMPACT · IDEAS INTO IMPACT ·</span><b>DT</b></div><p>For brands ready to move forward. From the first sketch to the final interaction, every detail has a reason to exist.</p><a className="text-link" href="#contact">LET’S MAKE SOMETHING MATTER <ArrowUpRight size={16}/></a></div></div>
    </section>

    <section className="work section-pad" id="work"><div className="section-top work-heading"><div><span className="eyebrow">[ 02 — SELECTED WORK ]</span><h2>IDEAS, MADE<br/>VISIBLE<span className="lime-dot">.</span></h2></div><p className="section-aside">A selection of studio work and digital experiments. Project details are being curated.</p></div><div className="project-list">{projects.map((p,i)=><a href="#contact" className={`project-card ${p.colour}`} key={p.id}><div className="project-index">{p.id}</div><div className="project-art"><span>{p.name}</span><i>{i===0 ? "DT®" : i===1 ? "VX" : "A+"}</i></div><div className="project-info"><div><span>{p.note}</span><h3>{p.name}</h3><p>{p.type}</p></div><span className="project-open"><ArrowUpRight/></span></div></a>)}</div><p className="placeholder-note">PROJECT PREVIEWS AND CASE STUDY DETAILS — [CONTENT TO BE CONFIRMED]</p></section>

    <section className="contact-band" id="contact"><div className="contact-top"><span>[ 03 — HAVE A GOOD ONE? ]</span><span>LET’S TALK.</span></div><h2>HAVE AN<br/>IDEA<span>?</span></h2><a href="mailto:hello@digital-trade.in" className="contact-cta">START A CONVERSATION <ArrowUpRight/></a><div className="contact-bottom"><span>DIGITALTRADE®</span><span>RAIPUR, CHHATTISGARH / INDIA</span><span>HELLO@DIGITAL-TRADE.IN [CONFIRM]</span></div></section>
    <footer><a className="wordmark" href="#top">DIGITAL<span>TRADE</span><sup>®</sup></a><span>INDEPENDENT BY DESIGN.</span><span>© DIGITALTRADE — [YEAR]</span><a href="#top">BACK TO TOP ↑</a></footer>
  </main>;
}
