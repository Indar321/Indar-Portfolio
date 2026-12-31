"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight, Asterisk, MoveUpRight } from "lucide-react";

type Mood = "idle" | "laugh" | "sad" | "draw" | "hurry";

function PixelDesigner({ mood, lookX, lookY }: { mood: Mood; lookX: number; lookY: number }) {
  const headTransform = `translate(${lookX * 5.5}px, ${lookY * 4}px) rotate(${lookX * 5.5}deg)`;
  return (
    <svg className={`pixel-person mood-${mood}`} viewBox="0 0 320 500" role="img" aria-label="Pixel-art illustration of a graphic designer wearing a dark hoodie, headphones and cargo trousers">
      <defs>
        <filter id="pixelShadow" x="-30%" y="-30%" width="160%" height="180%">
          <feGaussianBlur stdDeviation="8" />
        </filter>
      </defs>
      <ellipse cx="160" cy="477" rx="91" ry="10" fill="#08070b" opacity=".8" filter="url(#pixelShadow)" />
      {/* backpack */}
      <g className="backpack" shapeRendering="crispEdges">
        <path d="M70 166h36v184H72v-24H59V207h11z" fill="#49383a" stroke="#1a141b" strokeWidth="7"/>
        <path d="M68 220h33v91H68z" fill="#60484a" stroke="#1a141b" strokeWidth="5"/>
        <path d="M72 235h26v8H72zm0 49h26v8H72z" fill="#927071"/>
        <path d="M86 174h13v140H86z" fill="#241d25"/>
      </g>
      {/* legs */}
      <g shapeRendering="crispEdges">
        <path d="M111 310h48l-4 112-10 40h-43l-8-24 7-62z" fill="#30262d" stroke="#17131a" strokeWidth="7"/>
        <path d="M164 310h47l12 119-3 32h-48l-11-38z" fill="#3a2d34" stroke="#17131a" strokeWidth="7"/>
        <path d="M105 361h45v14h-45zm-4 50h41v14h-41zm65-47h45v13h-45zm6 53h42v13h-42z" fill="#4d3940"/>
        <path d="M108 450h42l-2 18H93l-10-9v-8zM174 450h47l18 12v9h-76l-3-11z" fill="#e5d4c5" stroke="#17131a" strokeWidth="6"/>
        <path d="M91 463h53v7H91zm83 0h60v7h-60z" fill="#8d7373"/>
        <path d="M111 454h10v10h-10zm18 0h10v10h-10zm59 0h10v10h-10zm18 0h10v10h-10z" fill="#342932"/>
      </g>
      {/* torso and sleeves */}
      <g shapeRendering="crispEdges">
        <path d="M107 164l31-17h46l31 17 25 50-19 32-12-12 4 91-107 8-8-100-15 17-21-28z" fill="#29212a" stroke="#17131a" strokeWidth="8"/>
        <path d="M107 180l-21 25-17 66 16 22 25-14 8-68z" fill="#352832" stroke="#17131a" strokeWidth="7"/>
        <path d="M215 180l25 34 20 61-16 22-25-14-13-68z" fill="#352832" stroke="#17131a" strokeWidth="7"/>
        <path d="M77 264l20 5 5 24-18 8-14-13zm161 0-20 5-5 24 18 8 14-13z" fill="#d98c69"/>
        <path d="M121 161h78l17 37-10 102-12 17h-72l-15-22 4-97z" fill="#302630"/>
        <path d="M137 157l23 28 24-28-7 65h-34z" fill="#49353a"/>
        <path d="M151 179h18v83h-18z" fill="#211a23"/>
        <path d="M145 179h7v61h-7zm24 0h7v61h-7z" fill="#e2d2c5"/>
        <path d="M126 295h79v12h-79z" fill="#1b1720"/>
        <path d="M130 306h73v9h-73z" fill="#e2d2c5"/>
        {/* hoodie pocket */}
        <path d="M129 260h62l-7 29h-49z" fill="#241d25" stroke="#1a141b" strokeWidth="5"/>
        {/* sleeve folds */}
        <path d="M82 226l24 10-8 10-23-7zm142 0-24 10 8 10 23-7zM79 276l27-5 4 10-27 8zm162 0-27-5-4 10 27 8z" fill="#584047"/>
      </g>
      {/* neck */}
      <path d="M139 124h43v48l-20 20-23-20z" fill="#d98764"/>
      {/* head */}
      <g className="pixel-head" style={{ transform: headTransform, transformOrigin: "160px 111px" }} shapeRendering="crispEdges">
        <path d="M112 63l20-30 45-9 35 22 8 45-12 45-29 23-42-8-28-31-8-34z" fill="#e99a72" stroke="#211821" strokeWidth="7"/>
        <path d="M109 86l-12-15 4-34 22-18 13 7 16-16 17 10 19-13 15 18 23 2 9 26-10 19-10-12-14 2-7-12-19 9-20-7-10 18-18-2-11 21z" fill="#29212a" stroke="#17131a" strokeWidth="7"/>
        <path d="M113 65l-13 14 3 25-10-12-1-28 13-19zm99-18 15 17-5 25-9-15z" fill="#49343a"/>
        <path d="M123 90h25v9h-25zm49-1h25v9h-25z" fill="#211820"/>
        <path d="M132 91h8v8h-8zm49 0h8v8h-8z" fill="#f4e0c7"/>
        <path className="pixel-mouth" d={mood === "laugh" ? "M145 119h34v8h-8v8h-18v-8h-8z" : mood === "sad" ? "M147 128h8v-5h18v5h8" : "M148 121h31v6h-31z"} fill="#733e43"/>
        <path d="M111 99h11v23h-11zm104-2h9v22h-9z" fill="#d17d62"/>
        <path d="M127 112h10v5h-10zm55 0h10v5h-10z" fill="#f3b58c"/>
        {/* hair fringe */}
        <path d="M107 67l-9-18 13-23 15 5 9-17 17 8 9-17 16 13 17-8 13 18 16 3 3 21-16-7-11 12-16-8-12 12-19-7-10 13-18-6z" fill="#211a23"/>
        <path d="M111 42l18-14 5 9-17 14zm37-16 12-9 7 11-14 10zm37 4 12-5 10 13-13 4z" fill="#50373d"/>
      </g>
      {/* headphones */}
      <g shapeRendering="crispEdges">
        <path d="M111 91q-9-48 49-53 58 4 49 53" fill="none" stroke="#17131a" strokeWidth="10"/>
        <path d="M105 82h19v43h-19zM196 82h19v43h-19z" fill="#4d4148" stroke="#17131a" strokeWidth="6"/>
        <path d="M110 89h9v26h-9zm81 0h9v26h-9z" fill="#a78d88"/>
      </g>
      {/* drawing pencil, visible during drawing */}
      <g className="pencil" shapeRendering="crispEdges">
        <path d="M242 269l35-46 7 6-35 47z" fill="#f0b75c" stroke="#211821" strokeWidth="4"/>
        <path d="M277 223l7-9 5 5-5 10z" fill="#e9d6c1"/>
      </g>
      {/* pixel sparkles */}
      <g className="sparkles" fill="#f2b36d">
        <path d="M263 95h7v22h-7zm-8 7h23v7h-23zM49 126h6v18h-6zm-6 6h18v6H43z"/>
      </g>
    </svg>
  );
}

const moods: Mood[] = ["draw", "laugh", "sad", "hurry"];

export default function Home() {
  const [mood, setMood] = useState<Mood>("idle");
  const [look, setLook] = useState({ x: 0, y: 0 });
  const [isPointerActive, setIsPointerActive] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [spinning, setSpinning] = useState(false);
  const spinTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const idleTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const cycleTimer = useRef<ReturnType<typeof setInterval> | null>(null);
  const reduceMotion = useReducedMotion();

  const handlePointerMove = useCallback((event: React.PointerEvent<HTMLElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
    const y = (event.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
    setLook({ x: Math.max(-1, Math.min(1, x)), y: Math.max(-1, Math.min(1, y)) });
    setIsPointerActive(true);
    setMood("idle");
    if (idleTimer.current) clearTimeout(idleTimer.current);
    if (cycleTimer.current) clearInterval(cycleTimer.current);
    idleTimer.current = setTimeout(() => {
      setIsPointerActive(false);
      let index = 0;
      setMood(moods[index]);
      cycleTimer.current = setInterval(() => {
        index = (index + 1) % moods.length;
        setMood(moods[index]);
      }, 4300);
    }, 1400);
  }, []);

  useEffect(() => {
    if (reduceMotion) return;
    const start = setTimeout(() => {
      let index = 0;
      setMood(moods[index]);
      cycleTimer.current = setInterval(() => {
        index = (index + 1) % moods.length;
        setMood(moods[index]);
      }, 4300);
    }, 2600);
    return () => {
      clearTimeout(start);
      if (idleTimer.current) clearTimeout(idleTimer.current);
      if (cycleTimer.current) clearInterval(cycleTimer.current);
      if (spinTimer.current) clearTimeout(spinTimer.current);
    };
  }, [reduceMotion]);

  return (
    <main>
      <div className="grain" aria-hidden="true" />
      <nav className="nav-shell">
        <a className="brand-mark" href="#top" aria-label="Indrajeet home">IP<span>®</span></a>
        <div className="nav-links">
          <a href="#work">WORK <span>01</span></a>
          <a href="#about">ABOUT <span>02</span></a>
          <a href="#services">SERVICES <span>03</span></a>
          <a href="#contact">CONTACT <span>04</span></a>
        </div>
        <a className="availability" href="#contact"><i /> AVAILABLE FOR SELECT PROJECTS</a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation" aria-expanded={menuOpen}>☰</button>
      </nav>
      {menuOpen && <div className="mobile-menu">{["work", "about", "services", "contact"].map((item) => <a key={item} href={`#${item}`} onClick={() => setMenuOpen(false)}>{item.toUpperCase()} ↗</a>)}</div>}

      <section className="hero" id="top" onPointerMove={handlePointerMove}>
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-line" /> INDEPENDENT GRAPHIC DESIGNER <span className="eyebrow-year">BASED IN INDIA · 2026</span></div>
          <h1>MAKING<br /><em>IDEAS</em> LOOK<br />LIKE <span>THEMSELVES.</span></h1>
          <p className="hero-intro">I turn curious thoughts into clear visuals, thoughtful identities and digital experiences that people remember.</p>
          <div className="hero-actions">
            <a className="primary-button" href="#work">EXPLORE MY WORK <ArrowUpRight size={16} /></a>
            <a className="text-link" href="#contact">LET’S TALK <ArrowDownRight size={16} /></a>
          </div>
          <div className="hero-footnote"><span>SCROLL TO EXPLORE</span><span className="scroll-line" /><span>01 — 04</span></div>
        </div>

        <div className="studio-scene" aria-label="Interactive pixel-art designer standing in his creative studio">
          <div className="studio-window"><span className="window-sun" /><span className="window-skyline" /></div>
          <div className="studio-shelf shelf-one"><i /><i /><i /><b>✦</b></div>
          <div className="studio-shelf shelf-two"><i /><i /><i /></div>
          <div className="studio-poster poster-one">GRAPHIC<br/>DESIGNER<br/><em>&</em><br/>DEVELOPER</div>
          <div className="studio-poster poster-two">☑ UI / UX<br/>☑ BRANDING<br/>☑ WEB DESIGN<br/>☑ DEVELOPMENT<br/>☑ CONTENT</div>
          <div className="studio-neon">&lt;/&gt;</div>
          <div className="studio-screen screen-left"><span>▰ ▰ ▰</span><b>◢</b><i>VISUAL<br/>STUDY_01</i></div>
          <div className="studio-screen screen-right"><span>01&nbsp; 02&nbsp; 03</span><b>const idea = () =&gt; ✦;</b><i>CREATIVE CODE</i></div>
          <div className="studio-desk"><span className="desk-top" /><span className="desk-leg leg-left" /><span className="desk-leg leg-right" /><span className="desk-drawer" /></div>
          <div className="studio-chair"><i/><b/></div>
          <div className="studio-lamp"><i/><b/></div>
          <div className="studio-plant plant-left"><i/><i/><i/><b/></div>
          <div className="studio-plant plant-right"><i/><i/><i/><b/></div>
          <div className="studio-rug" />
          <div className="studio-character">
            <motion.div className="character-aura" animate={{ opacity: [0.15, 0.3, 0.15], scale: [0.94, 1.04, 0.94] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }} />
            <div className={`character-wrap${spinning ? " is-spinning" : ""}`}><PixelDesigner mood={mood} lookX={look.x} lookY={look.y} /></div>
          </div>
          <div className="character-status"><span className="status-cursor">▮</span><span>{mood === "idle" ? (isPointerActive ? "LOOKING AT YOUR CURSOR" : "WAITING FOR A NEW IDEA") : mood === "draw" ? "SKETCHING SOMETHING NEW" : mood === "laugh" ? "FOUND THAT QUITE FUNNY" : mood === "sad" ? "A LITTLE PIXEL OF SADNESS" : "RUSHING TO THE NEXT IDEA"}</span></div>
          <div className="stage-hint"><Asterisk size={14} /> MOVE YOUR CURSOR — HE FOLLOWS</div>
          <div className="character-actions" aria-label="Character actions">
            <button type="button" onClick={() => setMood("draw")} aria-label="Make the designer draw">DRAW</button>
            <button type="button" onClick={() => setMood("laugh")} aria-label="Make the designer laugh">LAUGH</button>
            <button type="button" onClick={() => setMood("sad")} aria-label="Make the designer sad">SAD</button>
            <button type="button" onClick={() => setMood("hurry")} aria-label="Make the designer hurry">HURRY</button>
            <button type="button" onClick={() => { setMood("idle"); setSpinning(true); if (spinTimer.current) clearTimeout(spinTimer.current); spinTimer.current = setTimeout(() => setSpinning(false), 1450); }} aria-label="Make the designer turn around">360°</button>
          </div>
        </div>
        <div className="hero-index">IP / PORTFOLIO <span>© 2026</span></div>
      </section>

      <section className="ticker" aria-label="Design disciplines"><div className="ticker-track">{Array.from({ length: 2 }).map((_, i) => <div className="ticker-group" key={i}><span>VISUAL IDENTITY</span><Asterisk /><span>GRAPHIC DESIGN</span><Asterisk /><span>DIGITAL EXPERIENCES</span><Asterisk /><span>ART DIRECTION</span><Asterisk /><span>CREATIVE THINKING</span><Asterisk /></div>)}</div></section>

      <section className="section work-section" id="work">
        <div className="section-heading"><div><span className="section-kicker">01 / SELECTED WORK</span><h2>GOOD WORK.<br /><em>GOOD FEELING.</em></h2></div><p>A collection of visual experiments and design directions. A few pixels, a lot of intention.</p></div>
        <div className="work-grid">
          <article className="work-card work-card-large"><div className="work-art identity-art"><span className="art-index">STUDY 001</span><div className="identity-word">FORM<span>FOLLOWS</span><b>FEELING.</b></div><div className="art-stamp">VISUAL<br />SYSTEM</div></div><div className="work-meta"><div><h3>Identity / Form Study</h3><p>Visual identity exploration</p></div><span>01 ↗</span></div></article>
          <article className="work-card"><div className="work-art poster-art"><span className="art-index">STUDY 002</span><div className="poster-big">MAKE<br />IT<br /><i>MATTER.</i></div><div className="poster-foot">LESS NOISE / MORE SIGNAL</div></div><div className="work-meta"><div><h3>Poster / Matter</h3><p>Typography exploration</p></div><span>02 ↗</span></div></article>
          <article className="work-card"><div className="work-art digital-art"><span className="art-index">STUDY 003</span><div className="digital-orb"><span>DT<br />✳</span></div><div className="digital-caption">DIGITAL<br />PLAYGROUND_</div></div><div className="work-meta"><div><h3>Digital / Playground</h3><p>Interface direction</p></div><span>03 ↗</span></div></article>
        </div>
        <p className="sample-note">* CONCEPT STUDIES — REPLACE WITH YOUR FINAL PROJECTS</p>
      </section>

      <section className="about-section" id="about">
        <div className="about-label"><span className="section-kicker">02 / A LITTLE ABOUT ME</span><span className="about-star">✳</span></div>
        <div className="about-content"><h2>DESIGN IS HOW<br />I <em>THINK OUT LOUD.</em></h2><p>I’m Indrajeet — a graphic and digital designer who enjoys building visual worlds. From the first rough sketch to the final tiny detail, I like making things feel considered, distinctive and human.</p><a href="#contact" className="underlined-link">MORE ABOUT ME <MoveUpRight size={15} /></a></div>
        <div className="about-aside"><span>CURIOUS BY NATURE.</span><span>DETAIL-OBSESSED BY CHOICE.</span><span>ALWAYS MAKING.</span></div>
      </section>

      <section className="services-section section" id="services">
        <div className="section-heading"><div><span className="section-kicker">03 / WHAT I CAN DO</span><h2>SMALL DETAILS.<br /><em>BIG PICTURE.</em></h2></div><p>From a single visual to a complete brand language, I bring clarity and character to every part.</p></div>
        <div className="service-list">
          {[["01","Brand identity","Logos, visual systems, brand guidelines and the details that make a brand recognisable."],["02","Graphic design","Campaign visuals, posters, social creatives and purposeful visual storytelling."],["03","Digital design","Web experiences, landing pages and interfaces with personality and precision."],["04","Art direction","A consistent visual point of view across concepts, content and creative projects."]].map(([number,title,description]) => <div className="service-row" key={number}><span className="service-number">{number}</span><h3>{title}</h3><p>{description}</p><ArrowUpRight className="service-arrow" size={20} /></div>)}
        </div>
      </section>

      <footer className="contact-section" id="contact">
        <div className="contact-top"><span className="section-kicker">04 / HAVE A GOOD ONE IN MIND?</span><span className="contact-asterisk">✳</span></div>
        <h2>LET’S MAKE<br /><em>SOMETHING</em><br />MATTER.</h2>
        <a className="contact-button" href="mailto:hello@indrajeet.design">START A CONVERSATION <ArrowUpRight size={18} /></a>
        <div className="footer-bottom"><a className="brand-mark footer-brand" href="#top">IP<span>®</span></a><span>DESIGNED WITH CURIOSITY · BUILT WITH INTENTION</span><a href="#top">BACK TO TOP ↑</a><span>© 2026 INDRAJEET PISDA</span></div>
      </footer>
    </main>
  );
}
