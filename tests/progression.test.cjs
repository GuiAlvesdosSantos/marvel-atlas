const fs=require('fs'),vm=require('vm'),assert=require('assert/strict'),path=require('path');
const root=path.resolve(__dirname,'..'),html=fs.readFileSync(path.join(root,'index.html'),'utf8');
const ids=new Set([...html.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]));
const store=new Map();
function createApp(){
 const nodes=new Map(),listeners=[];
 class El{
  constructor(key){this.key=key;this.dataset={};this.style={setProperty:(k,v)=>this.style[k]=v};this.classes=new Set();this.classList={add:x=>this.classes.add(x),remove:x=>this.classes.delete(x),contains:x=>this.classes.has(x),toggle:(x,on)=>{const use=on===undefined?!this.classes.has(x):on;if(use)this.classes.add(x);else this.classes.delete(x);return use}};this.children=[];this.attrs={};this.value=key==='#v8MissionStatus'||key==='#v8MissionRoute'?'all':'';this.open=false;this._inner='';}
  set innerHTML(v){this._inner=v}get innerHTML(){return this._inner}
  addEventListener(t,f){this[t]=f}setAttribute(k,v){this.attrs[k]=v}removeAttribute(k){delete this.attrs[k]}showModal(){this.open=true}close(){this.open=false}append(el){nodes.set('#'+el.id,el);this.children.push(el)}remove(){nodes.delete('#'+this.id)}scrollIntoView(){}focus(){}click(){this.onclick?.()}get offsetWidth(){return 100}
 }
 function select(s){if(!nodes.has(s)){if(s.startsWith('#')&&!ids.has(s.slice(1)))return null;nodes.set(s,new El(s))}return nodes.get(s)}
 const doc={documentElement:new El('root'),querySelector:select,querySelectorAll:s=>s==='dialog'?[...ids].filter(id=>['details','worlds','appearance','about','backup','missions','missionDetail','gameGuide','achievements','rewards','v8Profile','v8Inspect'].includes(id)).map(id=>select('#'+id)):[],addEventListener:(k,f)=>listeners.push([k,f]),createElement:k=>new El(k)};
 const ctx=vm.createContext({document:doc,location:{pathname:'/marvel-atlas/'},URLSearchParams,window:{addEventListener(){}},localStorage:{getItem:k=>store.get(k)||null,setItem:(k,v)=>store.set(k,v)},console,confirm:()=>true,clearTimeout(){},setTimeout(){return 1}});
 for(const name of ['data.js','franchises.js','edition11-catalog.js','edition14-audit.js','game.js','rewards.js','runtime.js','edition8.js','edition10.js','storage.js','sources.js','app.js'])vm.runInContext(fs.readFileSync(path.join(root,name),'utf8'),ctx,{filename:name});
 const run=s=>vm.runInContext(s,ctx);
 return {run,select,clickData:(key,value)=>{const b=new El('button');b.dataset[key]=value;b.hasAttribute=()=>false;for(const [type,f] of listeners)if(type==='click')f({target:{closest:()=>b}})}};
}
let app=createApp(),r=app.run;
assert.equal(r('atlasCosmetics.length'),7);
assert.equal(r('franchiseAtlas.campaigns.length'),16);
assert.equal(r('franchiseAtlas.campaigns.every(m=>m.ids.length&&m.ids.every(id=>eligible(byId.get(id))))'),true);
console.log('Counts:',r('activeTitles.length'),r('comicTitles.length'),r('rewardDefs.length'));assert.ok(r('activeTitles.length')>=366);assert.ok(r('comicTitles.length')>22);
assert.equal(r('gameSnapshot().player.level'),1);
assert.ok(r('rewardDefs.length')>3246);
assert.equal(r('rewardDefs.every(x=>atlasArtFamilies.includes(atlasArtForReward(x)))'),true);
assert.equal(r("atlasArtForTitle(byId.get('eyes'))"),'wakanda');
assert.equal(r("atlasArtForTitle(byId.get('im1'))"),'gauntlet');
assert.equal(r("atlasArtForTitle(byId.get('ca1'))"),'valor');
assert.ok(r("rewardBadge(rewardById.get('unit:eyes:1'))").includes('relic-unit'));
assert.equal(r("atlasArtForTitle(byId.get('act1')) !== atlasArtForTitle(byId.get('act2'))"),true);
assert.equal(r("atlasArtForTitle(byId.get('im1')) !== atlasArtForTitle(byId.get('im2'))"),true);
assert.equal(r("new Set(rewardDefs.filter(x=>!x.unit).map(x=>atlasArtForReward(x))).size>=35"),true);
assert.equal(r("new Set(rewardDefs.filter(x=>!x.unit).map(x=>JSON.stringify(atlasCoverSpec(x)))).size"),r("rewardDefs.filter(x=>!x.unit).length"));
assert.equal(r("JSON.stringify(atlasCoverSpec(rewardById.get('unit:eyes:1'))) !== JSON.stringify(atlasCoverSpec(rewardById.get('unit:eyes:2')))"),true);
r("toggle('ca1');toggle('im1');toggle('thor1')");
assert.equal(r('gameSnapshot().player.level'),2);
assert.ok(app.select('#evolutionTrack').innerHTML.includes('spark'));
app.clickData('v8Cosmetic','spark');app.clickData('v8Equip','spark');
assert.equal(r("v8Cosmetic(v8Player()).id"),'spark');
app.select('#v8Alias').value='Agente Atlas';app.select('#v8NameForm').submit({preventDefault(){}});
assert.equal(r('v8Data().alias'),'Agente Atlas');
app.clickData('v8Inspect','title:ca1');assert.equal(app.select('#v8Inspect').open,true);
assert.ok(app.select('#v8InspectBody').innerHTML.includes('Conquistado'));
app.clickData('v8RewardEquip','title:ca1');assert.equal(r('equippedReward'),'title:ca1');
r("changeEpisodes('act1',1)");assert.equal(r("rewardSnapshot().has('unit:act1:1')"),true);
app=createApp();r=app.run;
assert.equal(r('v8Data().alias'),'Agente Atlas');assert.equal(r('v8Data().cosmetic'),'spark');assert.equal(r('equippedReward'),'title:ca1');assert.equal(r('watched.size'),3);assert.equal(r("countEp(byId.get('act1'))"),1);
assert.ok(r('lastRewardIds.length>0'));
r("toggle('thor1')");assert.equal(r('v8Cosmetic(v8Player()).id'),'initiate');
r("toggle('thor1')");assert.equal(r('v8Cosmetic(v8Player()).id'),'spark');
r("toggle('im2');toggle('im3')");assert.equal(r("rewardSnapshot().has('mission:atlas8-iron')"),true);
r("$('#v8MissionStatus').value='complete';renderV8Missions()");assert.ok(app.select('#missionsGrid').innerHTML.includes('Legado de armadura'));
console.log('PASS: expanded AV and HQ, 16 valid missions, expanded rewards, profile persistence, XP, equipment, episode reward, removal and restored unlock, filters.');


// Edition 13: formats partition the audiovisual catalog, with comics in the general list.
assert.equal(r("routeItems('all').filter(eligible).length"),r('activeTitles.length+comicTitles.length'));
assert.equal(r("routeItems('all').filter(eligible)[0].id"),'hq-marvel1');
assert.equal(r("routeItems('all').every((x,i,a)=>!i||x.year>=a[i-1].year)"),true);
assert.equal(r("atlas13Formats.reduce((n,f)=>n+routeItems(f.id).filter(eligible).length,0)"),r('activeTitles.length'));
assert.equal(r("new Set(atlas13Formats.flatMap(f=>routeItems(f.id).filter(eligible).map(x=>x.id))).size"),r('activeTitles.length'));
assert.equal(r("routeItems('connections').filter(eligible).length"),r('activeTitles.length'));
assert.equal(r("routeItems('mcu').findIndex(x=>x.id==='act1')<routeItems('mcu').findIndex(x=>x.id==='cm')"),true);
assert.ok(app.select('#atlasMediaGrid').innerHTML.includes('Guias de HQs'));
app.clickData('route','animation');assert.equal(r('route'),'animation');
assert.equal(r("routeItems(route).every(x=>atlas13FormatOf(x)==='animation')"),true);
app=createApp();r=app.run;assert.equal(r('route'),'animation');
r("localStorage.setItem(ARCHIVE_KEY,JSON.stringify(['123','456','456','invalid']));renderAtlas13Media()");
assert.equal(r('atlas13ArchiveRead()'),2);assert.ok(app.select('#atlasArchiveCount').textContent.startsWith('2 /'));
r("setRoute('films');query='Wolverine';renderList()");
assert.equal(r("routeItems('films').every(x=>atlas13FormatOf(x)==='films')"),true);
assert.ok(!app.select('#list').innerHTML.includes('item-hq-'));
console.log('PASS: general scope, release ordering, complete non-overlapping format groups, prior crossover route, MCU continuity, saved route, independent archive counter and scoped search.');

assert.equal(r('new Set(catalog.map(x=>x.id)).size'),r('catalog.length'));
assert.equal(r("byId.get('gotgshorts1').episodes"),10);
assert.equal(r("byId.get('meetspidey4').episodes"),10);
assert.equal(r("byId.get('hulktv1').episodes"),10);
assert.equal(r("atlasIssueNumber(byId.get('hq-secretempire'),1)"),0);
assert.equal(r("atlasIssueNumber(byId.get('hq-secretempire'),11)"),10);
assert.equal(r("routeItems('shorts').some(x=>x.id==='sporigins17')"),true);
assert.equal(r("routeItems('comics').some(x=>x.id==='hq-doomworld')"),true);
assert.equal(r("routeItems('mcu').some(x=>x.id==='gotgshorts1')"),false);
assert.equal(r("atlas11Links.gotga.some(x=>x.id==='gotgshorts1')"),true);
r("changeEpisodes('gotgshorts1',3)");
app=createApp();r=app.run;
assert.equal(r("countEp(byId.get('gotgshorts1'))"),3);
assert.equal(r("rewardSnapshot().has('unit:gotgshorts1:3')"),true);
console.log('Edition 14 audit and persistence tests passed.');

// Edition 15: separate workspaces and image-free primary UI.
assert.equal(r('workspace'),'home');
assert.equal(app.select('#workspaceHome').hidden,false);
assert.equal(app.select('#catalog').hidden,true);
app.clickData('workspace','catalog');
assert.equal(app.select('#workspaceHome').hidden,true);
assert.equal(app.select('#catalog').hidden,false);
app.clickData('workspace','collection');
assert.equal(app.select('#workspaceCollection').hidden,false);
assert.equal(app.select('#catalog').hidden,true);
app.clickData('route','mcu');
assert.equal(r('workspace'),'catalog');
assert.equal(app.select('#catalog').hidden,false);
assert.equal(r("countEp(byId.get('gotgshorts1'))"),3);
const style=fs.readFileSync(path.join(root,'edition15.css'),'utf8');
assert.ok(!/url\s*\(/i.test(style));
assert.ok(html.includes('edition15.css?v=15'));
assert.equal(new Set([...html.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1])).size,[...html.matchAll(/\bid="([^"]+)"/g)].length);
console.log('PASS: separate workspaces, route navigation, progress preserved, stylesheet with no image URLs.');
