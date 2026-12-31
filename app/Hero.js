'use client';
import { useEffect } from 'react';

export default function Hero() {
  useEffect(() => {
const M={W:222,H:294,cols:8,rows:6,stand:283};
const poseIndex={
  y0:0,y1:1,y2:2,y3:3,y4:4,y5:5,y6:6,y7:7,y8:8,y9:9,
  u0:10,u1:11,u2:12,u3:13,u4:14,u5:15,u6:16,u7:17,u8:18,u9:19,
  d0:20,d1:21,d2:22,d3:23,d4:24,d5:25,d6:26,d7:27,d8:28,d9:29,
  neutral:24,laugh:25,smile:26,think:27,surprised:28,angry:29,sleepy:30,stretch:31,
  paint:32,design:33,code:34,read:35,drink:36,eat:37,dance:38,groove:39,
  funny:40,peace:41,thumbs:42,heart:43,cool:44,selfie:45,travel:46,
  idea:27,shocked:28,work:33,relax:31
};
const root=document.getElementById('hero'),stage=root.querySelector('.stage'),ch=root.querySelector('.hero-char'),say=root.querySelector('.say'),sc=root.querySelector('.scroll');
let busy=0,facing='y5',current='y5',timer=0,pokes=[];
const FRONT='y5',STAND=0.70*941;
const k=STAND/M.stand;
ch.style.width=`${M.W*k/16.72}%`;ch.style.height=`${M.H*k/9.41}%`;
const CELL_SCALE=0.90;\nch.style.backgroundSize=`${M.cols*CELL_SCALE*100}% ${M.rows*CELL_SCALE*100}%`;
function show(n){const i=poseIndex[n]??poseIndex[FRONT];const col=i%M.cols,row=Math.floor(i/M.cols);const px=(col*CELL_SCALE+(1-CELL_SCALE)/2)/(M.cols*CELL_SCALE-1)*100;const py=(row*CELL_SCALE+(1-CELL_SCALE)/2)/(M.rows*CELL_SCALE-1)*100;ch.style.backgroundPosition=`${px}% ${py}%`;}
function react(name,text){
  clearTimeout(busy);clearInterval(timer);timer=0;show(name);say.textContent=text;say.classList.add('on');
  busy=setTimeout(()=>{busy=0;say.classList.remove('on');current=FRONT;show(FRONT);turn()},2600);
}
/* [x, y, width, height] in background-image pixels, then pose and line */
const spots=[
 [195,140,115,140,'heart','Thanks for the love!','Play button award'],
 [110,225,80,55,'selfie','Say cheese!','Camera'],
 [100,0,430,100,'read','Always learning.','Bookshelf'],
 [335,125,185,215,'design','Design, develop, brand, create!','Skills board'],
 [135,340,245,72,'paint','Designing in my favourite tools.','Design apps'],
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
 [756,230,160,630,'','','Say hello']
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
/* Turn toward the pointer, one frame at a time. He never moves or changes size. */
let rest;
function turn(){
  if(timer||busy)return;
  timer=setInterval(()=>{
    if(current===facing){clearInterval(timer);timer=0;return}
    const [a,i]=[current[0],+current.slice(1)],[b,j]=[facing[0],+facing.slice(1)];
    if(a===b)current=a+(i+Math.sign(j-i));
    else if(a==='y')current=i===5?b+'1':'y'+(i+Math.sign(5-i));
    else current=i<=1?FRONT:a+(i-1);
    show(current);
  },45);
}
function look(e){
  const r=stage.getBoundingClientRect();
  const dx=(e.clientX-r.left)/r.width-.5,dy=(e.clientY-r.top)/r.height-.3;
  const clamp=(v,lo,hi)=>Math.max(lo,Math.min(hi,v));
  if(Math.abs(dx)<.07&&Math.abs(dy)>.1)facing=(dy<0?'u':'d')+clamp(Math.round(Math.abs(dy)*10),1,9);
  else facing='y'+clamp(Math.round(5+dx*13),0,9);
  turn();
  clearTimeout(rest);rest=setTimeout(()=>{facing=FRONT;turn()},5000);
}
const ac=new AbortController();
addEventListener('pointermove',look,{signal:ac.signal});addEventListener('pointerdown',look,{signal:ac.signal});
sc.scrollLeft=(sc.scrollWidth-sc.clientWidth)*.5;
show(FRONT);
return ()=>{ac.abort();clearTimeout(busy);clearTimeout(rest);clearInterval(timer);root.querySelectorAll('.spot').forEach(b=>b.remove())};
  }, []);
  return (
<section id="hero">
  <div className="scroll"><div className="stage">
    <img className="room" src="https://raw.githubusercontent.com/Indar321/Indar-Portfolio/main/bg.jpg" alt="Pixel art design studio" />
    <div className="shadow"></div>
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
