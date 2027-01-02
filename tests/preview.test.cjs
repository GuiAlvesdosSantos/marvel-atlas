const fs=require('fs'),vm=require('vm'),assert=require('assert/strict'),path=require('path');
const root=path.resolve(__dirname,'..'),html=fs.readFileSync(path.join(root,'proposta/index.html'),'utf8');
const ids=new Set([...html.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]));
const store=new Map();
let blockWrites=false;
function createApp(pathname="/marvel-atlas/proposta/"){
 const nodes=new Map(),listeners=[];
 class El{
  constructor(key){this.key=key;this.dataset={};this.style={setProperty:(k,v)=>this.style[k]=v};this.classes=new Set();this.classList={add:x=>this.classes.add(x),remove:x=>this.classes.delete(x),contains:x=>this.classes.has(x),toggle:(x,on)=>{const use=on===undefined?!this.classes.has(x):on;if(use)this.classes.add(x);else this.classes.delete(x);return use}};this.children=[];this.attrs={};this.value=key==='#v8MissionStatus'||key==='#v8MissionRoute'?'all':'';this.open=false;this._inner='';}
  set innerHTML(v){this._inner=v}get innerHTML(){return this._inner}
  addEventListener(t,f){this[t]=f}setAttribute(k,v){this.attrs[k]=v}removeAttribute(k){delete this.attrs[k]}showModal(){this.open=true}close(){this.open=false}append(el){nodes.set('#'+el.id,el);this.children.push(el)}remove(){nodes.delete('#'+this.id)}scrollIntoView(){}focus(){}click(){this.onclick?.()}get offsetWidth(){return 100}
 }
 function select(s){if(!nodes.has(s)){if(s.startsWith('#')&&!ids.has(s.slice(1)))return null;nodes.set(s,new El(s))}return nodes.get(s)}
 const doc={documentElement:new El('root'),querySelector:select,querySelectorAll:s=>s==='dialog'?[...ids].filter(id=>['details','worlds','appearance','about','backup','missions','missionDetail','gameGuide','achievements','rewards','v8Profile','v8Inspect'].includes(id)).map(id=>select('#'+id)):[],addEventListener:(k,f)=>listeners.push([k,f]),createElement:k=>new El(k)};
 const ctx=vm.createContext({document:doc,location:{pathname},URLSearchParams,window:{addEventListener(){}},localStorage:{getItem:k=>store.get(k)||null,setItem:(k,v)=>{if(blockWrites)throw Error('Storage unavailable');store.set(k,v)}},console,confirm:()=>true,clearTimeout(){},setTimeout(){return 1}});
 for(const name of ['data.js','franchises.js','edition11-catalog.js','edition14-audit.js','game.js','rewards.js','runtime.js','edition8.js','edition10.js','storage.js','sources.js','app.js','proposta/preview.js'])vm.runInContext(fs.readFileSync(path.join(root,name),'utf8'),ctx,{filename:name});
 const run=s=>vm.runInContext(s,ctx);
 return {run,select,clickData:(key,value)=>{const b=new El('button');b.dataset[key]=value;b.hasAttribute=()=>false;for(const [type,f] of listeners)if(type==='click')f({target:{closest:()=>b}})}};
}

const originalKey='atlas-universos-marvel-local-v1:/marvel-atlas';
const archiveKey='atlas-universos-marvel-archive-v1:/marvel-atlas';
store.set(originalKey,JSON.stringify({watched:['ca1'],started:[],episodes:{}}));
store.set(originalKey+'/proposta',JSON.stringify({watched:['eyes'],started:['act1'],episodes:{act1:1}}));
store.set(archiveKey,JSON.stringify(['123']));
store.set(archiveKey+'/proposta',JSON.stringify(['456']));
store.set(originalKey+'/proposta:settings:profile-v8',JSON.stringify({alias:'Gui',cosmetic:'initiate'}));
let app=createApp(),r=app.run;
assert.equal(r('LOCAL_KEY'),originalKey);
assert.equal(r('ARCHIVE_KEY'),archiveKey);
assert.equal(r('watched.size'),2);
assert.equal(r("countEp(byId.get('act1'))"),1);
assert.equal(r('v8Data().alias'),'Gui');
assert.equal(r('atlas13ArchiveRead()'),2);
assert.ok(store.get(originalKey+':before-unified-v1'));
assert.ok(store.get(originalKey+'/proposta')); // originals retained, not erased
assert.equal(r('allTitles.length'),546);
assert.equal(r('rewardDefs.length'),4413);
assert.ok(app.select('#eraRail').innerHTML.includes('1930s'));
assert.ok(app.select('#eraRail').innerHTML.includes('2020s'));
assert.ok(app.select('#eraSelection').innerHTML.includes('Marvel Comics (1939) #1'));
assert.ok(r("rewardBadge(rewardById.get('title:ca1'))").includes('format-film'));
assert.ok(r("rewardBadge(rewardById.get('unit:eyes:1'))").includes('--art-angle:'));
const stale=createApp('/marvel-atlas/index.html');
assert.ok(stale.run("watched.has('ca1') && watched.has('eyes')"));
r("toggle('im1')");
stale.run("toggle('thor1')"); // saving from a stale tab cannot erase im1
app=createApp();r=app.run;
assert.ok(r("watched.has('im1') && watched.has('thor1')"));
assert.equal(r("countEp(byId.get('act1'))"),1);
assert.ok(r("rewardSnapshot().has('title:ca1')"));
r("toggle('ca1')");
app=createApp('/marvel-atlas/proposta/index.html');r=app.run;
assert.equal(r("watched.has('ca1')"),false); // legacy preview migration ran only once
r("toggle('ca1')");
blockWrites=true;r("toggle('im2')");
assert.equal(r('syncState'),'error');assert.ok(r("watched.has('im2')"));
blockWrites=false;r('retrySync()');
app=createApp();r=app.run;assert.ok(r("watched.has('im2')"));assert.equal(r('syncState'),'saved');
console.log('PASS: old root and preview saves migrated, archive/profile preserved, URL variants, stale tab changes, unmarking, retry, refresh and rewards.');
assert.ok(app.select('#primaryNav').innerHTML.includes('symbol-film'));
assert.ok(app.select('#primaryNav').innerHTML.includes('symbol-book'));
assert.ok(app.select('#atlasMediaGrid').innerHTML.includes('nano-format-card'));
assert.ok(app.select('#atlasMediaGrid').innerHTML.includes('159'));
assert.ok(app.select('#worldGrid').innerHTML.includes('world-symbol'));
console.log('PASS: catalogue-specific CSS symbols and format totals.');
r("setRoute('mcu');viewMode='timeline';saveSettings();renderList()");
assert.ok(app.select('#list').classList.contains('timeline-mode'));
assert.ok(app.select('#list').innerHTML.includes('timeline-marker'));
assert.ok(app.select('#timelineCaption').textContent.includes('Sequência sugerida'));
assert.ok(app.select('#list').innerHTML.indexOf('item-ca1')<app.select('#list').innerHTML.indexOf('item-act1'));
app.select('#timelineRelease').onclick();
assert.equal(r('sort'),'release');
assert.ok(app.select('#timelineCaption').textContent.includes('Ordem de lançamento'));
app.select('#timelineRoute').onclick();
assert.equal(r('sort'),'route');
r("viewMode='list';renderList()");
assert.equal(app.select('#list').classList.contains('timeline-mode'),false);
assert.equal(app.select('#timelineInfo').hidden,true);
app.select('#eraRail').click({target:{closest:()=>({dataset:{era:'2010'}})}});
app.select('#openEraTimeline').onclick();
assert.equal(r('viewMode'),'timeline');
assert.equal(r('route'),'all');
assert.equal(r('sort'),'release');
assert.equal(r('atlas11PageIndex'),r("Math.floor(routeItems('all').findIndex(x=>x.year>=2010)/atlas11PageSize)"));
app=createApp();r=app.run;
assert.equal(r('viewMode'),'timeline');
assert.ok(r("watched.has('ca1')"));
assert.equal(r("countEp(byId.get('act1'))"),1);
console.log('PASS: timeline uses route and release ordering, decade jump, persistent mode and unchanged progress.');

// The backdrop and both navigation layers must be siblings in .shell. An
// external backdrop would cover the shell as a whole, including its drawer.
assert.match(html,/<\/main>\s*<nav class="mobile-nav"[^>]*>[^]*?<\/nav>\s*<div id="shade" class="shade" hidden><\/div>\s*<\/div>\s*<dialog/);
const nanoCSS=fs.readFileSync(path.join(root,'proposta/nano.css'),'utf8');
assert.match(nanoCSS,/\.atlas-preview \.sidebar\{[^}]*z-index:40\}/);
assert.match(nanoCSS,/\.atlas-preview \.shade:not\(\[hidden\]\)\{[^}]*z-index:35\}/);
assert.match(nanoCSS,/\.atlas-preview \.mobile-nav\{z-index:25\}/);
app.select('#menuBtn').onclick();assert.equal(app.select('#sidebar').classList.contains('open'),true);assert.equal(app.select('#shade').hidden,false);
app.select('#shade').onclick();assert.equal(app.select('#sidebar').classList.contains('open'),false);assert.equal(app.select('#shade').hidden,true);
console.log('PASS: mobile drawer and backdrop stacking order, menu opening and closing.');
