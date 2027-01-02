const fs=require('fs'),vm=require('vm'),assert=require('assert/strict'),path=require('path');
const source=fs.readFileSync(path.join(__dirname,'../proposta/nano.js'),'utf8');
function harness(reduced=false){
 const calls=[],store=new Map(),events={},docEvents={},raf=new Map();let id=0;
 class Element {closest(){return null}}
 const ctx={setTransform(){},clearRect(){},createRadialGradient(...xy){calls.push(['gradient',...xy]);return {addColorStop(){}}},fillRect(){},beginPath(){},moveTo(){},lineTo(){},stroke(){},arc(...args){calls.push(['arc',...args])},fill(){}};
 const canvas={dataset:{nano:'hero'},getContext:()=>ctx,getBoundingClientRect:()=>({width:740,height:360,left:0,top:0})};
 const label={textContent:''},button={attrs:{},setAttribute(k,v){this.attrs[k]=v},querySelector(){return label},addEventListener(t,f){this[t]=f}};
 const root={dataset:{}};
 const win={devicePixelRatio:1,matchMedia:()=>({matches:reduced,addEventListener(){}}),addEventListener(k,f){events[k]=f}};
 const doc={documentElement:root,hidden:false,querySelectorAll(s){return s==='canvas[data-nano]'?[canvas]:[button]},addEventListener(k,f){docEvents[k]=f}};
 const context={window:win,document:doc,location:{pathname:'/marvel-atlas/proposta/'},getComputedStyle:()=>({getPropertyValue:()=> '#ed5966'}),Element,MutationObserver:class {observe(){}},ResizeObserver:class{observe(){}},IntersectionObserver:class{observe(){}},localStorage:{getItem:k=>store.get(k)??null,setItem:(k,v)=>store.set(k,v)},requestAnimationFrame(f){raf.set(++id,f);return id},cancelAnimationFrame(i){raf.delete(i)}};
 vm.runInNewContext(source,context);
 function step(t){const [key,f]=raf.entries().next().value||[];if(f){raf.delete(key);f(t)}}
 return {calls,store,root,events,raf,step,button,label};
}
const h=harness();assert.equal(h.root.dataset.nano,'on');assert.equal(h.raf.size,1);
h.step(100);const initial=h.calls.filter(c=>c[0]==='arc').length;assert.ok(initial>20);
h.events.pointermove({clientX:250,clientY:120,pointerType:'mouse',type:'pointermove',target:null});
h.step(150);assert.ok(h.calls.some(c=>c[0]==='gradient'&&c[1]===250&&c[2]===120));
h.button.click();assert.equal(h.root.dataset.nano,'off');assert.equal(h.raf.size,0);assert.equal(h.store.get('atlas-visual-effects-v2:/marvel-atlas/proposta'),'off');
h.button.click();assert.equal(h.root.dataset.nano,'on');assert.equal(h.raf.size,1);
const reduced=harness(true);assert.equal(reduced.root.dataset.nano,'off');assert.equal(reduced.raf.size,0);
console.log('PASS: procedural mesh, pointer-following gradient, pause/resume, isolated settings, reduced-motion default.');
const idle=harness();
idle.step(100);const idleGradient=idle.calls.filter(c=>c[0]==='gradient')[0];
idle.step(180);const secondIdle=idle.calls.filter(c=>c[0]==='gradient')[2];
assert.notEqual(idleGradient[1],secondIdle[1]);
idle.events.pointerdown({clientX:150,clientY:180,pointerType:'touch',type:'pointerdown',target:null});
idle.events.pointerup({pointerType:'touch'});
idle.step(240);assert.ok(idle.calls.some(c=>c[0]==='gradient'&&c[1]===150&&c[2]===180));
console.log('PASS: autonomous motion and touch illumination remains after finger release.');
