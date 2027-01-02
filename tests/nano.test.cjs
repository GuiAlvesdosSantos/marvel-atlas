const fs=require('fs'),vm=require('vm'),assert=require('assert/strict'),path=require('path');
const source=fs.readFileSync(path.join(__dirname,'../proposta/nano.js'),'utf8');
function harness(reduced=false){
 const calls=[],store=new Map(),events={},docEvents={},raf=new Map();let id=0;
 class Element {closest(){return null}}
 const ctx={setTransform(){},clearRect(){},createRadialGradient(...xy){calls.push(['gradient',...xy]);return {addColorStop(){}}},fillRect(){},beginPath(){},moveTo(){},lineTo(){},stroke(){calls.push(["stroke"])},arc(...args){calls.push(['arc',...args])},fill(){}};
 const canvas={dataset:{nano:'hero'},getContext:()=>ctx,getBoundingClientRect:()=>({width:740,height:360,left:0,top:0})};
 const makeButton=()=>({label:{textContent:''},attrs:{},setAttribute(k,v){this.attrs[k]=v},querySelector(){return this.label},addEventListener(t,f){this[t]=f}});
 const button=makeButton(),art=makeButton(),label=button.label;
 const root={dataset:{}};
 const win={devicePixelRatio:1,matchMedia:()=>({matches:reduced,addEventListener(){}}),addEventListener(k,f){events[k]=f}};
 const doc={documentElement:root,hidden:false,querySelectorAll(s){return s==='canvas[data-nano]'?[canvas]:s==='[data-art-toggle]'?[art]:[button]},addEventListener(k,f){docEvents[k]=f}};
 const context={window:win,document:doc,location:{pathname:'/marvel-atlas/proposta/'},getComputedStyle:()=>({getPropertyValue:()=> '#ed5966'}),Element,MutationObserver:class {observe(){}},ResizeObserver:class{observe(){}},IntersectionObserver:class{observe(){}},localStorage:{getItem:k=>store.get(k)??null,setItem:(k,v)=>store.set(k,v)},requestAnimationFrame(f){raf.set(++id,f);return id},cancelAnimationFrame(i){raf.delete(i)}};
 vm.runInNewContext(source,context);
 function step(t){const [key,f]=raf.entries().next().value||[];if(f){raf.delete(key);f(t)}}
 return {calls,store,root,events,raf,step,button,art,label};
}
const h=harness();assert.equal(h.root.dataset.nano,'on');assert.equal(h.raf.size,1);
h.step(100);const initial=h.calls.filter(c=>c[0]==='arc').length;assert.ok(initial>1000);
const arcs=h.calls.filter(c=>c[0]==="arc");assert.ok(Math.max(...arcs.map(a=>a[3]))-Math.min(...arcs.map(a=>a[3]))>1.5);assert.equal(h.calls.filter(c=>c[0]==="stroke").length,0);
h.events.pointermove({clientX:250,clientY:120,pointerType:'mouse',type:'pointermove',target:null});
h.step(150);assert.ok(h.calls.some(c=>c[0]==='gradient'&&c[1]===250&&c[2]===120));
h.button.click();assert.equal(h.root.dataset.nano,'off');assert.equal(h.raf.size,0);assert.equal(h.store.get('atlas-visual-effects-v2:/marvel-atlas/proposta'),'off');
h.button.click();assert.equal(h.root.dataset.nano,'on');assert.equal(h.raf.size,1);
const reduced=harness(true);assert.equal(reduced.root.dataset.nano,'off');assert.equal(reduced.raf.size,0);
console.log('PASS: dense variable-size halftone, no connecting strokes, pointer-following gradient, pause/resume, isolated settings, reduced-motion default.');
const idle=harness();
idle.step(100);const idleGradient=idle.calls.filter(c=>c[0]==='gradient')[0];
idle.step(180);const secondIdle=idle.calls.filter(c=>c[0]==='gradient')[2];
assert.notEqual(idleGradient[1],secondIdle[1]);
idle.events.pointerdown({clientX:150,clientY:180,pointerType:'touch',type:'pointerdown',target:null});
idle.events.pointerup({pointerType:'touch'});
idle.step(240);assert.ok(idle.calls.some(c=>c[0]==='gradient'&&c[1]===150&&c[2]===180));
console.log('PASS: autonomous motion and touch illumination remains after finger release.');

assert.equal(idle.root.dataset.atlasArt,'on');
idle.art.click();assert.equal(idle.root.dataset.atlasArt,'off');assert.equal(idle.root.dataset.nano,'on');assert.equal(idle.store.get('atlas-visual-art-v1:/marvel-atlas/proposta'),'off');
idle.art.click();assert.equal(idle.root.dataset.atlasArt,'on');assert.equal(idle.raf.size,1);
console.log('PASS: background artwork can be hidden independently of the living dot screen.');
