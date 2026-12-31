'use strict';
const $=id=>document.getElementById(id);
const root=new URL('.',location.href).pathname.replace(/\/$/,'');
const key='atlas-universos-marvel-local-v1:'+root;
const byId=new Map(catalog.map(x=>[x.id,x]));
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const norm=s=>String(s??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();
function getWatched(){
 try{const snapshot=JSON.parse(localStorage.getItem(key)||'{}');return new Set(Array.isArray(snapshot.watched)?snapshot.watched.filter(id=>byId.has(id)):[])}
 catch{return new Set()}
}
let watched=getWatched(),selected=null;
const params=new URLSearchParams(location.search);
let source=byId.has(params.get('obra'))?params.get('obra'):null;
const total=ATLAS_ENCYCLOPEDIA.reduce((s,t)=>s+t.stages.length,0);
const icon=(kind,locked=false)=>'<span class="record-icon '+(locked?'lock':esc(kind))+'" aria-hidden="true"><i></i></span>';
function state(){
 return ATLAS_ENCYCLOPEDIA.map(topic=>{const chapters=atlasEncyclopediaProgress(topic,watched),count=chapters.filter(s=>s.unlocked).length;return {topic,chapters,count,known:count>0,complete:count===chapters.length}})
}
function filtered(list){
 const search=norm($('search').value),category=$('category').value,vis=$('visibility').value;
 return list.filter(s=>{
 if(source&&!s.topic.stages.some(stage=>stage.requires.includes(source)))return false;
 if(category!=='all'&&(!s.known||s.topic.category!==category))return false;
 if(search&&(!s.known||!norm(s.topic.title+' '+s.topic.tag+' '+s.topic.category).includes(search)))return false;
 if(vis==='known'&&!s.known||vis==='locked'&&s.known||vis==='complete'&&!s.complete)return false;
 return true;
 }).sort((a,b)=>Number(b.known)-Number(a.known)||ATLAS_ENCYCLOPEDIA.indexOf(a.topic)-ATLAS_ENCYCLOPEDIA.indexOf(b.topic));
}
function renderStats(list){
 const n=list.reduce((sum,s)=>sum+s.count,0),known=list.filter(s=>s.known).length,complete=list.filter(s=>s.complete).length;
 $('revealed').innerHTML=n+'<span>/'+total+'</span>';
 $('known').innerHTML=known+'<span>/'+list.length+'</span>';
 $('complete').innerHTML=complete+'<span>/'+list.length+'</span>';
 $('meter').style.width=(100*n/total)+'%';
}
function renderDossier(s){
 if(!s){$('dossier').innerHTML='<div class="empty"><h2>Nenhum assunto encontrado</h2><p>Altere os filtros ou avance na sua maratona para descobrir mais informações.</p><a class="button" href="index.html">Abrir checklist</a></div>';return}
 if(!s.known){
 $('dossier').innerHTML='<div class="dossier-heading">'+icon('lock',true)+'<h2>Registro não descoberto</h2><p>O assunto e as informações permanecem ocultos para evitar spoilers.</p></div><div class="empty"><p>Continue assistindo às obras da maratona. Este registro será revelado quando você concluir uma produção relacionada.</p><a class="button" href="index.html">Continuar maratona</a></div>';return
 }
 const t=s.topic;
 $('dossier').innerHTML='<div class="dossier-heading"><div class="heading-top"><div><p class="label">'+esc(t.category)+' · MCU</p><h2>'+esc(t.title)+'</h2><p>'+esc(t.tag)+'</p></div>'+icon(t.theme)+'</div><p class="dossier-progress" style="margin-top:18px">'+s.count+' de '+s.chapters.length+' descobertas liberadas</p></div><div class="chapters">'+s.chapters.map((stage,index)=>{
 if(!stage.unlocked)return '<section class="chapter hidden-stage"><span class="number" aria-hidden="true">·</span><div><h3>Informação protegida</h3><p>Conclua as produções correspondentes para liberar.</p></div></section>';
 return '<section class="chapter"><span class="number" aria-hidden="true">'+String(index+1).padStart(2,'0')+'</span><div><h3>'+esc(stage.title)+'</h3><p>'+esc(stage.body)+'</p><div class="sources">'+stage.requires.map(id=>'<a href="index.html?obra='+encodeURIComponent(id)+'" title="Abrir ficha no checklist">'+esc(byId.get(id)?.title||'Produção')+' <span aria-hidden="true">↗</span></a>').join('')+'</div></div></section>';
 }).join('')+'</div><div class="source-note">Textos editoriais do Atlas, baseados nas obras indicadas. '+(t.sources?.length&&s.complete?'Referências adicionais externas (podem conter spoilers): '+t.sources.map((url,i)=>'<a href="'+esc(url)+'" target="_blank" rel="noopener">Fonte '+(i+1)+'</a>').join(' · '):'')+'</div>';
}
function render(){
 const list=state();renderStats(list);const shown=filtered(list);
 if(!shown.some(s=>s.topic.id===selected))selected=shown[0]?.topic.id||null;
 $('resultCount').textContent=shown.length+' registros';
 $('sourceFilter').hidden=!source;
 $('records').innerHTML=shown.length?shown.map(s=>{
 const t=s.topic,label=s.known?t.title:'Registro não descoberto';
 return '<button type="button" class="record '+(s.known?'':'locked')+(selected===t.id?' active':'')+'" data-topic-index="'+ATLAS_ENCYCLOPEDIA.indexOf(t)+'" aria-pressed="'+(selected===t.id)+'">'+icon(t.theme,!s.known)+'<span class="record-text"><strong>'+esc(label)+'</strong><small>'+esc(s.known?t.category:'Aguardando descoberta')+'</small></span><span class="record-count">'+(s.known?s.count+'/'+s.chapters.length:'—')+'</span></button>'
 }).join(''):'<div class="empty">Nenhum resultado.</div>';
 renderDossier(shown.find(s=>s.topic.id===selected));
}
$('records').addEventListener('click',e=>{const b=e.target.closest('[data-topic-index]');if(!b)return;const topic=ATLAS_ENCYCLOPEDIA[Number(b.dataset.topicIndex)];if(!topic)return;selected=topic.id;render();$('dossier').scrollIntoView({block:'nearest',behavior:'smooth'});$('records').querySelector('[data-topic-index="'+b.dataset.topicIndex+'"]')?.focus({preventScroll:true})});
$('search').addEventListener('input',render);$('category').addEventListener('change',render);$('visibility').addEventListener('change',render);
$('clearSource').onclick=()=>{source=null;selected=null;render();history.replaceState(null,'',location.pathname)};
window.addEventListener('storage',e=>{if(e.key===key||e.key===null){watched=getWatched();render()}});
window.addEventListener('pageshow',()=>{watched=getWatched();render()});
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'){watched=getWatched();render()}});
render();
