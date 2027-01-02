'use strict';
// Original procedural halftone: a dense regular matrix, with moving waves of dot radius and colour.
// Decorative only. Background artwork is a separate, optional local image.
(function(){
  const root=document.documentElement;
  const preference=window.matchMedia('(prefers-reduced-motion: reduce)');
  const key='atlas-visual-effects-v2:'+location.pathname.replace(/(?:index|hq)\.html$/,'').replace(/\/$/,'');
  const artKey='atlas-visual-art-v1:'+location.pathname.replace(/(?:index|hq)\.html$/,'').replace(/\/$/,'');
  let enabled=!preference.matches,artEnabled=true;
  try{artEnabled=localStorage.getItem(artKey)!=='off'}catch{}
  try{const saved=localStorage.getItem(key);if(saved!==null)enabled=saved==='on'}catch{}
  const pointer={x:-1000,y:-1000,active:false,touchUntil:0};
  const pulses=[];
  const fields=Array.from(document.querySelectorAll('canvas[data-nano]')).map(canvas=>{
    const ctx=canvas.getContext('2d',{alpha:true});if(!ctx)return null;
    return {canvas,ctx,hero:canvas.dataset.nano==='hero',nodes:[],buckets:Array.from({length:32},()=>[]),width:0,height:0,ratio:1,step:12,visible:true};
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
    // Regular halftone screen. Cap the count to keep phones and large displays responsive.
    const step=Math.max(w<600?10:12,Math.sqrt(w*h/(f.hero?6300:10500)));
    f.step=step;
    const rows=Math.ceil(h/step)+2,cols=Math.ceil(w/step)+2;
    const nodes=[];
    for(let row=0;row<rows;row++)for(let col=0;col<cols;col++){
      const bx=(col-.5)*step,by=(row-.5)*step;
      // Phase is coherent across the field; no random positions or connecting lines.
      const px=bx/Math.max(1,w),py=by/Math.max(1,h);
      const phase=bx*.012+by*.018+2.2*Math.sin(px*4.7-py*2.7);
      const secondary=bx*.019-by*.013+1.3*Math.cos(px*6+py*3.3);
      nodes.push({bx,by,phase,secondary,px,py,x:bx,y:by,radius:.8});
    }
    f.nodes=nodes;
  }
  function paint(f,dt,animate){
    if(!f.width||!f.height)return;
    const ctx=f.ctx,w=f.width,h=f.height,r=f.canvas.getBoundingClientRect();
    const mx=pointer.x-r.left,my=pointer.y-r.top;
    const near=(pointer.active||clock<pointer.touchUntil)&&mx>-110&&my>-110&&mx<w+110&&my<h+110&&animate;
    const time=animate?clock*.001:0;
    const ax=w*(.52+.34*Math.sin(time*.39+.3)),ay=h*(.48+.25*Math.cos(time*.49));
    const gx=near?Math.max(0,Math.min(w,mx)):ax,gy=near?Math.max(0,Math.min(h,my)):ay;
    const reach=Math.max(116,Math.min(w*.39,260));
    const blue=[82,178,203],soft=[255,224,170],muted=[143,177,196];
    ctx.clearRect(0,0,w,h);
    // Soft light beneath the sharply resolved dots, following the user's pointer.
    const glow=ctx.createRadialGradient(gx,gy,0,gx,gy,Math.max(200,w*.42));
    glow.addColorStop(0,rgba(near?.20:(f.hero?.045:.04)));
    glow.addColorStop(.5,rgba(near?.065:.018));glow.addColorStop(1,rgba(0));
    ctx.fillStyle=glow;ctx.fillRect(0,0,w,h);
    const bx=w*(.22+.16*Math.sin(time*.33+1.6)),by=h*(.73+.18*Math.cos(time*.29));
    const second=ctx.createRadialGradient(bx,by,0,bx,by,Math.max(170,w*.58));
    second.addColorStop(0,rgba(f.hero?.045:.04,blue));second.addColorStop(1,rgba(0,blue));
    ctx.fillStyle=second;ctx.fillRect(0,0,w,h);
    // Draw only 32 joined paths (four colour families × eight alpha levels)
    // rather than thousands of independent fill calls.
    const buckets=f.buckets;for(const b of buckets)b.length=0;
    const colors=[muted,blue,rgb,soft],radiusMax=f.step*.32;
    for(const p of f.nodes){
      const waveA=(Math.sin(p.phase-time*.92)+1)*.5;
      const waveB=(Math.sin(p.secondary+time*.59)+1)*.5;
      const tone=Math.pow(Math.max(0,Math.min(1,waveA*.77+waveB*.23)),1.6);
      const dx=p.bx-gx,dy=p.by-gy;
      const d=Math.hypot(dx,dy),focus=near?Math.max(0,1-d/reach):0;
      let ring=0;
      if(animate)for(const wave of pulses){
        const age=clock-wave.at;
        if(age<0||age>=1450)continue;
        const distance=Math.hypot(p.bx-(wave.x-r.left),p.by-(wave.y-r.top));
        const crest=age*.22;
        ring=Math.max(ring,Math.max(0,1-Math.abs(distance-crest)/(20+age*.008))*(1-age/1450));
      }
      const active=Math.min(1,focus*focus*.86+ring*.85);
      const drift=animate?Math.sin(p.phase*.62+time*1.1)*1.3:0;
      const shift=active*(f.step*.78);
      const tx=p.bx+drift+(d>1?dx/d*shift:0);
      const ty=p.by+(animate?Math.cos(p.secondary*.72-time*.87)*1.1:0)+(d>1?dy/d*shift:0);
      const radius=Math.max(.48,Math.min(f.step*.45,.54+tone*radiusMax+active*f.step*.19));
      if(animate){const smooth=Math.min(1,.32*dt);p.x+=(tx-p.x)*smooth;p.y+=(ty-p.y)*smooth;p.radius+=(radius-p.radius)*smooth}
      else{p.x=p.bx;p.y=p.by;p.radius=radius}
      const chroma=(Math.sin(p.px*5.7-p.py*2+time*.23)+1)*.5;
      let family=chroma>.58?2:chroma<.32?1:0;
      if(active>.24)family=active>.79?3:2;
      // Preserve the portrait and typography: the texture becomes finer over the artwork.
      // The active ripple remains bright even where the resting dots are subtle.
      const imageZone=w<600?Math.max(0,Math.min(1,(p.py-.36)/.45)):Math.max(0,Math.min(1,(p.px-.32)/.38));
      const artQuiet=f.hero&&artEnabled?1-.47*imageZone:1;
      const ambient=artEnabled?.38:.61;
      const contrast=((f.hero?.15:.10)+tone*ambient)*artQuiet+active*.66;
      const level=Math.min(7,Math.max(0,Math.round(contrast*7)));
      if(level>0)buckets[family*8+level].push(p);
    }
    for(let i=0;i<buckets.length;i++){
      const list=buckets[i];if(!list.length)continue;
      const family=Math.floor(i/8),alpha=(i%8)/7;
      ctx.fillStyle=rgba(alpha,colors[family]);ctx.beginPath();
      for(const p of list){ctx.moveTo(p.x+p.radius,p.y);ctx.arc(p.x,p.y,p.radius,0,Math.PI*2)}
      ctx.fill();
    }
  }
  function redrawStatic(){fields.forEach(f=>{build(f);if(f.visible)paint(f,12,false)})}
  function tick(t){
    frame=0;if(!enabled||document.hidden)return;
    // 30 FPS cap while retaining smooth spring movement; no off-screen hero animation.
    if(t-last>=32){const dt=Math.max(.5,Math.min(2.5,(t-last)/33||1));last=t;clock+=33*dt;while(pulses.length&&clock-pulses[0].at>1450)pulses.shift();fields.forEach(f=>{if(f.visible){if(!f.width)build(f);paint(f,dt,true)}})}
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
  function applyArt(){
    root.dataset.atlasArt=artEnabled?'on':'off';
    document.querySelectorAll('[data-art-toggle]').forEach(b=>{b.setAttribute('aria-pressed',String(artEnabled));b.setAttribute('title',artEnabled?'Ocultar arte de fundo':'Mostrar arte de fundo');const label=b.querySelector('[data-art-label]');if(label)label.textContent=artEnabled?'Arte de fundo':'Sem imagem'});
  }
  document.querySelectorAll('[data-art-toggle]').forEach(b=>b.addEventListener('click',()=>{artEnabled=!artEnabled;try{localStorage.setItem(artKey,artEnabled?'on':'off')}catch{}applyArt()}));
  fields.forEach(build);applyArt();apply();
})();
