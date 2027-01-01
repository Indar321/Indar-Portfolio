'use client';
import { useEffect } from 'react';

export default function Hero() {
  useEffect(() => {
    const M = { W: 244, H: 295, cols: 8, rows: 6, stand: 283 };
    const NAMES = ['y0', 'y1', 'y2', 'y3', 'y4', 'y5', 'y6', 'y7', 'y8', 'y9', 'u0', 'u1', 'u2', 'u3', 'u4', 'd0', 'd1', 'd2', 'd3', 'd4', 'neutral', 'laugh', 'smile', 'think', 'idea', 'surprised', 'shocked', 'angry', 'sleepy', 'stretch', 'relax', 'work', 'paint', 'design', 'code', 'read', 'drink', 'eat', 'dance', 'groove', 'funny', 'peace', 'thumbs', 'heart', 'cool', 'selfie', 'travel'];
    const poseIndex = Object.fromEntries(NAMES.map((n, i) => [n, i]));

    const root = document.getElementById('hero');
    if (!root) return;
    const stage = root.querySelector('.stage');
    const character = root.querySelector('.hero-char');
    const speech = root.querySelector('.say');
    const scroller = root.querySelector('.scroll');
    if (!stage || !character || !speech || !scroller) return;

    const desktopSpots = [
      [195,140,115,140,'heart','Thanks for the love!','Play button award'],
      [110,225,80,55,'selfie','Say cheese!','Camera'],
      [100,0,430,100,'read','Always learning.','Bookshelf'],
      [335,125,185,215,'design','Design, develop, brand, create!','Skills board'],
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
      [756,230,160,630,'','','Say hello']
    ];

    // Coordinates are measured on the 864 × 1536 portrait artwork.
    const mobileSpots = [
      [8,92,196,126,'read','Always learning.','Bookshelf'],
      [224,102,103,135,'selfie','Say cheese!','Camera'],
      [8,260,176,188,'heart','Thanks for the love!','Play button award'],
      [180,286,145,242,'design','Design, develop, brand, create!','Skills board'],
      [330,92,238,335,'smile','That’s me!','Title poster'],
      [582,174,184,300,'thumbs','I can do all of these.','Services list'],
      [642,5,184,140,'sleepy','So cosy… zzz','Air conditioner'],
      [420,448,166,166,'code','Code mode on.','Code sign'],
      [790,154,74,452,'travel','Off to explore!','City window'],
      [94,552,76,102,'design','Design mode on.','Photoshop'],
      [178,552,78,102,'design','Illustrating an idea.','Illustrator'],
      [264,552,78,102,'design','Shaping the visual.','XD'],
      [350,552,82,102,'design','Designing in Figma.','Figma'],
      [440,552,82,102,'code','Building with Next.js.','Next.js'],
      [530,552,82,102,'code','React mode on.','React'],
      [620,552,82,102,'code','Shipping on GitHub.','GitHub'],
      [104,660,322,202,'design','Designing on the screen.','Design monitor'],
      [430,660,302,202,'code','Writing code.','Code monitor'],
      [640,458,216,286,'shocked','Whoa, that lamp is bright!','Desk lamp'],
      [10,744,132,192,'dance','This beat!','Left speaker'],
      [708,744,142,196,'groove','Turn it up!','Right speaker'],
      [278,826,76,92,'drink','Coffee first.','Coffee mug'],
      [566,778,174,138,'work','In the zone.','Laptop'],
      [76,900,380,405,'relax','Short break.','Chair'],
      [0,970,96,450,'peace','Plants keep me calm.','Floor plant'],
      [700,944,156,350,'surprised','Careful, that’s my PC!','Computer tower'],
      [0,1424,864,112,'stretch','Good stretch!','Rug'],
      [317,880,230,520,'','','Say hello']
    ];

    const reactions = [
      ['laugh','Haha, that tickles!'],
      ['funny','Bleh!'],
      ['cool','Looking good.'],
      ['think','Hmm…'],
      ['eat','Snack time!']
    ];
    let busy = 0;
    let facing = 'y5';
    let current = 'y5';
    let turnTimer = 0;
    let restTimer = 0;
    let reactionIndex = 0;
    let pokes = [];
    let activeButtons = [];

    function show(name) {
      const index = poseIndex[name] ?? poseIndex.y5;
      character.style.backgroundPosition =
        `${(index % M.cols) / (M.cols - 1) * 100}% ${Math.floor(index / M.cols) / (M.rows - 1) * 100}%`;
    }

    function turn() {
      if (turnTimer || busy) return;
      turnTimer = window.setInterval(() => {
        if (current === facing) {
          window.clearInterval(turnTimer);
          turnTimer = 0;
          return;
        }
        const [axis, frame] = [current[0], Number(current.slice(1))];
        const [targetAxis, targetFrame] = [facing[0], Number(facing.slice(1))];
        if (axis === targetAxis) {
          current = axis + (frame + Math.sign(targetFrame - frame));
        } else if (axis === 'y') {
          current = frame === 5 ? targetAxis + '1' : 'y' + (frame + Math.sign(5 - frame));
        } else {
          current = frame <= 1 ? 'y5' : axis + (frame - 1);
        }
        show(current);
      }, 45);
    }

    function react(pose, message) {
      window.clearTimeout(busy);
      window.clearInterval(turnTimer);
      turnTimer = 0;
      show(pose);
      speech.textContent = message;
      speech.classList.add('on');
      busy = window.setTimeout(() => {
        busy = 0;
        speech.classList.remove('on');
        current = 'y5';
        show(current);
        turn();
      }, 2600);
    }

    function look(event) {
      const bounds = stage.getBoundingClientRect();
      const dx = (event.clientX - bounds.left) / bounds.width - 0.5;
      const dy = (event.clientY - bounds.top) / bounds.height - 0.3;
      const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
      if (Math.abs(dx) < 0.07 && Math.abs(dy) > 0.1) {
        facing = (dy < 0 ? 'u' : 'd') + clamp(Math.round(Math.abs(dy) * 10), 1, dy < 0 ? 3 : 4);
      } else {
        facing = 'y' + clamp(Math.round(5 + dx * 13), 0, 9);
      }
      turn();
      window.clearTimeout(restTimer);
      restTimer = window.setTimeout(() => {
        facing = 'y5';
        turn();
      }, 5000);
    }

    function buildHotspots() {
      activeButtons.forEach((button) => button.remove());
      activeButtons = [];

      const isMobile = window.matchMedia('(max-width: 700px)').matches;
      const imageWidth = isMobile ? 864 : 1672;
      const imageHeight = isMobile ? 1536 : 941;
      const standHeight = isMobile ? 0.60 * imageHeight : 0.70 * imageHeight;
      const scale = standHeight / M.stand;

      character.style.width = `${(M.W * scale / imageWidth) * 100}%`;
      character.style.height = `${(M.H * scale / imageHeight) * 100}%`;
      character.style.backgroundImage = 'url(https://raw.githubusercontent.com/Indar321/Indar-Portfolio/main/atlas-v2.webp)';
      character.style.backgroundSize = `${M.cols * 100}% ${M.rows * 100}%`;

      const imageUrl = isMobile ? 'https://raw.githubusercontent.com/Indar321/Indar-Portfolio/main/mobile-room.webp' : 'https://raw.githubusercontent.com/Indar321/Indar-Portfolio/main/bg.jpg';
      stage.style.setProperty('--img', `url("${imageUrl}")`);

      const spots = isMobile ? mobileSpots : desktopSpots;
      for (const [x,y,w,h,pose,message,label] of spots) {
        const button = document.createElement('button');
        button.className = 'spot';
        button.type = 'button';
        button.dataset.label = label;
        button.setAttribute('aria-label', label);
        if (y < 60) button.classList.add('low');
        if (!pose) button.classList.add('me');

        button.style.cssText = `left:${x / imageWidth * 100}%;top:${y / imageHeight * 100}%;width:${w / imageWidth * 100}%;height:${h / imageHeight * 100}%`;
        button.addEventListener('click', () => {
          if (pose) {
            react(pose, message);
            return;
          }
          const now = Date.now();
          pokes = pokes.filter((timestamp) => now - timestamp < 2000).concat(now);
          if (pokes.length > 3) {
            pokes = [];
            react('angry', 'Hey! Stop poking me.');
            return;
          }
          react(...reactions[reactionIndex++ % reactions.length]);
        });

        const cropX = x / (imageWidth - w) * 100;
        const cropY = y / (imageHeight - h) * 100;
        button.style.setProperty('--sx', `${imageWidth * 100 / w}%`);
        button.style.setProperty('--sy', `${imageHeight * 100 / h}%`);
        button.style.setProperty('--px', `${cropX}%`);
        button.style.setProperty('--py', `${cropY}%`);
        stage.appendChild(button);
        activeButtons.push(button);
      }

      scroller.scrollLeft = isMobile ? 0 : (scroller.scrollWidth - scroller.clientWidth) * 0.5;
      show(current);
    }

    const media = window.matchMedia('(max-width: 700px)');
    buildHotspots();
    const onMediaChange = () => buildHotspots();
    media.addEventListener?.('change', onMediaChange);
    const onPointerMove = (event) => {
      if (!media.matches && event.pointerType !== 'touch') look(event);
    };
    const onPointerDown = (event) => look(event);
    stage.addEventListener('pointermove', onPointerMove);
    stage.addEventListener('pointerdown', onPointerDown);

    return () => {
      media.removeEventListener?.('change', onMediaChange);
      stage.removeEventListener('pointermove', onPointerMove);
      stage.removeEventListener('pointerdown', onPointerDown);
      window.clearTimeout(busy);
      window.clearTimeout(restTimer);
      window.clearInterval(turnTimer);
      activeButtons.forEach((button) => button.remove());
    };
  }, []);

  return (
    <section id="hero">
      <div className="scroll">
        <div className="stage">
          <picture className="room-picture">
            <source media="(max-width: 700px)" srcSet="https://raw.githubusercontent.com/Indar321/Indar-Portfolio/main/mobile-room.webp" />
            <img className="room" src="https://raw.githubusercontent.com/Indar321/Indar-Portfolio/main/bg.jpg" alt="Pixel art design studio" />
          </picture>
          <div className="shadow"></div>
          <div className="hero-char" role="img" aria-label="Pixel art designer"></div>
          <div className="say" aria-live="polite"></div>
        </div>
      </div>
      <div className="intro">
        <div>
          <h1>Hi, I’m Indar. I design and build.</h1>
          <p>Move your cursor and click things in my room. On a phone, tap objects around the room.</p>
        </div>
        <div className="cta">
          <a href="#work">View my work</a>
          <a href="#contact">Contact me</a>
        </div>
      </div>
    </section>
  );
}
