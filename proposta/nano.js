'use strict';
// Original procedural visual: a field of small light nodes, connections and cursor-responsive motion.
// No network requests, illustrations, audio or framework. All canvases are purely decorative.
(function(){
  const root=document.documentElement;
  const preference=window.matchMedia('(prefers-reduced-motion: reduce)');
  const key='atlas-visual-effects-v2:'+location.pathname.replace(/(?:index|hq)\.html$/,'').replace(/\/$/,'');
  let enabled=!preference.matches;
  try{const saved=localStorage.getItem(key);if(saved!==null)enabled=saved==='on'}catch{}
  const pointer={x:-1000,y:-1000,active:false};
  const fields=Array.from(document.querySelectorAll('canvas[data-nano]')).map(canvas=>{
    const ctx=canvas.getContext('2d',{alpha:true});if(!ctx)return null;
    return {canvas,ctx,hero:canvas.dataset.nano==='hero',nodes:[],edges:[],width:0,height:0,ratio:1,visible:true};
  }).filter(Boolean);
  const getAccent=()=>getComputedStyle(root).getPropertyValue('--accent').trim();
  function rgbColor(hex){const h=hex.replace('#','');return /^[a-f\d]{6}$/i.test(h)?[parseInt(h.slice(0,2),16),parseInt(h.slice(2,4),16),parseInt(h.slice(4,6),16)]:[237,89,102]}
  let rgb=rgbColor(getAccent());
  const rgba=(a,c=rgb)=>'rgba('+c.join(',')+','+a+')';
  let frame=0,last=0,clock=0;
  function build(f){
    const rect=f.canvas.getBoundingClientRect();
    const w=Math.round(rect.width),h=Math.round(rect.height);
    if(w<2||h<2)return;
    const ratio=Math.min(window.devicePixelRatio||1,1.65);
    if(f.width===w&&f.height===h&&ratio===f.ratio)return;
    f.width=w;f.height=h;f.ratio=ratio;f.canvas.width=Math.round(w*ratio);f.canvas.height=Math.round(h*ratio);f.ctx.setTransform(ratio,0,0,ratio,0,0);
    // Jittered triangular lattice: not a regular dot grid. Connections are precomputed.
    const target=f.hero?(w<600?52:68):(w<600?64:120);
    const step=Math.max(f.hero?43:56,Math.sqrt(w*h/target)),rows=Math.ceil(h/step)+2,cols=Math.ceil(w/step)+2;
    const points=[],edges=[];
    for(let row=0;row<rows;row++)for(let col=0;col<cols;col++){
      const bx=col*step-step*.32+(row%2)*step*.46+(Math.random()-.5)*step*.55;
      const by=row*step-step*.27+(Math.random()-.5)*step*.56;
      points.push({bx,by,x:bx,y:by,vx:0,vy:0,phase:Math.random()*Math.PI*2,r:Math.random()<.12?2:Math.random()*.7+.65,blue:Math.random()>.76});
    }
    for(let a=0;a<points.length;a++)for(let b=a+1;b<points.length;b++){
      const dx=points[a].bx-points[b].bx,dy=points[a].by-points[b].by;
      const dist=Math.hypot(dx,dy);if(dist<step*1.23&&dist>step*.37)edges.push([a,b,1-dist/(step*1.32)]);
    }
    f.nodes=points;f.edges=edges;
  }
  function paint(f,dt,animate){
    if(!f.width||!f.height)return;
    const ctx=f.ctx,w=f.width,h=f.height,r=f.canvas.getBoundingClientRect();
    const mx=pointer.x-r.left,my=pointer.y-r.top;
    const near=pointer.active&&mx>-100&&my>-100&&mx<w+100&&my<h+100&&animate;
    const reach=f.hero?180:195;
    ctx.clearRect(0,0,w,h);
    // A broad, soft gradient follows the pointer; the underlying mesh reacts independently.
    const gx=near?Math.max(0,Math.min(w,mx)):w*(f.hero?.78:.82),gy=near?Math.max(0,Math.min(h,my)):h*.42;
    const glow=ctx.createRadialGradient(gx,gy,3,gx,gy,f.hero?Math.max(210,w*.5):Math.max(250,w*.40));
    glow.addColorStop(0,rgba(near?(f.hero?.23:.13):(f.hero?.09:.055)));
    glow.addColorStop(.37,rgba(near?.07:.025));glow.addColorStop(1,rgba(0));
    ctx.fillStyle=glow;ctx.fillRect(0,0,w,h);
    for(const p of f.nodes){
      let dx=p.bx-mx,dy=p.by-my,d=Math.hypot(dx,dy);let power=near?Math.max(0,1-d/reach):0;
      // Mouse displacement + spring return; each node has an individual slow drift.
      let push=power*power*(f.hero?51:37);
      let tx=p.bx+(animate?Math.cos(clock*.00048+p.phase)*3.5:0)+(d>1?dx/d*push:0);
      let ty=p.by+(animate?Math.sin(clock*.00039+p.phase)*3.5:0)+(d>1?dy/d*push:0);
      p.x+=(tx-p.x)*Math.min(1,.083*dt);p.y+=(ty-p.y)*Math.min(1,.083*dt);
      p.light=power;
    }
    // Keep the mesh quiet outside the active area, and light the links near the cursor.
    ctx.lineWidth=f.hero?.72:.55;
    for(const [a,b,link] of f.edges){
      const q=f.nodes[a],p=f.nodes[b],power=Math.max(q.light,p.light);
      let opacity=(f.hero?.17:.095)*link*2+power*.4;
      ctx.strokeStyle=rgba(Math.min(.64,opacity),power>.28?rgb:[146,163,200]);ctx.beginPath();ctx.moveTo(q.x,q.y);ctx.lineTo(p.x,p.y);ctx.stroke();
    }
    for(const p of f.nodes){
      const light=p.light,twinkle=animate?(Math.sin(clock*.0013+p.phase)+1)*.5:.5;
      const radius=p.r+light*1.45;const paintColor=p.blue&&light<.3?[132,179,227]:rgb;
      if(light>.18){ctx.fillStyle=rgba(light*.13,paintColor);ctx.beginPath();ctx.arc(p.x,p.y,radius+3.4,0,Math.PI*2);ctx.fill()}
      ctx.fillStyle=rgba(Math.min(.96,(f.hero?.28:.18)+twinkle*.10+light*.67),paintColor);ctx.beginPath();ctx.arc(p.x,p.y,radius,0,Math.PI*2);ctx.fill();
    }
  }
  function redrawStatic(){fields.forEach(f=>{build(f);if(f.visible)paint(f,12,false)})}
  function tick(t){
    frame=0;if(!enabled||document.hidden)return;
    // 30 FPS cap while retaining smooth spring movement; no off-screen hero animation.
    if(t-last>=29){const dt=Math.max(.5,Math.min(2.5,(t-last)/33||1));last=t;clock+=33*dt;fields.forEach(f=>{if(f.visible){if(!f.width)build(f);paint(f,dt,true)}})}
    frame=requestAnimationFrame(tick);
  }
  function start(){if(enabled&&!document.hidden&&!frame){last=0;frame=requestAnimationFrame(tick)}}
  function stop(){if(frame)cancelAnimationFrame(frame);frame=0}
  function apply(){
    root.dataset.nano=enabled?'on':'off';
    document.querySelectorAll('[data-nano-toggle]').forEach(b=>{b.setAttribute('aria-pressed',String(enabled));b.setAttribute('title',enabled?'Pausar efeitos visuais':'Ativar efeitos visuais');const label=b.querySelector('[data-nano-label]');if(label)label.textContent=enabled?'Fundo interativo':'Fundo estático'});
    if(enabled)start();else{stop();pointer.active=false;fields.forEach(f=>{f.nodes.forEach(n=>{n.x=n.bx;n.y=n.by});});redrawStatic()}
  }
  function handlePointer(e){
    if(!enabled)return;
    // Touch does not prevent scroll or capture input. No motion follows keyboard navigation.
    if(e.pointerType==='touch'&&e.type==='pointermove'&&!e.buttons)return;
    pointer.x=e.clientX;pointer.y=e.clientY;pointer.active=true;
    const target=e.target instanceof Element?e.target.closest('.atlas-media-card,.world-card,.portal-node,.era-tab,.reward-tile'):null;
    if(target){const r=target.getBoundingClientRect();target.style.setProperty('--light-x',((e.clientX-r.left)/r.width*100).toFixed(1)+'%');target.style.setProperty('--light-y',((e.clientY-r.top)/r.height*100).toFixed(1)+'%')}
  }
  window.addEventListener('pointermove',handlePointer,{passive:true});
  window.addEventListener('pointerdown',handlePointer,{passive:true});
  window.addEventListener('pointerup',e=>{if(e.pointerType==='touch')pointer.active=false},{passive:true});
  window.addEventListener('pointercancel',()=>{pointer.active=false},{passive:true});
  document.addEventListener('pointerleave',()=>{pointer.active=false},{passive:true});
  window.addEventListener('blur',()=>{pointer.active=false});
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();else{redrawStatic();start()}});
  document.querySelectorAll('[data-nano-toggle]').forEach(b=>b.addEventListener('click',()=>{enabled=!enabled;try{localStorage.setItem(key,enabled?'on':'off')}catch{}apply()}));
  preference.addEventListener('change',e=>{if(e.matches){enabled=false;apply()}});
  if(typeof ResizeObserver==='function'){const resize=new ResizeObserver(()=>{fields.forEach(build);if(!enabled)redrawStatic()});fields.forEach(f=>resize.observe(f.canvas))}
  else window.addEventListener('resize',()=>{fields.forEach(build);if(!enabled)redrawStatic()});
  if(typeof IntersectionObserver==='function'){const observer=new IntersectionObserver(entries=>{for(const entry of entries){const f=fields.find(x=>x.canvas===entry.target);if(f){f.visible=entry.isIntersecting;if(f.visible){build(f);if(!enabled)paint(f,12,false)}}}});fields.filter(f=>f.hero).forEach(f=>observer.observe(f.canvas))}
  new MutationObserver(()=>{rgb=rgbColor(getAccent());if(!enabled)redrawStatic()}).observe(root,{attributes:true,attributeFilter:['data-theme']});
  fields.forEach(build);apply();
})();
