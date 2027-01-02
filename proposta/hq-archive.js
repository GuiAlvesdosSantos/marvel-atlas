'use strict';
const $=id=>document.getElementById(id);
const atlasKeys=AtlasStorage.keys(location.pathname);
let migrationOK=false;try{migrationOK=AtlasStorage.migrate(localStorage,atlasKeys)}catch{}
const archiveKey=atlasKeys.archive,mainKey=atlasKeys.progress;
const PAGE=60;
const num=n=>Number(n).toLocaleString('pt-BR');
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const norm=s=>String(s??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
function read(key,value){try{return JSON.parse(localStorage.getItem(key)||JSON.stringify(value))}catch{return value}}
function validId(x){return typeof x==='string'&&/^\d{1,12}$/.test(x)}
let saved=new Set((Array.isArray(read(archiveKey,[]))?read(archiveKey,[]):[]).map(String).filter(validId));
let index=null,seriesMap=new Map(),parts=new Map(),seriesId=0,page=0,epoch=0,view=[],base=[],pending=false,currentQuery='';
const dirtyArchive=new Map();
function setSaveState(ok){$('saveState').textContent=ok?'Salvo neste navegador':'Não salvo — exporte um backup';$('saveState').dataset.error=String(!ok)}
function save(){try{
 if(!migrationOK){migrationOK=AtlasStorage.migrate(localStorage,atlasKeys);if(!migrationOK)throw Error('Migração pendente')}
 const latest=AtlasStorage.read(localStorage,archiveKey);
 if(latest!==null){if(!Array.isArray(latest))throw Error('Save inválido');saved=new Set(AtlasStorage.archiveIds(latest))}
 for(const [id,read] of dirtyArchive){if(read)saved.add(id);else saved.delete(id)}
 if(latest===null||dirtyArchive.size){AtlasStorage.verifiedWrite(localStorage,archiveKey,[...saved]);dirtyArchive.clear()}
 setSaveState(true);return true
}catch{for(const [id,read] of dirtyArchive){if(read)saved.add(id);else saved.delete(id)}setSaveState(false);return false}}
function refreshArchive(){if(dirtyArchive.size)return;try{const list=AtlasStorage.read(localStorage,archiveKey);if(list===null){if(saved.size)setSaveState(false);return}if(!Array.isArray(list))throw Error();saved=new Set(AtlasStorage.archiveIds(list));if(index){applyStatus();renderPage()}setSaveState(true)}catch{setSaveState(false)}}
const milestones=[1,10,50,100,500,1000,5000,10000];
function renderStats(){const done=saved.size;$('done').textContent=num(done);$('globalPercent').textContent=index?(100*done/index.count).toFixed(done&&done/index.count<.01?2:1).replace('.',',')+'%':'0%';$('globalMeter').style.width=(index?Math.min(100,100*done/index.count):0)+'%';$('milestones').innerHTML=milestones.map(n=>'<div class="milestone '+(done>=n?'won':'')+'"><strong>'+num(n)+'</strong><small>'+(done>=n?'✓ Conquistado':'edições lidas')+'</small></div>').join('')}
function fmtDate(n){if(!n)return 'Sem data precisa';let s=String(n).padStart(8,'0'),y=s.slice(0,4),m=s.slice(4,6),d=s.slice(6,8);return d!=='00'&&m!=='00'?d+'/'+m+'/'+y:m!=='00'?m+'/'+y:y}
async function loadPart(file){if(!parts.has(file))parts.set(file,fetch('../hq-data/'+file).then(r=>{if(!r.ok)throw Error('Falha ao obter '+file);return r.json()}).catch(e=>{parts.delete(file);throw e}));return parts.get(file)}
function selectDecades(){const sel=$('year');let html='<option value="all">Todo o acervo</option>';let prev='';for(const y of Object.keys(index.years).filter(y=>y!=='unknown')){const d=Math.floor(+y/10)*10;if(d!==prev){if(prev!=='')html+='</optgroup>';html+='<optgroup label="Década de '+d+'"><option value="decade:'+d+'">Década de '+d+'</option>';prev=d}html+='<option value="'+y+'">'+y+' · '+num(index.years[y].count)+'</option>'}if(prev!=='')html+='</optgroup>';html+='<option value="unknown">Sem data precisa</option>';sel.innerHTML=html;sel.value='1939'}
function renderSeries(){const q=norm($('search').value);const box=$('seriesBox');if(!q&&!seriesId){box.hidden=true;return}box.hidden=false;const items=seriesId?[seriesMap.get(seriesId)].filter(Boolean):index.series.filter(x=>norm(x[1]+' '+x[2]).includes(q)).slice(0,15);$('seriesList').innerHTML=items.length?items.map(x=>'<button class="series-choice '+(seriesId===x[0]?'selected':'')+'" data-series="'+x[0]+'"><strong>'+esc(x[1])+(x[2]?' ('+x[2]+')':'')+'</strong><span>'+num(x[3])+' ed.</span></button>').join(''):'<p>Nenhuma revista encontrada pelo título.</p>'}
async function update(reset=true){
 if(!index)return;const request=++epoch;if(reset)page=0;pending=true;$('issueList').setAttribute('aria-busy','true');$('resultCount').textContent='Carregando edições…';$('message').textContent='';
 const year=$('year').value;const years=Object.keys(index.years).filter(y=>year==='all'||(year.startsWith('decade:')?y!=='unknown'&&Math.floor(+y/10)*10===+year.slice(7):year===y));const q=norm($('search').value);
 const selected=seriesId?seriesMap.get(seriesId):null;const matching=selected?new Set([seriesId]):q?new Set(index.series.filter(x=>norm(x[1]+' '+x[2]).includes(q)).map(x=>x[0])):null;
 const needed=selected?years.filter(y=>selected[4].includes(y)):years;
 try{
  const files=[...new Set(needed.map(y=>index.years[y].file))], loaded=await Promise.all(files.map(loadPart));if(request!==epoch)return;
  const data=new Map(files.map((f,i)=>[f,loaded[i]]));base=needed.flatMap(y=>data.get(index.years[y].file)?.[y]||[]).filter(x=>!matching||matching.has(x[1])); 
  sortRows();applyStatus();renderSeries();renderPage();pending=false;$('issueList').setAttribute('aria-busy','false');
 }catch(e){if(request!==epoch)return;pending=false;$('issueList').innerHTML='<p class="empty">Não foi possível carregar o período. Recarregue ou escolha outro.</p>';$('issueList').setAttribute('aria-busy','false');$('resultCount').textContent='Falha no carregamento';$('message').textContent=e.message}
}
function sortRows(){const opt=$('sort').value;const pub=x=>x[3]||x[4]||99999999,sale=x=>x[4]||x[3]||99999999;const collator=new Intl.Collator('pt-BR',{numeric:true,sensitivity:'base'});base.sort((a,b)=>opt==='series'?collator.compare(seriesMap.get(a[1])?.[1]||'',seriesMap.get(b[1])?.[1]||'')||pub(a)-pub(b)||collator.compare(a[2],b[2]):opt==='sale'?sale(a)-sale(b)||pub(a)-pub(b)||a[0]-b[0]:pub(a)-pub(b)||sale(a)-sale(b)||a[0]-b[0])}
function applyStatus(){const st=$('status').value;view=base.filter(x=>st==='all'||(st==='done'?saved.has(String(x[0])):!saved.has(String(x[0]))))}
function renderPage(){const n=base.filter(x=>saved.has(String(x[0]))).length;$('resultCount').textContent=num(view.length)+' edições'+(seriesId?' · '+seriesMap.get(seriesId)?.[1]:'');$('viewProgress').textContent=num(n)+'/'+num(base.length)+' lidas neste recorte';const max=Math.max(0,Math.ceil(view.length/PAGE)-1);page=Math.max(0,Math.min(max,page));$('pageInfo').textContent=(page+1)+' / '+(max+1);$('prev').disabled=page===0;$('next').disabled=page===max;$('nextUnread').disabled=!base.some(x=>!saved.has(String(x[0])));
 $('issueList').innerHTML=view.length?view.slice(page*PAGE,(page+1)*PAGE).map(x=>{const [id,sid,number,pub,sale]=x;const s=seriesMap.get(sid);const done=saved.has(String(id));return '<article class="issue '+(done?'read':'')+'" id="issue-'+id+'"><button type="button" data-id="'+id+'" aria-pressed="'+done+'" aria-label="'+(done?'Desmarcar':'Marcar leitura')+' de '+esc(s?.[1])+' '+esc(number)+'">'+(done?'✓':'○')+'</button><div><strong>'+esc(s?.[1]||'Revista')+(number?' #'+esc(number):' — edição sem número')+'</strong><small>'+esc(fmtDate(pub))+(sale&&sale!==pub?' · venda '+esc(fmtDate(sale)):'')+(s?.[2]?' · série de '+s[2]:'')+'</small></div><button type="button" class="atlas-source-trigger" data-source-issue="'+id+'">Onde ler / comprar ↗</button></article>'}).join(''):'<div class="empty">Nenhuma edição neste recorte. Altere os filtros.</div>';renderStats()}
$('issueList').addEventListener('click',e=>{const source=e.target.closest('[data-source-issue]');if(source){const row=view.slice(page*PAGE,(page+1)*PAGE).find(x=>String(x[0])===source.dataset.sourceIssue);if(row){$('issueSourcesBody').innerHTML=AtlasSources.html(AtlasSources.forIssue(row,seriesMap.get(row[1])));$('issueSources').showModal()}return}const b=e.target.closest('[data-id]');if(!b)return;const id=b.dataset.id;if(!validId(id))return;const next=!saved.has(id);dirtyArchive.set(id,next);if(next)saved.add(id);else saved.delete(id);save();applyStatus();renderPage()});
let debounce;
$('search').addEventListener('input',()=>{seriesId=0;clearTimeout(debounce);debounce=setTimeout(()=>{if($('search').value.trim()&&currentQuery!==$('search').value){$('year').value='all';currentQuery=$('search').value}update()},180)});
$('seriesList').addEventListener('click',e=>{const b=e.target.closest('[data-series]');if(!b)return;seriesId=+b.dataset.series;$('year').value='all';update()});
$('clearSeries').onclick=()=>{seriesId=0;$('search').value='';currentQuery='';update()};
$('year').onchange=()=>update();$('sort').onchange=()=>{sortRows();applyStatus();page=0;renderPage()};$('status').onchange=()=>{applyStatus();page=0;renderPage()};
for(const [id,delta] of [['prev',-1],['next',1]])$(id).onclick=()=>{page+=delta;renderPage();$('catalog').scrollIntoView({block:'start'})};
$('nextUnread').onclick=()=>{if(pending)return;const first=base.find(x=>!saved.has(String(x[0])));if(!first)return;$('status').value='all';applyStatus();page=Math.floor(view.indexOf(first)/PAGE);renderPage();document.getElementById('issue-'+first[0])?.scrollIntoView({block:'center'})};
$('exportBtn').onclick=()=>{const orig=read(mainKey,{});const obj={app:'Marvel Atlas',version:3,exportedAt:new Date().toISOString(),watched:Array.isArray(orig.watched)?orig.watched:[],started:Array.isArray(orig.started)?orig.started:[],episodes:orig.episodes||{},archive:[...saved]};const url=URL.createObjectURL(new Blob([JSON.stringify(obj,null,2)],{type:'application/json'}));const a=document.createElement('a');a.href=url;a.download='marvel-atlas-progresso.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);$('message').textContent='Backup das marcações gerado.'};
$('importBtn').onclick=()=>$('importFile').click();$('importFile').onchange=async e=>{try{const f=e.target.files?.[0];if(!f)return;const d=JSON.parse(await f.text());if(d.app!=='Marvel Atlas'||!Array.isArray(d.archive))throw Error();if(!confirm('Mesclar as edições lidas do backup com as atuais?'))return;for(const id of d.archive.map(String).filter(validId)){saved.add(id);dirtyArchive.set(id,true)}save();applyStatus();renderPage();$('message').textContent='Edições mescladas. Para importar filmes e guias, use o backup na página principal.'}catch{$('message').textContent='Arquivo de backup do acervo inválido.'}finally{e.target.value=''}};
window.addEventListener('storage',e=>{if(e.key===archiveKey||e.key===null)refreshArchive()});
window.addEventListener('focus',refreshArchive);
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')refreshArchive()});
save();
(async()=>{try{index=await fetch('../hq-data/index.json').then(r=>{if(!r.ok)throw Error('Índice ausente');return r.json()});seriesMap=new Map(index.series.map(s=>[s[0],s]));$('total').textContent=num(index.count);$('seriesCount').textContent=num(index.seriesCount);selectDecades();const q=new URLSearchParams(location.search).get('q');if(q){$('search').value=q;$('year').value='all';currentQuery=q}renderStats();await update()}catch(e){$('resultCount').textContent='Não foi possível abrir o catálogo';$('issueList').innerHTML='<p class="empty">Tente recarregar a página.</p>';$('message').textContent=e.message}})();

