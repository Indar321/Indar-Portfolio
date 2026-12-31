'use client';
import { useEffect } from 'react';

export default function Hero() {
  useEffect(() => {
const M={"W": 250, "H": 445, "cols": 8, "stand": 429, "names": ["front", "fr", "right", "left", "fl", "up", "down", "idle", "laugh", "smile", "think", "idea", "surprised", "shocked", "angry", "sad", "sleepy", "stretch", "relax", "work", "draw", "paint", "design", "code", "read", "drink", "eat", "dance", "groove", "funny", "peace", "thumbs", "heart", "cool", "selfie", "travel"]};
const root=document.getElementById('hero'),stage=root.querySelector('.stage'),ch=root.querySelector('.hero-char'),say=root.querySelector('.say'),sc=root.querySelector('.scroll');
let busy=0,facing='front',pokes=[],angle=0;
function show(n){const i=M.names.indexOf(n);ch.style.backgroundImage='url(/atlas.webp)';ch.style.backgroundSize='800% 500%';ch.style.backgroundPosition=`${(i%M.cols)/(M.cols-1)*100}% ${Math.floor(i/M.cols)/4*100}%`}
const turnSprite=new Image();let hasTurnSprite=false;turnSprite.onload=()=>{hasTurnSprite=true;showAngle(angle)};turnSprite.src='/turnaround-30-frames.webp';
function showAngle(deg){const frame=Math.round((((deg%360)+360)%360)/12)%30;if(!hasTurnSprite){const fallback=['front','fr','right','right','right','fr','front','fl','left','left','left','fl'];const i=Math.round(frame/30*12)%12;show(fallback[i]);return}ch.style.backgroundImage='url(/turnaround-30-frames.webp)';ch.style.backgroundSize='600% 500%';ch.style.backgroundPosition=`${(frame%6)/5*100}% ${Math.floor(frame/6)/4*100}%`}
function react(name,text){
  clearTimeout(busy);show(name);say.textContent=text;say.classList.add('on');
  busy=setTimeout(()=>{busy=0;say.classList.remove('on');showAngle(angle)},2600);
}
/* [x, y, width, height] in background-image pixels, then pose and line */
const spots=[
 [195,140,115,140,'heart','Thanks for the love!','Play button award'],
 [110,225,80,55,'selfie','Say cheese!','Camera'],
 [100,0,430,100,'read','Always learning.','Bookshelf'],
 [335,125,185,215,'idea','Design, develop, brand, create!','Skills board'],
 [135,340,245,72,'design','Designing in my favourite tools.','Design apps'],
 [80,425,355,80,'code','Shipping code…','Dev tools'],
 [555,15,195,275,'smile','That’s me!','Title poster'],
 [1030,65,175,220,'thumbs','I can do all of these.','Services list'],
 [1255,115,135,105,'code','Code mode on.','Code sign'],
 [1260,12,125,70,'sleepy','So cosy… zzz','Air conditioner'],
 [1470,0,200,360,'travel','Off to explore!','City window'],
 [535,312,262,155,'paint','Painting a sunset.','Design screen'],
 [940,302,295,155,'code','Building a website.','Code screen'],
 [1145,412,140,90,'work','In the zone.','Laptop'],
 [610,455,60,55,'drink','Coffee first.','Coffee mug'],
 [1265,232,175,130,'shocked','Whoa, that’s bright!','Desk lamp'],
 [425,398,95,100,'dance','This beat!','Left speaker'],
 [1303,402,88,108,'groove','Turn it up!','Right speaker'],
 [1440,368,135,205,'surprised','Careful, that’s my PC!','Computer'],
 [0,470,230,380,'peace','Plants keep me calm.','Plant'],
 [440,510,250,325,'relax','Short break.','Chair'],
 [360,850,900,91,'stretch','Good stretch!','Rug'],
 [810,230,160,630,'','','Say hello']
];
const lines=[['laugh','Haha, that tickles!'],['funny','Bleh!'],['cool','Looking good.'],['think','Hmm…'],['eat','Snack time!']];
let n=0;
stage.style.setProperty('--img',`url("${root.querySelector('.room').src}")`);
for(const [x,y,w,h,pose,text,label] of spots){
  const b=document.createElement('button');b.className='spot';b.type='button';b.dataset.label=label;if(y<60)b.classList.add('low');if(!pose)b.classList.add('me');b.setAttribute('aria-label',label);
  b.style.cssText=`left:${x/16.72}%;top:${y/9.41}%;width:${w/16.72}%;height:${h/9.41}%`;
  b.onclick=()=>{
    if(pose)return react(pose,text);
    const t=Date.now();pokes=pokes.filter(p=>t-p<2000).concat(t);
    if(pokes.length>3){pokes=[];return react('angry','Hey! Stop poking me.')}
    react(...lines[n++%lines.length]);
  };
  for(const [k,v] of [['--sx',`${167200/w}%`],['--sy',`${94100/h}%`],['--px',`${x/(1672-w)*100}%`],['--py',`${y/(941-h)*100}%`]])b.style.setProperty(k,v);
  stage.appendChild(b);
}
/* Rotate the character through 30 sprite angles. Pointer position maps to a full turn. */
function look(e){
  const r=stage.getBoundingClientRect();
  const dx=e.clientX-(r.left+r.width*.53),dy=e.clientY-(r.top+r.height*.55);
  angle=(Math.atan2(dx,-dy)*180/Math.PI+360)%360;
  if(!busy)showAngle(angle);
}
const ac=new AbortController();
stage.addEventListener('pointermove',look,{signal:ac.signal});stage.addEventListener('pointerdown',look,{signal:ac.signal});
sc.scrollLeft=(sc.scrollWidth-sc.clientWidth)*.53;
showAngle(0);
return ()=>{ac.abort();clearTimeout(busy);clearTimeout(rest);root.querySelectorAll('.spot').forEach(b=>b.remove())};
  }, []);
  return (
<section id="hero">
  <div className="scroll"><div className="stage">
    <img className="room" src="/bg.jpg" alt="Pixel art design studio" />
    <div className="hero-char" role="img" aria-label="Pixel art designer"></div>
    <div className="say" aria-live="polite"></div>
  </div></div>
  <div className="intro">
    <div><h1>Hi, I’m Indar. I design and build.</h1>
    <p>Move your cursor and click things in my room. On a phone, swipe the room and tap.</p></div>
    <div className="cta"><a href="#work">View my work</a><a href="#contact">Contact me</a></div>
  </div>
</section>
  );
}
