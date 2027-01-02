'use strict';
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const localMode=typeof ATLAS_MODE==='undefined'||ATLAS_MODE==='local';
// One project namespace for the published site, preview and comics archive.
const atlasKeys=AtlasStorage.keys(location.pathname);
let localMigrationOK=!localMode;try{if(localMode)localMigrationOK=AtlasStorage.migrate(localStorage,atlasKeys)}catch{}
const LOCAL_KEY=atlasKeys.progress,ARCHIVE_KEY=atlasKeys.archive;
const KEY='marvel-atlas-progress-v1', EXTRA='marvel-atlas-progress-extra-v2',SETTINGS=localMode?LOCAL_KEY+':settings':'marvel-atlas-settings-v1';
const OUTBOX='marvel-atlas-sync-outbox-v4',MIGRATED='marvel-atlas-account-synced-v4';
const byId=new Map(catalog.map(x=>[x.id,x]));
const eligible=x=>x&&x.track!=='future'&&x.track!=='archive'&&x.id!=='ff94';
const allTitles=catalog.filter(eligible),activeTitles=allTitles.filter(x=>x.track!=='comics'),comicTitles=allTitles.filter(x=>x.track==='comics');
// Broad, mutually exclusive media sections; continuity routes remain independently available.
const atlas13Formats=[
 {id:'films',name:'Filmes',desc:'Cinema live-action, de todas as continuidades.',art:'film',color:'#ed8291',types:['Filme']},
 {id:'series',name:'Séries',desc:'Séries live-action, minisséries e temporadas.',art:'radio',color:'#71b8eb',types:['Série']},
 {id:'animation',name:'Animações',desc:'Desenhos, filmes animados e motion comics.',art:'glitch',color:'#a79cf3',types:['Animação','Filme animado','Motion comic']},
 {id:'shorts',name:'Curtas e especiais',desc:'One-Shots, curtas, especiais e outros capítulos.',art:'clock',color:'#61c5b8',types:['Curta','Especial']},
 {id:'bonus',name:'Extras e versões',desc:'Bastidores, documentários e versões alternativas.',art:'dossier',color:'#e7b675',types:[]}
];
const atlas13FormatMap=Object.fromEntries(atlas13Formats.map(f=>[f.id,f]));
const atlas13FormatOf=x=>x.track==='comics'?'comics':['extra','variants'].includes(x.track)||x.type==='Documentário'?'bonus':atlas13Formats.find(f=>f.types.includes(x.type))?.id||'bonus';
const atlas13Routes=['all','screen','connections','official','linked',...atlas13Formats.map(f=>f.id),...tracks.map(t=>t[0])];
const atlas13IsMedia=r=>r==='all'||r==='screen'||!!atlas13FormatMap[r];
const atlas13ByRelease=(a,b)=>a.year-b.year||a.order-b.order;
const themes=[
 ['crimson','Vermelho carmesim','Clássico','#ef405a','#170b15'],
 ['cosmic','Roxo cósmico','Multiverso','#ad7bff','#100c22'],
 ['arc','Azul editorial','Tecnológico','#46bdf8','#081c28'],
 ['gold','Dourado clássico','Era de Ouro','#edbc60','#201507']
];
const themeKeys=themes.map(t=>t[0]);
let watched=new Set(),started=new Set(),ep={},settings={};
function getStorage(key,fallback){try{return JSON.parse(localStorage.getItem(key)||JSON.stringify(fallback))??fallback}catch(e){return fallback}}
const localSaved=localMode?getStorage(LOCAL_KEY,{}):null;
const savedWatched=localMode?localSaved.watched:getStorage(KEY,[]),savedExtra=localMode?localSaved:getStorage(EXTRA,{});settings=getStorage(SETTINGS,{});
if(Array.isArray(savedWatched))watched=new Set(savedWatched.filter(id=>eligible(byId.get(id))));
if(Array.isArray(savedExtra.started))started=new Set(savedExtra.started.filter(id=>eligible(byId.get(id))&&!watched.has(id)));
if(savedExtra.episodes&&typeof savedExtra.episodes==='object')for(const [id,value] of Object.entries(savedExtra.episodes)){const x=byId.get(id);if(eligible(x)&&x.episodes&&Number.isFinite(value)){const n=Math.max(0,Math.min(x.episodes,Math.floor(value)));ep[id]=n;if(n===x.episodes)watched.add(id);else if(n>0&&!watched.has(id))started.add(id)}}
for(const id of watched)started.delete(id);
let route=settings.route==='linked'?'mcu':atlas13Routes.includes(settings.route)?settings.route:'all',status='all',sort='route',type='all',query='';
const requestedRoute=new URLSearchParams(location.search||'').get('route');if(atlas13Routes.includes(requestedRoute))route=requestedRoute;
let workspace=atlas13Routes.includes(requestedRoute)?'catalog':'home';
let viewMode=['list','grid'].includes(settings.view)?settings.view:'list',theme=themeKeys.includes(settings.theme)?settings.theme:'crimson';
let portalSelection=route,motionPaused=!!settings.motionPaused;
let activeCampaignId=franchiseAtlas.campaigns.some(x=>x.id===settings.campaign)?settings.campaign:'origins',openCampaignId=null;
let cloudLoaded=localMode,syncReady=localMode,syncRunning=false,syncState='loading',pending=new Map(),syncTimer=null;
const pendingLocal=new Map();
for(const r of localMode?[]:getStorage(OUTBOX,[])){if(r&&eligible(byId.get(r.id)))pending.set(r.id,r)}
let atlas11ComicFilter='all',atlas11AnimationFilter='all',atlas11PageIndex=0;const atlas11PageSize=90;
let detailId=null,toastTimer=null;let equippedReward=typeof settings.equippedReward==='string'?settings.equippedReward:null;const collapsed=new Set();
const routeName=r=>r==='all'?'Todo o acervo':r==='screen'?'Todo o audiovisual':r==='connections'?'Rota de conexões audiovisuais':atlas13FormatMap[r]?atlas13FormatMap[r].name:r==='official'?'MCU · Núcleo Studios e Defensores':r==='linked'||r==='mcu'?'MCU completo':trackMap[r]?.[1]||'Todos os universos';
const routeIcon=r=>r==='all'?'▦':r==='screen'||atlas13FormatMap[r]||r==='connections'?'▦':r==='official'?'◎':r==='linked'?'◆':trackMap[r]?.[3]||'';
const groupName=x=>groups[x.track]?.[x.group]||trackMap[x.track]?.[1]||'Produções';
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const norm=v=>String(v??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();
const typeClass=t=>t==='HQ'?'hq':t==='Filme'?'movie':t==='Série'?'series':t.includes('Anima')||t==='Filme animado'||t==='Motion comic'?'animation':'short';
const countEp=x=>watched.has(x.id)?x.episodes||0:ep[x.id]||0;
const isStarted=x=>!watched.has(x.id)&&started.has(x.id);
const showToast=msg=>{const t=$('#toast');t.textContent=msg;t.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.classList.remove('show'),2400)};
function persist(){try{if(localMode){const snapshot=JSON.stringify({watched:[...watched],started:[...started],episodes:ep});localStorage.setItem(LOCAL_KEY,snapshot);return localStorage.getItem(LOCAL_KEY)===snapshot}localStorage.setItem(KEY,JSON.stringify([...watched]));localStorage.setItem(EXTRA,JSON.stringify({started:[...started],episodes:ep}));localStorage.setItem(OUTBOX,JSON.stringify([...pending.values()]));return true}catch(e){return false}}
function record(id){const x=byId.get(id);return {id,status:watched.has(id)?2:started.has(id)?1:0,episodes:watched.has(id)?x.episodes||0:started.has(id)?ep[id]||0:0}}
function applyRecord(r){const x=byId.get(r.id);if(!eligible(x))return;watched.delete(r.id);started.delete(r.id);delete ep[r.id];if(r.status===2){watched.add(r.id);if(x.episodes)ep[r.id]=x.episodes}else if(r.status===1){started.add(r.id);if(x.episodes)ep[r.id]=Math.min(x.episodes,Number(r.episodes)||0)}}
function setSync(state,message){syncState=state;$('#syncStatus').dataset.state=state;$('#syncText').textContent=message;$('#backupSync').textContent=message;$('#syncStatus').title=localMode?(state==='error'?'Armazenamento indisponível. Exporte um backup.':'Progresso salvo neste navegador'):(state==='error'?'Toque para tentar sincronizar novamente':'Sincronização do seu progresso');}
async function cloud(method='GET',body){const options={method,credentials:'same-origin',cache:'no-store'};if(body){options.headers={'Content-Type':'application/json'};options.body=JSON.stringify(body);options.keepalive=options.body.length<60000}const res=await fetch('/api/progress',options);if(!res.ok)throw Error('Sincronização indisponível ('+res.status+')');return res.json()}
function loadLocalSnapshot(data){
 watched.clear();started.clear();ep={};
 for(const id of Array.isArray(data?.watched)?data.watched:[])if(eligible(byId.get(id)))watched.add(id);
 for(const id of Array.isArray(data?.started)?data.started:[])if(eligible(byId.get(id))&&!watched.has(id))started.add(id);
 if(data?.episodes&&typeof data.episodes==='object')for(const [id,n] of Object.entries(data.episodes)){const x=byId.get(id);if(eligible(x)&&x.episodes&&Number.isFinite(n)){ep[id]=Math.max(0,Math.min(x.episodes,Math.floor(n)));if(ep[id]===x.episodes){watched.add(id);started.delete(id)}else if(ep[id]>0&&!watched.has(id))started.add(id)}}
}
function saveLocal(){
 try{
  if(!localMigrationOK){localMigrationOK=AtlasStorage.migrate(localStorage,atlasKeys);if(!localMigrationOK)throw Error('Migração pendente')}
  const latest=AtlasStorage.read(localStorage,LOCAL_KEY);
  if(latest!==null){if(typeof latest!=='object'||!Array.isArray(latest.watched))throw Error('Save inválido');loadLocalSnapshot(latest)}
  // Apply only the changed items, not the entire possibly stale state of a tab.
  for(const change of pendingLocal.values())applyRecord(change);
  if(latest===null||pendingLocal.size){if(!persist())throw Error('Gravação não confirmada');pendingLocal.clear()}
  setSync('saved','Salvo neste navegador');return true;
 }catch{for(const change of pendingLocal.values())applyRecord(change);setSync('error','Não salvo · exporte backup');return false}
}
function queueChanges(ids){if(localMode){for(const id of ids)if(eligible(byId.get(id)))pendingLocal.set(id,record(id));saveLocal();return}for(const id of ids)if(eligible(byId.get(id)))pending.set(id,record(id));const local=persist();setSync('saving','Salvando na conta…');if(!local&&pending.size)$('#backupSync').textContent='Salvando na conta. Mantenha a página aberta até confirmar.';flushProgress()}
async function flushProgress(){
 if(localMode)return;
 if(syncRunning||!syncReady)return;
 if(!cloudLoaded){initSync();return}
 if(!pending.size){setSync('saved','Salvo na conta');return}
 syncRunning=true;clearTimeout(syncTimer);setSync('saving','Salvando na conta…');
 const batch=[...pending.values()];
 try{const result=await cloud('PUT',{records:batch});if(!result.saved)throw Error('Falha ao gravar');for(const r of batch)if(pending.get(r.id)===r)pending.delete(r.id);persist();syncRunning=false;if(pending.size)flushProgress();else setSync('saved','Salvo na conta')}
 catch(e){syncRunning=false;setSync('error','Não sincronizado · tentar de novo');syncTimer=setTimeout(flushProgress,6000)}
}
async function initSync(){
 if(localMode){syncReady=true;saveLocal();return}
 if(syncRunning)return;syncRunning=true;syncReady=false;setSync('loading','Buscando progresso…');
 try{
  let result=await cloud(),legacy=allTitles.filter(x=>watched.has(x.id)||started.has(x.id)).map(x=>record(x.id));
  if(!getStorage(MIGRATED,false)&&legacy.length){await cloud('PUT',{records:legacy,bootstrap:true});result=await cloud()}
  watched.clear();started.clear();ep={};for(const r of result.records||[])applyRecord(r);for(const r of pending.values())applyRecord(r);
  try{localStorage.setItem(MIGRATED,'true')}catch(e){}
  persist();cloudLoaded=true;syncReady=true;syncRunning=false;render();if(detailId&&$('#details').open)renderDetail(byId.get(detailId));if(pending.size)flushProgress();else setSync('saved','Salvo na conta');
 }catch(e){syncRunning=false;syncReady=true;setSync('error','Sem conexão · tentar de novo');syncTimer=setTimeout(initSync,6000)}
}
function allowChange(){if(!syncReady){showToast('Aguarde, carregando seu progresso da conta.');return false}return true}
function retrySync(){if(localMode){saveLocal();render();return}clearTimeout(syncTimer);if(syncRunning)return;if(pending.size&&syncReady&&cloudLoaded)flushProgress();else initSync()}
if(!localMode){window.addEventListener('online',retrySync);
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'&&!syncRunning)retrySync()});}
function refreshLocalFromStorage(){
 if(syncState==='error'||pendingLocal.size)return; // preserve unsaved changes for retry or export
 try{
  const data=AtlasStorage.read(localStorage,LOCAL_KEY);
  if(data===null){if(watched.size||started.size)setSync('error','Save removido · exporte backup');return}
  if(!Array.isArray(data.watched))throw Error('Save inválido');
  loadLocalSnapshot(data);render();if(detailId&&$('#details').open)renderDetail(byId.get(detailId));
 }catch{setSync('error','Não salvo · exporte backup')}
}
if(localMode){window.addEventListener('storage',e=>{
 if(e.key===LOCAL_KEY||e.key===null)refreshLocalFromStorage();
 else if(e.key===ARCHIVE_KEY)render();
 else if(e.key===SETTINGS+':profile-v8'){atlasV8State=null;render()}
});window.addEventListener('focus',refreshLocalFromStorage);
 document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')refreshLocalFromStorage()});
}
function saveSettings(){try{localStorage.setItem(SETTINGS,JSON.stringify({route,view:viewMode,theme,motionPaused,campaign:activeCampaignId,equippedReward}))}catch(e){}}
function refreshAfterChange(id,message,prior){queueChanges([id]);render();const x=byId.get(id);if(detailId===id&&$('#details').open)renderDetail(x);
 const now=gameSnapshot(),delta=prior?now.player.xp-prior.player.xp:0;
 const newly=prior?rewardEngine.gained(rewardDefs,prior.rewards,now.rewards):[];
 if(prior&&now.player.level>prior.player.level)announceV8Level(prior.player.level,now.player.level);
 if(newly.length){const panel=$('#xpPanel');panel.classList.remove('gained');void panel.offsetWidth;panel.classList.add('gained');$('#toast').classList.remove('show');announceRewards(newly,delta);return}
 clearRewardNotice();
 if(delta>0){const bonus=now.campaigns.find(m=>m.complete&&!prior.campaigns.find(p=>p.id===m.id)?.complete);const up=now.player.level>prior.player.level;
 const panel=$('#xpPanel');panel.classList.remove('gained');void panel.offsetWidth;panel.classList.add('gained');
 showToast((up?'NÍVEL '+now.player.level+'! ':bonus?'ARCO CONCLUÍDO! ':'')+'+'+delta+' XP · '+(message||'Progresso atualizado'));
 }else if(message)showToast(message);
}
function toggle(id){if(!allowChange())return;const x=byId.get(id);if(!eligible(x))return;const prior=gameSnapshot(),complete=!watched.has(id);if(complete){watched.add(id);started.delete(id);if(x.episodes)ep[id]=x.episodes}else{watched.delete(id);started.delete(id);delete ep[id]}refreshAfterChange(id,complete?(x.track==='comics'?'Marcado como lido.':'Marcado como assistido.'):'Movido para pendentes.',prior)}
function toggleStarted(id){if(!allowChange())return;const x=byId.get(id);if(!eligible(x)||watched.has(id))return;if(started.has(id)){if((ep[id]||0)>0&&!confirm('Remover também o progresso de episódios desta produção?'))return;started.delete(id);delete ep[id]}else started.add(id);refreshAfterChange(id,started.has(id)?'Produção em andamento.':'Movida para pendentes.')}
function changeEpisodes(id,value){if(!allowChange())return;const x=byId.get(id);if(!eligible(x)||!x.episodes)return;const prior=gameSnapshot(),n=Math.round(Math.min(x.episodes,Math.max(0,Number(value)||0)));ep[id]=n;if(n===x.episodes){watched.add(id);started.delete(id)}else{watched.delete(id);if(n>0)started.add(id);else started.delete(id)}refreshAfterChange(id,n===x.episodes?(x.track==='comics'?'Leitura concluída!':'Temporada concluída!'):n+' de '+x.episodes+(x.track==='comics'?' edições lidas.':' episódios assistidos.'),prior)}
function routeItems(r){
 if(r==='all')return catalog.filter(x=>x.track!=='future').slice().sort(atlas13ByRelease);
 if(r==='connections'){
  const seen=new Set(),ordered=[];const put=x=>{if(x&&!seen.has(x.id)){seen.add(x.id);ordered.push(x)}};
  routeItems('mcu').forEach(x=>{
   if(x.id==='sm3')[...routeItems('raimi'),...routeItems('webb'),...routeItems('sony').filter(t=>['venom1','venom2'].includes(t.id))].forEach(put);
   if(x.id==='dw')[...routeItems('fox'),...routeItems('blade'),...routeItems('ff'),...routeItems('other').filter(t=>['dd03','elektra'].includes(t.id))].forEach(put);
   put(x)
  });
  tracks.filter(t=>!['future','comics'].includes(t[0])).forEach(t=>routeItems(t[0]).forEach(put));return ordered;
 }
 if(r==='screen')return catalog.filter(x=>x.track!=='future'&&x.track!=='comics').slice().sort(atlas13ByRelease);
 if(atlas13FormatMap[r])return catalog.filter(x=>x.track!=='future'&&atlas13FormatOf(x)===r).slice().sort(atlas13ByRelease);
 if(r==='official')return catalog.filter(x=>x.track==='mcu');
 if(r==='mcu'||r==='linked'){
  // Full-season checklist, with episode crossover instructions in each season's detail.
  const additions={ca1:['act1','act2'],item47:['aos1'],ca2:['aos2'],av2:['aos3','whih1'],def:['whih2'],ca3:['aos4','slingshot','inh'],thor3:['aos5','cd1','run1'],av3:['cd2','run2'],av4:['aos6','aos7','run3'],fws:['petertodo'],sm2:['bugle'],wi3:['yfns']};
  return atlas11Ordered(routeItems('official').flatMap(x=>[x,...(additions[x.id]||[]).map(id=>byId.get(id)).filter(Boolean)]),atlas11MCUOrder)
 }
 const entries=catalog.filter(x=>x.track===r);
 if(r==='comics')entries.sort((a,b)=>a.group-b.group||a.year-b.year||a.order-b.order);
 if(['anim','extra','rising','variants','archive'].includes(r))entries.sort((a,b)=>a.group-b.group||a.year-b.year||a.order-b.order);
 return entries
}
function routeInfo(r){
 if(r==='comics')return ['BIBLIOTECA DE HQs',trackMap.comics[1],trackMap.comics[2],trackMap.comics[4]];
 if(r==='all')return ['CATÁLOGO GERAL','Todo o acervo','Filmes, séries, animações, curtas, extras e guias de HQs de todas as continuidades, por lançamento. As edições individuais ficam no acervo bibliográfico.','#ef405a'];
 if(r==='connections')return ['ROTA DE CROSSOVERS','Rota de conexões audiovisuais','Sequência opcional que intercala universos antes de determinados crossovers. Não é cronologia universal.','#b894ff'];
 if(r==='screen')return ['AUDIOVISUAL','Todo o audiovisual','Produções de todas as continuidades, ordenadas por lançamento.','#ed8291'];
 if(atlas13FormatMap[r]){const f=atlas13FormatMap[r];return ['FORMATO',f.name,f.desc+' Ordem de lançamento.',f.color]}
 if(r==='mcu'||r==='linked')return ['CRONOLOGIA AMPLIADA','MCU completo','Filmes, curtas, especiais, séries, animações multiversais e complementos narrativos, na ordem sugerida de maratona.','#fa4258'];
 if(r==='official')return ['RECORTE PRINCIPAL','MCU · Núcleo Studios e Defensores','Recorte sem as séries legadas de Marvel Television; inclui histórias multiversais da Marvel Studios.','#f0b56a'];
 const t=trackMap[r];return [r==='mcu'?'CRONOLOGIA MCU':r==='future'?'EM BREVE':r==='archive'?'REGISTROS HISTÓRICOS':'CONTINUIDADE',t[1],t[2],t[4]]
}
function resetFilters(){status='all';sort='route';query='';type='all';atlas11ComicFilter='all';atlas11AnimationFilter='all';atlas11PageIndex=0;$('#search').value='';$('#order').value='route';$('#type').value='all'}
// Separate workspaces keep the catalog one click away without a long dashboard scroll.
function renderWorkspace(){
 $('#workspaceHome').hidden=workspace!=='home';$('#catalog').hidden=workspace!=='catalog';$('#workspaceCollection').hidden=workspace!=='collection';
 $('#crumbText').textContent=workspace==='home'?'Visão geral':workspace==='collection'?'Minha coleção':routeName(route);
 $$('[data-workspace]').forEach(b=>{const on=b.dataset.workspace===workspace;b.classList.toggle('current',on);if(on)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current')});
}
function showWorkspace(key,scroll=true){
 if(!['home','catalog','collection'].includes(key))return;
 workspace=key;renderWorkspace();renderNav();closeMenu();
 if(scroll){const target=key==='home'?'#workspaceHome':key==='collection'?'#workspaceCollection':'#catalog';$(target).scrollIntoView({behavior:'smooth',block:'start'})}
}
function setRoute(r,filter='all'){if(!atlas13Routes.includes(r))return;if(r==='linked')r='mcu';route=r;portalSelection=r;workspace='catalog';setMobile('catalog');resetFilters();status=filter;collapsed.clear();saveSettings();render();closeMenu();if($('#worlds').open)$('#worlds').close();$('#catalog').scrollIntoView({behavior:'smooth',block:'start'})}
function closeMenu(){$('#sidebar').classList.remove('open');$('#shade').hidden=true;$('#menuBtn').setAttribute('aria-expanded','false')}
function openMenu(){$('#sidebar').classList.add('open');$('#shade').hidden=false;$('#menuBtn').setAttribute('aria-expanded','true')}
function navHTML(r,label,icon,color){const entries=routeItems(r).filter(eligible),d=entries.filter(x=>watched.has(x.id)).length;return '<button class="nav-item '+(workspace==='catalog'&&route===r?'active':'')+'" data-route="'+r+'" style="--c:'+color+'" '+(workspace==='catalog'&&route===r?'aria-current="page"':'')+'><span class="nav-icon" aria-hidden="true"></span><span class="nav-name">'+esc(label)+'</span><span class="nav-count">'+(entries.length?d+'/'+entries.length:'')+'</span></button>'}
function renderNav(){
 $('#primaryNav').innerHTML=navHTML('all','Todo o acervo','▦','#f44554')+atlas13Formats.map(f=>navHTML(f.id,f.name,'',f.color)).join('')+navHTML('comics','Guias de HQs','HQ','#eabf60');
 $('#universeNav').innerHTML=navHTML('mcu','MCU completo','◆','#f44554')+navHTML('official','MCU · Núcleo Studios e Defensores','◎','#ecaa68')+tracks.filter(t=>!['mcu','comics'].includes(t[0])).map(t=>navHTML(t[0],t[0]==='raimi'?'Homem-Aranha · Raimi':t[0]==='a90'?'Animações dos anos 90':t[0]==='anim'?'Outras animações':t[1].split(' · ')[0],t[3],t[4])).join('');
 $('#routeSelect').innerHTML=[['all','Todo o acervo'],['screen','Todo o audiovisual'],['connections','Rota de conexões audiovisuais'],...atlas13Formats.map(f=>[f.id,f.name]),['comics','Guias de HQs'],['mcu','MCU completo'],['official','MCU · Núcleo Studios e Defensores'],...tracks.filter(t=>!['mcu','comics'].includes(t[0])).map(t=>[t[0],t[1]])].map(([id,name])=>'<option value="'+id+'">'+esc(name)+'</option>').join('');$('#routeSelect').value=route

}
const spotlight=[
 ['comics','HQs','Guias de leitura','▤'],['fox','X-Men','Legado mutante','✕'],['raimi','Homem-Aranha','Trilogia Raimi','✸'],['mcu','MCU','Saga e séries associadas','◎'],['anim','Animações','Outras continuidades','✦'],['verse','Aranhaverso','Filmes animados','◈']
];
function worldCard(r,label,caption,symbol){const list=routeItems(r),entries=list.filter(eligible),n=entries.length,d=entries.filter(x=>watched.has(x.id)).length,p=n?Math.round(100*d/n):0,c=trackMap[r]?.[4]||'#ef405a';return '<button type="button" class="world-card '+(route===r?'selected':'')+'" data-route="'+r+'" style="--world:'+c+';--world-progress:'+p+'%"><div class="world-emblem art-world" aria-hidden="true">'+atlasArtFamilyMarkup(atlas13FormatMap[r]?.art||atlasArtTracks[r]||(r==='screen'?'film':'rift'))+'</div><div class="world-copy"><strong>'+esc(label)+'</strong><small>'+esc(caption)+'</small></div><div class="world-progress"><div></div></div><span class="world-count">'+(n?d+'/'+n+(r==='comics'?' lidos':' assistidos'):list.length+' registros')+'</span></button>'}
function renderWorlds(){
 $('#worldGrid').innerHTML=tracks.map(t=>worldCard(t[0],t[0]==='mcu'?'MCU completo':t[1],t[0]==='mcu'?'Saga e séries associadas':t[2],t[3])).join('')
}
const portalPositions=[[50,12],[82,30],[82,70],[50,88],[18,70],[18,30]];
function getPortalNext(r){const a=routeItems(r).filter(eligible);return a.find(isStarted)||a.find(x=>!watched.has(x.id))}
function selectPortal(r){portalSelection=r;renderPortal()}
function setMobile(key){$$('[data-mobile]').forEach(b=>{b.classList.toggle('current',b.dataset.mobile===key);if(b.dataset.mobile===key)b.setAttribute('aria-current','location');else b.removeAttribute('aria-current')})}
function renderPortal(){
 const r=portalSelection,info=routeInfo(r),a=routeItems(r).filter(eligible),n=a.length,d=a.filter(x=>watched.has(x.id)).length,next=getPortalNext(r);
 const col=r==='all'?'var(--accent)':info[3];
 $('#portalConsole').style.setProperty('--portal-color',col);$('#portalConsole').dataset.paused=String(motionPaused);
 $('#portalTitle').textContent=info[1];$('#portalTag').textContent=info[0];$('#portalDesc').textContent=info[2];
 $('#portalCount').textContent=n?d+' / '+n:'—';$('#portalBar').style.width=(n?100*d/n:0)+'%';
 $('#portalSymbol').textContent=r==='all'?'M':(spotlight.find(x=>x[0]===r)?.[3]||routeIcon(r));
 $('#portalNextLabel').textContent=next?(isStarted(next)?'CONTINUAR DE ONDE PAROU':next.track==='comics'?'PRÓXIMA LEITURA':'PRÓXIMA PRODUÇÃO'):(n?'ROTA CONCLUÍDA':'ROTA DE REFERÊNCIA');
 $('#portalNextTitle').textContent=next?.title||(n?'Tudo concluído!':'Consultar registros');
 $('#portalNextMeta').textContent=next?[next.type,next.episodes?countEp(next)+'/'+next.episodes+(next.track==='comics'?' edições':' episódios'):next.year].join(' · '):'';
 $('#heroNext').disabled=!next;
 $('#portalAll').setAttribute('aria-pressed',String(r==='all'));
 $('#portalTip').textContent=r==='all'?'Toque em um universo':'Rota selecionada';
 $('#portalMotion').textContent=motionPaused?'▶':'Ⅱ';$('#portalMotion').setAttribute('aria-pressed',String(motionPaused));$('#portalMotion').setAttribute('aria-label',motionPaused?'Retomar animação do portal':'Pausar animação do portal');$('#portalMotion').title=motionPaused?'Retomar animação':'Pausar animação';
 if(!$('#portalNodes').children.length)$('#portalNodes').innerHTML=spotlight.map(([id,name,caption,icon],i)=>{const [x,y]=portalPositions[i],label=id==='raimi'?'Aranha':id==='lego'?'LEGO':name;return '<button class="portal-node" data-portal-route="'+id+'" style="--x:'+x+'%;--y:'+y+'%;--node-color:'+trackMap[id][4]+'" aria-label="'+esc(name)+'" aria-pressed="false"><span class="node-icon art-node">'+atlasArtFamilyMarkup(atlasArtTracks[id]||'rift')+'</span><span class="node-label">'+esc(label)+'</span></button>'}).join('');
 $$('[data-portal-route]').forEach(b=>{const active=b.dataset.portalRoute===r;b.classList.toggle('selected',active);b.setAttribute('aria-pressed',String(active))});
}
function getNext(){const entries=routeItems(route).filter(eligible),playing=entries.find(isStarted);return playing||entries.find(x=>!watched.has(x.id))}
function rank(p){return p>=100?'COLEÇÃO COMPLETA':p>=75?'COLECIONADOR VETERANO':p>=50?'METADE CONCLUÍDA':p>=25?'COLECIONADOR':p>0?'EM MARATONA':'INICIANTE'}
function renderStats(){
 const n=allTitles.length,d=allTitles.filter(x=>watched.has(x.id)).length,w=allTitles.filter(isStarted).length,p=n?100*d/n:0;
 $('#doneStat').textContent=d;$('#todoStat').textContent=n-d-w;$('#watchingStat').textContent=w;$('#percent').textContent=(p>0&&p<1?p.toFixed(1).replace('.',','):Math.round(p))+'%';$('#ring').style.setProperty('--pct',p+'%');$('#herocount').textContent=d+' / '+n;$('#rankLabel').textContent=rank(p);
 const universeIds=tracks.map(t=>t[0]).filter(r=>!['future','archive','extra','variants','comics'].includes(r)),uniDone=universeIds.filter(r=>{const a=routeItems(r).filter(eligible);return a.length&&a.every(x=>watched.has(x.id))}).length;$('#uniStat').textContent=uniDone+'/'+universeIds.length;
 const next=getNext();$('#nextCard').hidden=!next;$('#nextTitle').textContent=next?.title||'Coleção concluída!';$('#nextMeta').textContent=next?[routeName(next.track),next.type,next.episodes?countEp(next)+'/'+next.episodes+(next.track==='comics'?' edições':' episódios'):next.era||next.year].join(' · '):'';$('#nextLabel').textContent=next&&isStarted(next)?'CONTINUE DE ONDE PAROU':'PRÓXIMO · '+routeName(route).toUpperCase();$('#backupSummary').textContent=activeTitles.filter(x=>watched.has(x.id)).length+' de '+activeTitles.length+' produções assistidas. Guias HQ: '+comicTitles.filter(x=>watched.has(x.id)).length+'/'+comicTitles.length+' concluídos.';
 renderAtlas13Media();
}
const ATLAS13_ARCHIVE_TOTAL=62213;
function atlas13ArchiveRead(){const saved=getStorage(ARCHIVE_KEY,[]);return Array.isArray(saved)?new Set(saved.map(String).filter(id=>/^\d{1,12}$/.test(id))).size:0}
function renderAtlas13Media(){
 const blocks=atlas13Formats.map(f=>({...f,items:routeItems(f.id).filter(eligible)}));
 const archiveRead=atlas13ArchiveRead(),fmt=n=>n.toLocaleString('pt-BR');
 const card=(f,tag='button',attrs='')=>{const n=f.items.length,d=f.items.filter(x=>watched.has(x.id)).length,p=n?100*d/n:0;return '<'+tag+' class="atlas-media-card '+(route===f.id?'selected':'')+'" '+attrs+' style="--media-accent:'+f.color+';--media-pct:'+p+'%"><span class="atlas-media-body"><span class="atlas-media-title">'+esc(f.name)+'</span><span class="atlas-media-desc">'+esc(f.desc)+'</span><span class="atlas-media-meter"><i></i></span><span class="atlas-media-count">'+fmt(d)+' / '+fmt(n)+'</span><span class="media-arrow" aria-hidden="true">›</span></span></'+tag+'>'};
 $('#atlasMediaGrid').innerHTML=blocks.map(f=>card(f,'button','type="button" data-route="'+f.id+'"')).join('')+card({id:'comics',name:'Guias de HQs',desc:'Origens, sagas, eventos e rotas de leitura.',art:'archive',color:'#eabf60',items:comicTitles},'button','type="button" data-route="comics"');
 $('#atlasArchiveCount').textContent=fmt(archiveRead)+' / '+fmt(ATLAS13_ARCHIVE_TOTAL)+' edições lidas';
 $('#atlasArchiveMeter').style.width=Math.min(100,100*archiveRead/ATLAS13_ARCHIVE_TOTAL)+'%';
 $('#atlasOverviewCount').textContent=fmt(activeTitles.length)+' produções · '+fmt(comicTitles.length)+' guias · '+fmt(ATLAS13_ARCHIVE_TOTAL)+' edições';
}
window.addEventListener('pageshow',()=>renderAtlas13Media());
window.addEventListener('storage',e=>{if(e.key===ARCHIVE_KEY||e.key===null)renderAtlas13Media()});

function chooseRouteNote(){
 if(route==='comics')return '<strong>Guias de leitura por continuidade.</strong> Use o filtro de universo e a ordem de lançamento para explorar os quadrinhos. Os arcos são recortes, não a lista integral das HQs. <a href="hq.html">Abra o acervo de edições</a> para a checklist bibliográfica por edição. Datas de publicação não são datas da história.';
 if(route==='mcu')return '<strong>Rota ampliada, sem pular Agente Carter.</strong> Após O Primeiro Vingador, assista às temporadas 1 e 2 e depois ao One-Shot, antes de Capitã Marvel. A posição do curta tem interpretações divergentes. Inclui séries legadas e complementos narrativos (WHIH, Peter’s To-Do List, The Daily Bugle); o cânone varia. As fichas indicam cortes entre episódios e filmes. Paródias, documentários e versões alternativas ficam em Extras e Versões, sem atrapalhar a cronologia. <button data-route="official">Ver apenas o núcleo Studios e Defensores</button>.';
 if(route==='official')return '<strong>Recorte sem TV legada.</strong> Não é a rota mais abrangente nem uma reprodução exata da coleção Disney+. Para assistir também Agente Carter, S.H.I.E.L.D. e outras séries associadas, escolha <button data-route="mcu">MCU completo</button>.';
 if(route==='connections')return '<strong>Rota sugerida de crossovers.</strong> A ordem integra MCU, trilogias do Homem-Aranha, mutantes e outros universos antes de encontros relevantes. Para uma visão geral sem priorizar o MCU, escolha <button data-route="all">Todo o acervo</button>.';
 if(atlas13IsMedia(route))return '<strong>Ordem editorial e de lançamento.</strong> Não existe uma cronologia ficcional única entre todas as realidades e mídias. Para seguir a história, escolha uma continuidade no menu de universos; para cada edição de quadrinho, consulte o <a href="hq.html">acervo de HQs</a>.';
 if(route==='fox')return '<strong>Linhas temporais alternativas.</strong> Primeira Classe → trilogia original → Dias de um Futuro Esquecido → linha alterada. Logan fecha a história; veja antes de Deadpool & Wolverine.';
 if(route==='sony')return '<strong>Não é a linha principal do MCU.</strong> Madame Teia e Spider-Noir têm realidades próprias. Veja Venom na sequência.';
 if(route==='a90')return '<strong>X-Men ’97 continua a série de 1992.</strong> A rota clássica agrupa séries relacionadas; os crossovers ocorrem entre episódios, e a ordem integral por cena não é definida. Abra a ficha para ver conexões.';
 if(route==='anim'||route==='lego'||route==='rising'||route==='verse'||route==='imprint')return '<strong>Realidades animadas diferentes.</strong> Selecione uma família de histórias no filtro. A ordem sugerida agrupa obras relacionadas e mantém a ordem interna quando conhecida; não implica continuidade entre todos os filmes.';
 if(route==='future')return '<strong>Projetos anunciados.</strong> Datas e títulos podem mudar; não entram no progresso.';
 if(route==='archive')return '<strong>Arquivo de referência.</strong> Pilotos ou projetos sem lançamento oficial não são necessários para completar sua maratona.';
 if(route==='variants')return '<strong>Edições complementares.</strong> São versões estendidas, remontagens oficiais ou variações já lançadas, não capítulos inéditos de uma linha principal.';
 if(route==='ff')return 'O filme de 1994 nunca teve lançamento oficial; fica como um registro histórico e não impede atingir 100% de progresso.';
 if(route==='tv')return 'As ligações com o MCU variam; a continuidade atual é discutida. Veja a ordem ampliada para sugestões de encaixe.';
 return ''
}
function renderItem(x){
 const done=watched.has(x.id),playing=isStarted(x),future=x.track==='future',ok=eligible(x),c=trackMap[x.track][4],n=x.episodes?countEp(x):0;
 const sub=[x.era||'',x.original&&x.original!==x.title?x.original:'',x.track!==route?routeName(x.track):''].filter(Boolean).join(' · ');
 const progress=x.episodes?'<div class="episode-inline"><div class="mini-progress" style="--ep:'+Math.round(100*n/x.episodes)+'%"><i></i></div><span>'+n+'/'+x.episodes+(x.track==='comics'?' ed.':' ep.')+'</span></div>':playing?'<span class="playing-label">Em andamento</span>':'';
 return '<article class="item '+(done?'done ':'')+(playing?'playing ':'')+(!ok?'unavailable ':'')+(future?'future ':'')+'" id="item-'+x.id+'" style="--item-accent:'+c+'"><button type="button" class="check" data-check="'+x.id+'" aria-label="'+esc(done?'Desmarcar '+x.title:'Marcar '+x.title+(x.track==='comics'?' como lido':' como assistido'))+'" aria-pressed="'+done+'" '+(!ok?'disabled':'')+'>'+(future?'◷':!ok?'—':'✓')+'</button><button class="item-body item-open" data-detail="'+x.id+'" aria-label="Abrir ficha de '+esc(x.title)+'"><span class="item-title">'+esc(x.title)+'</span><small>'+esc(sub||x.platform)+'</small>'+progress+'</button><div class="item-meta"><span class="pill '+typeClass(x.type)+'">'+esc(x.type)+'</span><span class="year">'+x.year+'</span></div><button type="button" class="detail-button" data-detail="'+x.id+'" aria-label="Ver detalhes de '+esc(x.title)+'">⋯</button></article>'
}
function renderList(){
 const searchTerm=norm(query);
 const animeFilterActive=atlas11AnimationFilter!=='all',comicFilterActive=atlas11ComicFilter!=='all'&&route==='comics';
 let base=searchTerm&&route==='all'?catalog:routeItems(route);
 if(comicFilterActive)base=base.filter(x=>x.track==='comics'&&atlas11ComicCategory(x)===atlas11ComicFilter).slice().sort(atlas13ByRelease);
 if(animeFilterActive){const ix=atlas11AnimationOrder[atlas11AnimationFilter]||[];base=ix.map(id=>byId.get(id)).filter(Boolean);}
 $('#atlas11ComicLabel').hidden=route!=='comics';
 $('#atlas11AnimationLabel').hidden=!['all','animation','anim','a90','lego','rising','verse','imprint'].includes(route);
 $('#atlas11Comics').innerHTML=atlas11ComicRoutes.map(([id,name])=>'<option value="'+id+'">'+esc(name)+'</option>').join('');
 $('#atlas11Comics').value=atlas11ComicFilter;
 $('#atlas11Animation').innerHTML=atlas11AnimationRoutes.map(([id,name])=>'<option value="'+id+'">'+esc(name)+'</option>').join('');
 $('#atlas11Animation').value=atlas11AnimationFilter;
 $('#sectionTitle').textContent=searchTerm?'Resultados da busca':routeInfo(route)[1];$('#routeNote').style.display=searchTerm?'none':'';
 const matching=base.filter(x=>{const searchable=norm([x.title,x.original,x.year,x.era,x.track,trackMap[x.track][1],x.type,x.note].join(' '));return (!searchTerm||searchable.includes(searchTerm)||searchable.replace(/\s/g,'').includes(searchTerm.replace(/\s/g,'')))&&(type==='all'||x.type===type)});
 const shown=matching.filter(x=>status==='all'||eligible(x)&&(status==='done'?watched.has(x.id):status==='watching'?isStarted(x):!watched.has(x.id)&&!isStarted(x)));
 if(sort==='release')shown.sort((a,b)=>a.year-b.year||a.order-b.order);if(sort==='alpha')shown.sort((a,b)=>a.title.localeCompare(b.title,'pt-BR'));
 const scope=matching.filter(eligible);const n=scope.length,d=scope.filter(x=>watched.has(x.id)).length;
 $('#viewCount').textContent=!n?base.length+' registros':d+' de '+n;$('#viewBar').style.width=(n?100*d/n:0)+'%';
 $('#resultCount').textContent=shown.length+' '+(shown.length===1?'resultado':'resultados')+(searchTerm?' · '+routeName(route):'');
 const maxPage=Math.max(0,Math.ceil(shown.length/atlas11PageSize)-1);
 atlas11PageIndex=Math.min(maxPage,Math.max(0,atlas11PageIndex));
 $('#atlas11Pagination').hidden=shown.length<=atlas11PageSize;
 $('#atlas11Page').textContent=(atlas11PageIndex+1)+' / '+(maxPage+1);
 $('#atlas11Prev').disabled=atlas11PageIndex===0;$('#atlas11Next').disabled=atlas11PageIndex===maxPage;
 const sections=[];
 shown.slice(atlas11PageIndex*atlas11PageSize,(atlas11PageIndex+1)*atlas11PageSize).forEach(x=>{const g=sort==='release'||sort==='route'&&(atlas13IsMedia(route)||comicFilterActive)&&!searchTerm&&!animeFilterActive?String(x.year):sort==='alpha'?'A–Z':searchTerm||atlas13IsMedia(route)||route==='connections'&&x.track!=='mcu'?routeName(x.track):groupName(x);let last=sections.at(-1);if(!last||last[0]!==g){last=[g,[]];sections.push(last)}last[1].push(x)});
 $('#list').classList.toggle('grid-mode',viewMode==='grid');
 $('#list').innerHTML=shown.length?sections.map(([g,items])=>{const key=route+'-'+sort+'-'+items[0].id,done=items.filter(x=>eligible(x)&&watched.has(x.id)).length,total=items.filter(eligible).length,closed=collapsed.has(key);return '<section class="chapter" data-chapter="'+key+'"><button class="chapter-head" data-collapse="'+key+'" aria-expanded="'+!closed+'"><span class="chapter-chevron">'+(closed?'＋':'−')+'</span><span>'+esc(g)+'</span><small>'+(total?done+'/'+total+(route==='comics'?' lidos':' concluídos'):'Fora do progresso')+'</small></button><div class="chapter-items" '+(closed?'hidden':'')+'>'+items.map(renderItem).join('')+'</div></section>'}).join(''):'<div class="empty"><strong>Nenhuma produção encontrada</strong>Altere a busca ou os filtros para ver mais títulos.</div>';
 $$('.segmented button').forEach(b=>{b.classList.toggle('active',b.dataset.status===status);b.setAttribute('aria-pressed',b.dataset.status===status)});
 $$('.view-switch button').forEach(b=>{b.classList.toggle('active',b.dataset.view===viewMode);b.setAttribute('aria-pressed',b.dataset.view===viewMode)});
 $('#collapseAll').hidden=!sections.length;$('#expandAll').hidden=!sections.length;
}
const achievementDefs=[
 ['✦','Primeiro passo','Assista à primeira produção.',1],
 ['◈','Explorador','Assista a 10 produções.',10],
 ['⚡','Herói em ascensão','Conclua 25 produções.',25],
 ['◎','Vingador','Chegue a 25% da maratona.',Math.ceil(activeTitles.length*.25)],
 ['✧','Guardião','Chegue a 50% da maratona.',Math.ceil(activeTitles.length*.5)],
 ['★','Lenda do Multiverso','Complete toda a maratona audiovisual.',activeTitles.length],
 ['▤','Primeira página','Conclua uma leitura de HQ.',1,'comics'],
 ['✧','Leitor do Multiverso','Conclua 10 leituras de HQ.',10,'comics'],
 ['◆','Primeiro arco','Conclua o primeiro arco de histórias.',1,'missions'],
 ['◎','Todas as sagas','Conclua todos os arcos de histórias.',franchiseAtlas.campaigns.length,'missions']
];
function renderAchievements(){
 const d=activeTitles.filter(x=>watched.has(x.id)).length,comicCount=comicTitles.filter(x=>watched.has(x.id)).length,missionCount=franchiseAtlas.campaigns.filter(m=>m.ids.every(id=>watched.has(id))).length;const metric=a=>a[4]==='comics'?comicCount:a[4]==='missions'?missionCount:d;const unlocked=achievementDefs.filter(a=>metric(a)>=a[3]).length;
 $('#unlockSummary').textContent=unlocked+'/'+achievementDefs.length+' desbloqueadas';
 $('#achievementSummary').textContent=unlocked+' de '+achievementDefs.length+' conquistas desbloqueadas';
 $('#missionSubtitle').textContent=d+' de '+activeTitles.length+' produções · '+comicCount+' HQs';
 const card=(a)=>{const [icon,name,desc,target]=a,v=metric(a),done=v>=target,progress=Math.min(v,target),p=100*progress/target;return '<article class="milestone '+(done?'unlocked':'')+'"><span class="medal">'+icon+'</span><div class="milestone-copy"><strong>'+esc(name)+'</strong><small>'+esc(desc)+'</small><div class="milestone-meter"><i style="width:'+p+'%"></i></div><span>'+ (done?'✓ Desbloqueada':progress+' / '+target)+'</span></div></article>'};
 $('#milestoneCards').innerHTML=(achievementDefs.filter(a=>metric(a)<a[3]).length?achievementDefs.filter(a=>metric(a)<a[3]).slice(0,2):achievementDefs.slice(-2)).map(card).join('');
 $('#achievementGrid').innerHTML=achievementDefs.map(card).join('');
}

// One catalog of collectable rewards, rebuilt from durable progress (including old saves).
const rewardUniverses=tracks.filter(t=>!['future','archive','extra','variants','comics'].includes(t[0])).map(t=>({id:t[0],name:routeName(t[0]),ids:routeItems(t[0]).filter(eligible).map(x=>x.id)}));
const rewardDefs=rewardEngine.create(allTitles,franchiseAtlas.campaigns,rewardUniverses);
const rewardById=new Map(rewardDefs.map(r=>[r.id,r]));
const rewardSnapshot=()=>rewardEngine.snapshot(rewardDefs,id=>watched.has(id),id=>ep[id]||0);
const rewardNum=n=>n.toLocaleString('pt-BR'),rewardPageSize=24;
let rewardType='all',rewardStatus='all',rewardQuery='',rewardSource='',rewardPageIndex=0,rewardNoticeTimer=null,lastRewardIds=readV8Recent();
const rewardLabel=r=>r.unit?r.title+' · '+r.subtitle:r.title;
const rewardColors=['#eb6b80','#a68cf3','#73d5ec','#e7b36c','#78d9b7','#a2b6ec'];
function rewardBadge(r,won=true,size=''){return atlasComicCover(r,won,size)}
function rewardMeter(found,total){return total?100*found/total:0}
function renderRewardPanel(){
 const won=rewardSnapshot(),total=rewardDefs.length,eq=won.has(equippedReward)?rewardById.get(equippedReward):null;
 $('#rewardQuickCount').textContent=rewardNum(won.size)+' desbloqueadas';
 $('#rewardTotal').textContent=rewardNum(won.size);$('#rewardTotalLabel').textContent='de '+rewardNum(total)+' recompensas';
 $('#rewardMeter').style.width=rewardMeter(won.size,total)+'%';
 const recent=[...new Set([...lastRewardIds,...(eq?[eq.id]:[]),...won])].filter(id=>won.has(id)).map(id=>rewardById.get(id)).filter(Boolean);
 const featured=recent.length?recent.slice(0,3):rewardDefs.filter(r=>['film','series','mission'].includes(r.kind)).slice(0,3);
 $('#rewardDisplay').innerHTML=featured.map(r=>'<button type="button" class="reward-showcase '+(won.has(r.id)?'earned':'locked')+'" '+('data-v8-inspect="'+esc(r.id)+'"')+' aria-label="'+esc(r.title+' — '+(won.has(r.id)?'Desbloqueado':'Bloqueado'))+'">'+rewardBadge(r,won.has(r.id),'showcase-medal')+'<strong>'+esc(r.title)+'</strong><small>'+esc(r.unit?r.subtitle:won.has(r.id)?r.tier:'Bloqueado')+'</small></button>').join('');
 $('#rewardEquippedLabel').textContent=eq?'Emblema equipado: '+rewardLabel(eq):'Escolha um emblema desbloqueado para o perfil.';
 const base=localMode?'A':'G';
 for(const el of [$('#profileBtn'),$('.profile-mark')]){el.innerHTML=eq?rewardBadge(eq,true,'avatar-medal'):base;el.title=eq?'Emblema equipado: '+rewardLabel(eq):'Minha jornada';el.classList.toggle('has-reward',!!eq)}
 if($('#rewards').open)renderRewardGallery();renderV8();
}
function detailRewards(x){
 if(!eligible(x))return '';
 const complete=rewardById.get('title:'+x.id),n=countEp(x),unit=x.track==='comics'?'edições':'episódios',earned=(watched.has(x.id)?1:0)+n,total=1+(x.episodes||0);
 const upcoming=x.episodes&&n<x.episodes?rewardById.get('unit:'+x.id+':'+(n+1)):complete;
 return '<div class="detail-reward-card">'+rewardBadge(upcoming,watched.has(x.id),'detail-medal')+'<div><strong>Recompensas da produção</strong><small>'+earned+' / '+total+' desbloqueadas'+(x.episodes?' · '+n+' '+unit:'')+'</small><span>'+(watched.has(x.id)?'Emblema completo conquistado':x.episodes?'Próxima recompensa: '+(x.track==='comics'?'edição ':'episódio ')+(x.track==='comics'?'#'+atlasIssueNumber(x,n+1):n+1):'Conclua para ganhar seu emblema')+'</span></div><button class="outline" data-reward-source="'+esc(x.id)+'">Ver</button></div>'
}
function clearRewardNotice(){clearTimeout(rewardNoticeTimer);$('#rewardNotice').hidden=true;$('#detailRewardNotice').hidden=true}
function announceRewards(newly,delta){
 const weight={episode:1,issue:1,special:2,film:3,comic:4,series:4,mission:5,universe:6};
 const ranked=[...newly].sort((a,b)=>weight[b.kind]-weight[a.kind]||(b.unit||0)-(a.unit||0));
 const r=ranked[0];lastRewardIds=[...new Set([...ranked.map(x=>x.id),...lastRewardIds])].slice(0,12);saveV8Recent(lastRewardIds);
 const message='<div class="reward-unlock-wrap">'+rewardBadge(r,true,'unlock-medal')+'<div><small>RECOMPENSA DESBLOQUEADA</small><strong>'+esc(rewardLabel(r))+'</strong><span>'+esc(r.tier)+(newly.length>1?' · +'+(newly.length-1)+' recompensa'+(newly.length>2?'s':''):'')+(delta>0?' · +'+delta+' XP':'')+'</span><button class="reward-notice-inspect" data-v8-inspect="'+esc(r.id)+'">Ver edição ›</button></div></div>';
 clearRewardNotice();$('#rewardNoticeContent').innerHTML=message;$('#detailRewardNotice').innerHTML=message;$('#detailRewardNotice').hidden=!$('#details').open;$('#rewardNotice').hidden=$('#details').open;
 renderRewardPanel();
 rewardNoticeTimer=setTimeout(clearRewardNotice,7500)
}
function openRewards(source=''){
 clearRewardNotice();closeMenu();
 for(const d of $$('dialog'))if(d.id!=='rewards'&&d.open)d.close();
 detailId=null;rewardSource=byId.has(source)?source:'';rewardQuery='';rewardType='all';rewardStatus=rewardSource?'all':rewardSnapshot().size?'won':'all';rewardPageIndex=0;
 $('#rewardSearch').value='';$('#rewardType').value=rewardType;$('#rewardStatus').value=rewardStatus;
 renderRewardGallery();if(!$('#rewards').open)$('#rewards').showModal()
}
function equipReward(id){
 if(!rewardById.has(id)||!rewardSnapshot().has(id))return;
 equippedReward=id;saveSettings();renderRewardPanel()
}
function renderRewardGallery(){
 const won=rewardSnapshot(),eq=won.has(equippedReward)?rewardById.get(equippedReward):null;
 $('#rewardDialogSummary').textContent=rewardNum(won.size)+' de '+rewardNum(rewardDefs.length)+' recompensas conquistadas';
 $('#rewardProfilePreview').innerHTML=eq?rewardBadge(eq,true,'profile-preview-medal')+'<div><small>EMBLEMA EQUIPADO</small><strong>'+esc(rewardLabel(eq))+'</strong><button class="text-button" data-unequip-reward>Remover</button></div>':'<span class="profile-preview-empty">◆</span><div><small>SEU PERFIL</small><strong>Sem emblema equipado</strong><span>Escolha uma edição conquistada.</span></div>';
 const buckets=[['episode','Episódios'],['film','Filmes'],['series','Séries'],['special','Extras'],['comic','HQs'],['issue','Edições'],['mission','Arcos'],['universe','Universos']];
 const counts=Object.fromEntries(buckets.map(([k])=>[k,[0,0]]));
 for(const r of rewardDefs){counts[r.kind][1]++;if(won.has(r.id))counts[r.kind][0]++}
 $('#rewardCategories').innerHTML=buckets.map(([k,label])=>'<article><strong>'+rewardNum(counts[k][0])+'</strong><span>'+esc(label)+'</span></article>').join('');
 $('#rewardSpecific').hidden=!rewardSource;$('#rewardSpecificTitle').textContent=rewardSource?byId.get(rewardSource)?.title||'':'';
 const term=norm(rewardQuery);
 const filtered=rewardDefs.filter(r=>(!rewardSource||r.source===rewardSource)&&(rewardType==='all'||r.kind===rewardType)&&(rewardStatus==='all'||won.has(r.id)===(rewardStatus==='won'))&&(!term||norm([r.title,r.subtitle,r.tier,routeName(r.track)].join(' ')).includes(term)));
 if(rewardStatus==='all'&&!rewardSource&&!term)filtered.sort((a,b)=>Number(won.has(b.id))-Number(won.has(a.id))||Number(Boolean(a.unit))-Number(Boolean(b.unit)));
 const pages=Math.max(1,Math.ceil(filtered.length/rewardPageSize));rewardPageIndex=Math.max(0,Math.min(rewardPageIndex,pages-1));const start=rewardPageIndex*rewardPageSize;
 $('#rewardResults').textContent=filtered.length?rewardNum(start+1)+'–'+rewardNum(Math.min(start+rewardPageSize,filtered.length))+' de '+rewardNum(filtered.length)+' recompensas':'Nenhuma recompensa neste filtro.';
 $('#rewardPage').textContent=(rewardPageIndex+1)+' / '+pages;$('#rewardPrev').disabled=rewardPageIndex===0;$('#rewardNext').disabled=rewardPageIndex===pages-1;
 $('#rewardGrid').innerHTML=filtered.length?filtered.slice(start,start+rewardPageSize).map(r=>{
  const have=won.has(r.id),selected=have&&r.id===equippedReward;
  return '<article class="reward-tile '+(have?'earned':'locked')+(selected?' equipped':'')+'"><div class="reward-tile-top"><span>'+esc(r.tier)+'</span><span class="reward-state">'+(have?'✓ Conquistado':'Bloqueado')+'</span></div><button type="button" class="relic-view" data-v8-inspect="'+esc(r.id)+'" aria-label="Inspecionar '+esc(rewardLabel(r))+'">'+rewardBadge(r,have,'gallery-medal')+'<span class="relic-view-hint">Ver edição ›</span></button><strong>'+esc(r.title)+'</strong><small>'+esc(r.subtitle)+'</small>'+(have?'<button type="button" class="reward-equip" data-equip-reward="'+esc(r.id)+'" '+(selected?'disabled':'')+'>'+(selected?'✓ Equipado':'Usar no perfil')+'</button>':'<span class="reward-locked-rule">'+esc(r.requirement)+'</span>')+'</article>'
 }).join(''):'<div class="reward-empty"><strong>Nenhum resultado</strong><p>Altere os filtros ou acompanhe sua maratona para desbloquear recompensas.</p><button class="outline" data-rewards-open>Ver coleção</button></div>';
}

function gameSnapshot(){
 const campaigns=franchiseAtlas.campaigns.map(m=>campaignEngine.campaign(m,id=>watched.has(id)));
 const xp=campaignEngine.score(allTitles,id=>watched.has(id),id=>ep[id])+75*campaigns.filter(m=>m.complete).length;
 return {campaigns,player:campaignEngine.player(xp),rewards:rewardSnapshot()};
}
function missionCard(m){return '<button class="mission-card '+(m.complete?'complete':'')+'" data-mission="'+m.id+'" style="--mission:'+m.color+'"><span class="mission-emblem mission-art">'+atlasArtMission(m)+'</span><span class="mission-card-copy"><strong>'+esc(m.name)+'</strong><small>'+esc(m.desc)+'</small><span class="mission-meter"><i style="width:'+100*m.count/m.total+'%"></i></span><span class="mission-meta"><span>'+m.count+'/'+m.total+' capítulos</span><b>'+(m.complete?'✓ Concluída':'+75 XP')+'</b></span></span></button>'}
function renderGame(){
 const {campaigns,player}=gameSnapshot(),active=campaigns.find(m=>m.id===activeCampaignId)||campaigns[0];
 $('#playerLevel').textContent=player.level;$('#playerRank').textContent=player.rank;$('#playerXP').textContent=player.xp.toLocaleString('pt-BR')+' XP';$('#xpUntil').textContent=player.next+' XP para o nível '+(player.level+1);$('#xpBreakdown').textContent=player.within+'/'+player.target+' XP';$('#xpFill').style.width=100*player.within/player.target+'%';
 $('#continueCampaign').textContent=getNext()?(getNext().track==='comics'?'Continuar leitura':'Continuar maratona'):'Ver meu checklist';
 $('#activeCampaign').innerHTML='<div class="active-campaign-head"><span class="campaign-token art-token" style="--mission:'+active.color+'">'+atlasArtMission(active)+'</span><div><small>ARCO EM ACOMPANHAMENTO</small><h3>'+esc(active.name)+'</h3><span>'+active.count+'/'+active.total+' capítulos · '+(active.complete?'Concluída':'+75 XP ao completar')+'</span></div><button class="campaign-open" data-mission="'+active.id+'">Ver capítulos</button></div><div class="mission-steps">'+active.ids.map((id,i)=>{const x=byId.get(id),done=watched.has(id),next=!done&&active.ids.find(t=>!watched.has(t))===id;return '<button data-detail="'+id+'" class="mission-step '+(done?'done':next?'next':'')+'" aria-label="'+esc((done?'Concluído: ':'Objetivo: ')+x.title)+'"><span class="step-circle">'+atlasArtFamilyMarkup(atlasArtForTitle(x))+'<span class="step-mark">'+(done?'✓':next?'▶':i+1)+'</span></span><span class="step-title">'+esc(x.title)+'</span></button>'}).join('')+'</div>';
 const pool=campaigns.filter(m=>m.id!==active.id&&!m.complete),choices=[pool.find(m=>m.route==='comics'),pool.find(m=>['a90','lego'].includes(m.route)),pool.find(m=>!['comics','a90','lego','mcu'].includes(m.route))].filter(Boolean);
 for(const m of pool)if(choices.length<3&&!choices.includes(m))choices.push(m);
 $('#missionCards').innerHTML=(choices.length?choices:campaigns.slice(0,3)).map(missionCard).join('');
 renderV8Missions(campaigns);$('#missionsSummary').textContent=campaigns.filter(m=>m.complete).length+' de '+campaigns.length+' arcos concluídos';
 if($('#missionDetail').open&&openCampaignId)renderMissionDetail(openCampaignId);
}
function openMissions(){closeMenu();$('#missions').showModal()}
function openMission(id){if(!franchiseAtlas.campaigns.some(m=>m.id===id))return;if($('#missions').open)$('#missions').close();openCampaignId=id;renderMissionDetail(id);if(!$('#missionDetail').open)$('#missionDetail').showModal()}
function renderMissionDetail(id){
 const m=gameSnapshot().campaigns.find(x=>x.id===id);if(!m)return;const next=m.ids.find(x=>!watched.has(x));
 $('#missionDetailBody').innerHTML='<div class="mission-detail-banner" style="--mission:'+m.color+'"><span class="campaign-token art-token">'+atlasArtMission(m)+'</span><div><h2>'+esc(m.name)+'</h2><p>'+esc(m.desc)+'</p><strong>'+m.count+'/'+m.total+' capítulos · '+(m.complete?'Concluída':'Recompensa: 75 XP')+'</strong></div></div><div class="objective-list">'+m.ids.map(id=>{const x=byId.get(id),done=watched.has(id);return '<button class="objective '+(done?'finished':'')+'" data-objective="'+id+'"><span class="objective-state">'+(done?'✓':id===next?'▶':'○')+'</span><span><strong>'+esc(x.title)+'</strong><small>'+esc(x.type)+' · '+x.year+(done?' · Concluído':'')+'</small></span><b>+'+campaignEngine.xpValue(x)+' XP</b></button>'}).join('')+'</div><div class="mission-detail-actions">'+(activeCampaignId!==m.id?'<button class="hero-button" data-activate-mission="'+m.id+'">Acompanhar arco</button>':'')+(next?'<button class="hero-button" data-objective="'+next+'">Continuar próximo capítulo</button>':'<span class="complete-message">✓ Todos os capítulos cumpridos</span>')+'</div>';
}

function render(){const info=routeInfo(route);$('#trackTag').textContent=info[0];$('#sectionTitle').textContent=info[1];$('#sectionDescription').textContent=info[2];$('#catalog').style.setProperty('--theme',info[3]);$('#crumbText').textContent=info[1];$('#routeNote').innerHTML=chooseRouteNote();renderNav();renderStats();renderWorlds();renderList();renderPortal();renderAchievements();renderGame();renderRewardPanel();renderWorkspace()}
function revealNext(){const next=getNext();if(!next)return;workspace='catalog';if(!routeItems(route).some(x=>x.id===next.id))route=next.track;resetFilters();atlas11PageIndex=Math.max(0,Math.floor(routeItems(route).findIndex(x=>x.id===next.id)/atlas11PageSize));collapsed.clear();saveSettings();render();const el=$('#item-'+next.id);if(el){el.scrollIntoView({behavior:'smooth',block:'center'});el.classList.add('highlight');setTimeout(()=>el.classList.remove('highlight'),1800)}}
function atlas11Context(x){
 const links=(atlas11Links[x.id]||[]).filter(l=>byId.has(l.id));
 if(!links.length&&!x.source)return '';
 const total=links.filter(l=>watched.has(l.id)).length;
 return '<section class="atlas11-context"><h3>Conexões de história</h3><p>Leituras de inspiração são opcionais e pertencem a outras continuidades. Prelúdios complementam, mas não são exigidos pelo filme. '+(links.length?total+' de '+links.length+' concluídas.':'')+'</p>'+links.map(l=>{const y=byId.get(l.id);return '<button class="atlas11-link" data-detail="'+esc(y.id)+'"><span class="atlas11-link-state">'+(watched.has(y.id)?'✓':'○')+'</span><span><strong>'+esc(y.title)+'</strong><small>'+esc(l.kind)+' · '+esc(y.type)+'</small></span><span aria-hidden="true">›</span></button>'}).join('')+(x.source?'<a href="'+esc(x.source)+'" target="_blank" rel="noopener">Referência bibliográfica</a>':'')+'</section>'
}
function renderDetail(x){
 if(!x)return;detailId=x.id;$('#detailTag').textContent=routeName(x.track);const ok=eligible(x),done=watched.has(x.id),playing=isStarted(x),n=countEp(x),c=trackMap[x.track][4],comic=x.track==='comics',unit=comic?'edições':'episódios';
 let episodeCard=x.episodes&&ok?'<div class="episode-panel"><div class="episode-top"><div><strong>Seu progresso de '+unit+'</strong><small>'+n+' de '+x.episodes+(comic?' lidas':' assistidos')+'</small></div><strong>'+Math.round(100*n/x.episodes)+'%</strong></div><div class="episode-meter"><i style="width:'+Math.round(100*n/x.episodes)+'%"></i></div><div class="episode-controls"><button class="outline episode-minus" data-episode="'+x.id+'" data-step="-1" '+(n<=0?'disabled':'')+' aria-label="Retirar uma unidade">−1</button><label><span>'+(comic?'Edições lidas':'Episódios vistos')+'</span><input type="number" min="0" max="'+x.episodes+'" value="'+n+'" data-episode-input="'+x.id+'" aria-label="Quantidade concluída"></label><button class="hero-button compact" data-episode="'+x.id+'" data-step="1" '+(n>=x.episodes?'disabled':'')+'>+1 '+(comic?'edição':'episódio')+'</button></div></div>':'';
 $('#detailBody').innerHTML='<div class="detail-banner" style="--item-accent:'+c+'"><span class="pill '+typeClass(x.type)+'">'+esc(x.type)+'</span></div><h2>'+esc(x.title)+'</h2><div class="detail-meta"><span>'+esc(x.original||x.title)+'</span><span>·</span><span>'+x.year+'</span>'+(done?'<span class="pill watched-pill">✓ '+(comic?'Lido':'Assistido')+'</span>':playing?'<span class="pill playing-pill">▶ Em andamento</span>':'')+'</div>'+episodeCard+(comic&&Number.isInteger(x.issueStart)&&n<x.episodes?'<p class="atlas11-next-issue">Próxima edição: #'+atlasIssueNumber(x,n+1)+'</p>':'')+atlas11Context(x)+detailRewards(x)+'<div class="detail-fields">'+(x.era?'<div><strong>Época da história / posição</strong>'+esc(x.era)+'</div>':'')+(x.note?'<div><strong>Nota de maratona</strong>'+esc(x.note)+'</div>':'')+'<div><strong>Onde procurar</strong>'+esc(x.platform)+'<br><small>Disponibilidade no Brasil não verificada em tempo real.</small></div></div><div class="detail-actions">'+(ok?'<button class="hero-button" data-check="'+x.id+'">'+(done?(comic?'Desmarcar lido':'Desmarcar assistido'):(comic?'✓ Marcar como lido':'✓ Marcar como assistido'))+'</button>'+(!done?'<button class="outline" data-start="'+x.id+'">'+(playing?'Mover para pendentes':(comic?'Começar a ler':'▶ Começar a assistir'))+'</button>':''):'<span class="pill">'+(x.track==='future'?'Estreia futura':'Registro histórico')+'</span>')+(x.watchLink?'<a class="outline" href="'+esc(x.watchLink)+'" target="_blank" rel="noopener">Abrir fonte oficial</a>':'')+(x.auditSource&&x.auditSource!==x.watchLink?'<a class="outline" href="'+esc(x.auditSource)+'" target="_blank" rel="noopener">Referência do registro</a>':'')+(!comic?'<a class="outline" href="https://www.justwatch.com/br/busca?q='+encodeURIComponent((x.original||x.title).replace(/ · T\d+$/,''))+'" target="_blank" rel="noopener">Onde assistir</a>':'')+'</div>'
}
function detail(id){const x=byId.get(id);if(!x)return;clearRewardNotice();renderDetail(x);if(!$('#details').open)$('#details').showModal()}
function applyTheme(t){if(!themeKeys.includes(t))return;theme=t;document.documentElement.dataset.theme=t;saveSettings();renderThemes()}
function renderThemes(){$('#themeGrid').innerHTML=themes.map(([key,name,caption,color,bg])=>'<button class="theme-option '+(theme===key?'selected':'')+'" data-theme-choice="'+key+'" aria-pressed="'+(theme===key)+'" style="--swatch:'+color+';--swatch-bg:'+bg+'"><span class="theme-swatch"><i></i></span><strong>'+esc(name)+'</strong><small>'+esc(caption)+'</small><span class="theme-check">'+(theme===key?'✓':'')+'</span></button>').join('')}
document.addEventListener('click',e=>{
 const btn=e.target.closest('button');if(!btn)return;
 if(btn.hasAttribute('data-rewards-open')){openRewards();return}
 if(btn.dataset.rewardSource){openRewards(btn.dataset.rewardSource);return}
 if(btn.dataset.equipReward){equipReward(btn.dataset.equipReward);return}
 if(btn.hasAttribute('data-unequip-reward')){equippedReward=null;saveSettings();renderRewardPanel();return}
 if(btn.dataset.mission){openMission(btn.dataset.mission);return}
 if(btn.dataset.activateMission){activeCampaignId=btn.dataset.activateMission;saveSettings();renderGame();$('#missionDetail').close();showToast('Arco selecionado!');return}
 if(btn.dataset.objective){$('#missionDetail').close();detail(btn.dataset.objective);return}
 if(btn.dataset.portalRoute){selectPortal(btn.dataset.portalRoute);return}
 if(btn.dataset.workspace){showWorkspace(btn.dataset.workspace);return}
 if(btn.dataset.mobile){const key=btn.dataset.mobile;if(key==='home'){showWorkspace('home')}else if(key==='worlds'){openWorlds()}else if(key==='catalog'){showWorkspace('catalog')}else if(key==='missions'){openMissions()}else if(key==='comics'){setRoute('comics');setMobile('comics')}else if(key==='progress'){$('#backupBtn').click()}return}
 if(btn.dataset.route)setRoute(btn.dataset.route);
 if(btn.dataset.status){status=btn.dataset.status;atlas11PageIndex=0;collapsed.clear();renderList()}
 if(btn.dataset.quickStatus)setRoute('all',btn.dataset.quickStatus);
 if(btn.dataset.check)toggle(btn.dataset.check);
 if(btn.dataset.start)toggleStarted(btn.dataset.start);
 if(btn.dataset.detail)detail(btn.dataset.detail);
 if(btn.dataset.episode){const x=byId.get(btn.dataset.episode);changeEpisodes(x.id,countEp(x)+Number(btn.dataset.step))}
 if(btn.dataset.view){viewMode=btn.dataset.view;saveSettings();renderList()}
 if(btn.dataset.themeChoice)applyTheme(btn.dataset.themeChoice);
 if(btn.dataset.collapse){const k=btn.dataset.collapse;if(collapsed.has(k))collapsed.delete(k);else collapsed.add(k);const section=btn.closest('.chapter'),closed=collapsed.has(k);btn.setAttribute('aria-expanded',!closed);btn.querySelector('.chapter-chevron').textContent=closed?'＋':'−';section.querySelector('.chapter-items').hidden=closed}
 if(btn.hasAttribute('data-close')){btn.closest('dialog').close();detailId=null}
});
document.addEventListener('change',e=>{if(e.target.dataset.episodeInput)changeEpisodes(e.target.dataset.episodeInput,e.target.value)});
$('#search').addEventListener('input',e=>{query=e.target.value;atlas11PageIndex=0;collapsed.clear();renderList()});$('#order').addEventListener('change',e=>{sort=e.target.value;atlas11PageIndex=0;collapsed.clear();renderList()});$('#type').addEventListener('change',e=>{type=e.target.value;atlas11PageIndex=0;collapsed.clear();renderList()});
$('#atlas11Comics').addEventListener('change',e=>{atlas11ComicFilter=e.target.value;atlas11PageIndex=0;collapsed.clear();renderList()});
$('#atlas11Animation').addEventListener('change',e=>{atlas11AnimationFilter=e.target.value;atlas11PageIndex=0;collapsed.clear();renderList()});
$('#atlas11Prev').onclick=()=>{atlas11PageIndex--;renderList();$('#catalog').scrollIntoView({block:'start'})};
$('#atlas11Next').onclick=()=>{atlas11PageIndex++;renderList();$('#catalog').scrollIntoView({block:'start'})};
$('#routeSelect').addEventListener('change',e=>setRoute(e.target.value));$('#nextBtn').onclick=revealNext;$('#nextDetail').onclick=()=>{const x=getNext();if(x)detail(x.id)};
$('#heroNext').onclick=()=>{const x=getPortalNext(portalSelection);if(x)detail(x.id)};
$('#portalEnter').onclick=$('#portalOpen').onclick=()=>setRoute(portalSelection);
$('#portalAll').onclick=()=>selectPortal('all');
$('#portalMotion').onclick=()=>{motionPaused=!motionPaused;saveSettings();renderPortal()};
$('#menuBtn').onclick=()=>$('#sidebar').classList.contains('open')?closeMenu():openMenu();$('#shade').onclick=closeMenu;
$('#brand').onclick=e=>{e.preventDefault();showWorkspace('home')};
$('#aboutBtn').onclick=$('#sourcesBtn').onclick=()=>{closeMenu();$('#about').showModal()};
$('#backupBtn').onclick=()=>{closeMenu();$('#backupMsg').textContent='';$('#backup').showModal()};
function openWorlds(){closeMenu();$('#worlds').showModal()}
$('#sideWorlds').onclick=$('#exploreHero').onclick=openWorlds;
$('#appearanceBtn').onclick=()=>{renderThemes();$('#appearance').showModal()};
$('#collapseAll').onclick=()=>{$$('.chapter').forEach(c=>collapsed.add(c.dataset.chapter));renderList()};
$('#expandAll').onclick=()=>{collapsed.clear();renderList()};
$('#exportBtn').onclick=()=>{const b=new Blob([JSON.stringify({app:'Marvel Atlas',version:3,archive:getStorage(ARCHIVE_KEY,[]),exportedAt:new Date().toISOString(),watched:[...watched],started:[...started],episodes:ep},null,2)],{type:'application/json'}),url=URL.createObjectURL(b),a=document.createElement('a');a.href=url;a.download='marvel-atlas-progresso.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);$('#backupMsg').textContent='Backup gerado.'};
$('#importBtn').onclick=()=>$('#importFile').click();
$('#importFile').onchange=async e=>{if(!allowChange()){e.target.value='';return}const file=e.target.files?.[0];if(!file)return;try{const data=JSON.parse(await file.text());if(data.app!=='Marvel Atlas'||!Array.isArray(data.watched)||!data.watched.every(x=>typeof x==='string'))throw Error();if(!confirm('Mesclar o progresso deste arquivo com o atual?'))return;const accepted=data.watched.filter(id=>eligible(byId.get(id)));accepted.forEach(id=>{watched.add(id);started.delete(id)});if(Array.isArray(data.started))data.started.filter(id=>eligible(byId.get(id))&&!watched.has(id)).forEach(id=>started.add(id));if(data.episodes&&typeof data.episodes==='object')Object.entries(data.episodes).forEach(([id,value])=>{const x=byId.get(id);if(eligible(x)&&x.episodes&&Number.isFinite(value)){ep[id]=Math.min(x.episodes,Math.max(ep[id]||0,Math.floor(value)));if(ep[id]>=x.episodes){watched.add(id);started.delete(id)}else if(ep[id]>0&&!watched.has(id))started.add(id)}});if(Array.isArray(data.archive)){const old=getStorage(ARCHIVE_KEY,[]);const archive=[...new Set([...(Array.isArray(old)?old:[]),...data.archive].map(String).filter(id=>/^\d{1,12}$/.test(id)))];try{localStorage.setItem(ARCHIVE_KEY,JSON.stringify(archive))}catch(e){showToast('Não foi possível salvar as edições do acervo.')}}queueChanges(allTitles.filter(x=>watched.has(x.id)||started.has(x.id)).map(x=>x.id));render();$('#backupMsg').textContent=localMode?(syncState==='saved'?'Backup importado e salvo neste navegador.':'Backup importado, mas o navegador não deixou salvar. Exporte antes de sair.'):'Backup importado. Aguarde a confirmação da sincronização.'}catch(e){$('#backupMsg').textContent='Não foi possível importar. Escolha um backup JSON válido do Marvel Atlas.'}finally{e.target.value=''}};
$('#resetBtn').onclick=()=>{if(!allowChange()||!confirm(localMode?'Tem certeza? Isso apaga as marcações de filmes, séries e guias neste navegador. O acervo de edições será preservado.':'Tem certeza? Isso apaga todas as marcações da sua conta.'))return;watched.clear();started.clear();ep={};lastRewardIds=[];saveV8Recent([]);queueChanges(allTitles.map(x=>x.id));render();$('#backupMsg').textContent=localMode?(syncState==='saved'?'Progresso zerado neste navegador.':'Falha ao salvar o progresso zerado.'):'Progresso zerado. Aguarde a confirmação da sincronização.'};
$$('dialog').forEach(d=>d.addEventListener('click',e=>{if(e.target===d){d.close();detailId=null}}));document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu()});
$('#syncStatus').onclick=$('#retrySync').onclick=retrySync;
$('#rewardSearch').addEventListener('input',e=>{rewardQuery=e.target.value;rewardPageIndex=0;renderRewardGallery()});
$('#rewardType').addEventListener('change',e=>{rewardType=e.target.value;rewardPageIndex=0;renderRewardGallery()});
$('#rewardStatus').addEventListener('change',e=>{rewardStatus=e.target.value;rewardPageIndex=0;renderRewardGallery()});
$('#rewardPrev').onclick=()=>{rewardPageIndex=Math.max(0,rewardPageIndex-1);renderRewardGallery();$('#rewardResults').scrollIntoView({block:'nearest'})};
$('#rewardNext').onclick=()=>{rewardPageIndex++;renderRewardGallery();$('#rewardResults').scrollIntoView({block:'nearest'})};
$('#rewardClearSource').onclick=()=>{rewardSource='';rewardPageIndex=0;renderRewardGallery()};
$('#rewardDismiss').onclick=clearRewardNotice;
$('#achievementsBtn').onclick=$('#allAchievements').onclick=()=>{$('#achievements').showModal()};
$('#continueCampaign').onclick=()=>{const x=getNext();if(x)detail(x.id);else showWorkspace('catalog')};
$('#missionBoardBtn').onclick=$('#allMissions').onclick=openMissions;
$('#gameHelp').onclick=()=>$('#gameGuide').showModal();
$('#quickSearch').onclick=()=>{setRoute('all');$('#search').focus()};
document.addEventListener('keydown',e=>{if(e.key==='/'&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&!['INPUT','TEXTAREA','SELECT'].includes(e.target?.tagName)&&!$$('dialog').some(d=>d.open)){e.preventDefault();$('#quickSearch').click()}});

if(localMode){
 $('#profileBtn').textContent='A';$('.profile-mark').textContent='A';
 $('#backupDescription').textContent='O site e a prévia compartilham seu progresso neste navegador. Atualizações e abas normais mantêm as marcações; outro navegador ou aparelho tem um save independente. Limpar os dados do site ou fechar o modo anônimo pode remover seu save. Exporte e importe o backup para transferir seu progresso.';
 $('#retrySync').textContent='Verificar salvamento';
 $('#syncText').textContent='Carregando progresso local…';
 $('#gameProgressNote').textContent='O progresso salvo neste navegador determina as conquistas, os emblemas e o XP.';
}
document.documentElement.dataset.theme=theme;initAtlasV8();renderThemes();render();initSync()


