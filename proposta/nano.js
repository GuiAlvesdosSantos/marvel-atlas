'use strict';
// Original procedural visual: a field of small light nodes, connections and cursor-responsive motion.
// No network requests, illustrations, audio or framework. All canvases are purely decorative.
(function(){
  const root=document.documentElement;
  const preference=window.matchMedia('(prefers-reduced-motion: reduce)');
  const key='atlas-visual-effects-v2:'+location.pathname.replace(/(?:index|hq)\.html$/,'').replace(/\/$/,'');
  let enabled=!preference.matches;
  try{const saved=localStorage.getItem(key);if(saved!==null)enabled=saved==='on'}catch{}
  const pointer={x:-1000,y:-1000,active:false,touchUntil:0};
  const pulses=[];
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
    const target=f.hero?(w<600?108:178):(w<600?114:225);
    const step=Math.max(f.hero?31:42,Math.sqrt(w*h/target)),rows=Math.ceil(h/step)+2,cols=Math.ceil(w/step)+2;
    const points=[],edges=[];
    for(let row=0;row<rows;row++)for(let col=0;col<cols;col++){
      const bx=col*step-step*.32+(row%2)*step*.46+(Math.random()-.5)*step*.55;
      const by=row*step-step*.27+(Math.random()-.5)*step*.56;
      points.push({bx,by,x:bx,y:by,vx:0,vy:0,phase:Math.random()*Math.PI*2,r:Math.random()<.15?2.1:Math.random()*1.05+1,blue:Math.random()>.62});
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
    const near=(pointer.active||clock<pointer.touchUntil)&&mx>-100&&my>-100&&mx<w+100&&my<h+100&&animate;
    const ax=animate?w*(.53+.36*Math.sin(clock*.00042)):w*.72;
    const ay=animate?h*(.49+.32*Math.cos(clock*.00053)):h*.42;
    const gx=near?Math.max(0,Math.min(w,mx)):ax,gy=near?Math.max(0,Math.min(h,my)):ay;
    const reach=f.hero?Math.max(170,Math.min(w*.4,270)):240;
    ctx.clearRect(0,0,w,h);
    // Visible, continuously travelling dual-colour illumination, not just a hover effect.
    const glow=ctx.createRadialGradient(gx,gy,0,gx,gy,f.hero?Math.max(205,w*.47):Math.max(280,w*.43));
    glow.addColorStop(0,rgba(near?(f.hero?.42:.29):(f.hero?.28:.16)));
    glow.addColorStop(.35,rgba(near?.22:.12));glow.addColorStop(.73,rgba(.035));glow.addColorStop(1,rgba(0));
    ctx.fillStyle=glow;ctx.fillRect(0,0,w,h);
    const blue=[102,145,255],violet=[165,110,244],bx=w*(.2+.13*Math.sin(clock*.00035+1.6)),by=h*(.73+.18*Math.cos(clock*.00029));
    const second=ctx.createRadialGradient(bx,by,0,bx,by,Math.max(170,w*.55));
    second.addColorStop(0,rgba(f.hero?.22:.12,blue));second.addColorStop(.55,rgba(f.hero?.09:.05,violet));second.addColorStop(1,rgba(0,violet));
    ctx.fillStyle=second;ctx.fillRect(0,0,w,h);
    for(const p of f.nodes){
      const dx=p.bx-gx,dy=p.by-gy,d=Math.hypot(dx,dy),power=animate?Math.max(0,1-d/reach):0;
      const auto=Math.max(0,1-Math.hypot(p.bx-ax,p.by-ay)/(reach*1.25));
      let ring=0;
      for(const wave of pulses){const distance=Math.hypot(p.bx-(wave.x-r.left),p.by-(wave.y-r.top)),age=clock-wave.at,crest=age*.24;
        if(age>=0&&age<1450)ring=Math.max(ring,Math.max(0,1-Math.abs(distance-crest)/35)*(1-age/1450));}
      const push=(power*power*(near?76:23)+ring*26);
      const drift=animate?12:0;
      const tx=p.bx+Math.cos(clock*.00125+p.phase)*drift+Math.sin(p.by*.019+clock*.0012)*drift*.55+(d>1?dx/d*push:0);
      const ty=p.by+Math.sin(clock*.00097+p.phase)*drift+Math.cos(p.bx*.017+clock*.0011)*drift*.48+(d>1?dy/d*push:0);
      p.x+=(tx-p.x)*Math.min(1,.12*dt);p.y+=(ty-p.y)*Math.min(1,.12*dt);
      p.light=Math.max(power*(near?1:.65),auto*.49,ring);
      p.wave=ring;
    }
    // Moving signals passing along the mesh, brighter around the active point.
    ctx.lineWidth=f.hero?1.02:.78;
    for(const [a,b,link] of f.edges){
      const q=f.nodes[a],p=f.nodes[b],power=Math.max(q.light,p.light);
      const opacity=(f.hero?.16:.12)+link*(f.hero?.19:.14)+power*.47;
      const lineColor=power>.28?rgb:(p.blue&&q.blue?blue:[151,158,207]);
      ctx.strokeStyle=rgba(Math.min(.83,opacity),lineColor);ctx.beginPath();ctx.moveTo(q.x,q.y);ctx.lineTo(p.x,p.y);ctx.stroke();
      if(animate&&link>.35&&((a*13+b*19)%9===0)){
        const travel=(clock*.00052+(a+b)*.135)%1;
        ctx.fillStyle=rgba(.45+power*.38,p.blue?blue:rgb);ctx.beginPath();ctx.arc(q.x+(p.x-q.x)*travel,q.y+(p.y-q.y)*travel,1.45+power*.8,0,Math.PI*2);ctx.fill();
      }
    }
    for(const p of f.nodes){
      const light=p.light,twinkle=animate?(Math.sin(clock*.0021+p.phase)+1)*.5:.45;
      const radius=p.r+light*1.65;const paintColor=p.blue&&light<.55?blue:rgb;
      ctx.fillStyle=rgba((f.hero?.085:.05)+light*.17,paintColor);ctx.beginPath();ctx.arc(p.x,p.y,radius+3.5+light*2,0,Math.PI*2);ctx.fill();
      ctx.fillStyle=rgba(Math.min(1,(f.hero?.43:.36)+twinkle*.21+light*.53),paintColor);ctx.beginPath();ctx.arc(p.x,p.y,radius,0,Math.PI*2);ctx.fill();
      if(p.r>2||light>.55){ctx.fillStyle=rgba(.66+light*.3,[242,235,255]);ctx.beginPath();ctx.arc(p.x,p.y,.65+light*.4,0,Math.PI*2);ctx.fill()}
    }
    if(animate){for(const wave of pulses){const age=clock-wave.at;if(age<0||age>=1450)continue;const strength=(1-age/1450)*.38;ctx.lineWidth=1.25;ctx.strokeStyle=rgba(strength);ctx.beginPath();ctx.arc(wave.x-r.left,wave.y-r.top,age*.24+3,0,Math.PI*2);ctx.stroke()}}
  }
  function redrawStatic(){fields.forEach(f=>{build(f);if(f.visible)paint(f,12,false)})}
  function tick(t){
    frame=0;if(!enabled||document.hidden)return;
    // 30 FPS cap while retaining smooth spring movement; no off-screen hero animation.
    if(t-last>=29){const dt=Math.max(.5,Math.min(2.5,(t-last)/33||1));last=t;clock+=33*dt;while(pulses.length&&clock-pulses[0].at>1450)pulses.shift();fields.forEach(f=>{if(f.visible){if(!f.width)build(f);paint(f,dt,true)}})}
    frame=requestAnimationFrame(tick);
  }
  function start(){if(enabled&&!document.hidden&&!frame){last=0;frame=requestAnimationFrame(tick)}}
  function stop(){if(frame)cancelAnimationFrame(frame);frame=0}
  function apply(){
    root.dataset.nano=enabled?'on':'off';
    document.querySelectorAll('[data-nano-toggle]').forEach(b=>{b.setAttribute('aria-pressed',String(enabled));b.setAttribute('title',enabled?'Pausar efeitos visuais':'Ativar efeitos visuais');const label=b.querySelector('[data-nano-label]');if(label)label.textContent=enabled?'Fundo interativo':'Fundo estático'});
    if(enabled)start();else{stop();pointer.active=false;pointer.touchUntil=0;pulses.length=0;fields.forEach(f=>{f.nodes.forEach(n=>{n.x=n.bx;n.y=n.by});});redrawStatic()}
  }
  function handlePointer(e){
    if(!enabled)return;
    // Touch does not prevent scroll or capture input. No motion follows keyboard navigation.
    if(e.pointerType==='touch'&&e.type==='pointermove'&&!e.buttons)return;
    pointer.x=e.clientX;pointer.y=e.clientY;pointer.active=true;
    if(e.pointerType==='touch')pointer.touchUntil=clock+1800;
    if(e.type==='pointerdown'){pulses.push({x:e.clientX,y:e.clientY,at:clock});if(pulses.length>3)pulses.shift()}
    const target=e.target instanceof Element?e.target.closest('.atlas-media-card,.world-card,.portal-node,.era-tab,.reward-tile'):null;
    if(target){const r=target.getBoundingClientRect();target.style.setProperty('--light-x',((e.clientX-r.left)/r.width*100).toFixed(1)+'%');target.style.setProperty('--light-y',((e.clientY-r.top)/r.height*100).toFixed(1)+'%')}
  }
  window.addEventListener('pointermove',handlePointer,{passive:true});
  window.addEventListener('pointerdown',handlePointer,{passive:true});
  window.addEventListener('pointerup',e=>{if(e.pointerType==='touch'){pointer.active=false;pointer.touchUntil=clock+1800}},{passive:true});
  window.addEventListener('pointercancel',()=>{pointer.active=false;pointer.touchUntil=clock+900},{passive:true});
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
