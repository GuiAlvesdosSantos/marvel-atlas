'use strict';
// Preview only: shared catalogue, logic and local progress with the published site.
(function(){
  const decades=[...new Set(allTitles.map(x=>Math.floor(x.year/10)*10))].sort((a,b)=>a-b);
  let decade=decades[0];
  const mediaLabels={films:'Cinema',series:'Séries',animation:'Animação',shorts:'Curtas',bonus:'Extras',comics:'Quadrinhos'};
  function itemsIn(d){return allTitles.filter(x=>Math.floor(x.year/10)*10===d).sort(atlas13ByRelease)}
  function drawEra(){
    const rail=document.querySelector('#eraRail'),pane=document.querySelector('#eraSelection');
    if(!rail||!pane)return;
    const list=itemsIn(decade),done=list.filter(x=>watched.has(x.id)).length;
    rail.innerHTML=decades.map(d=>{
      const a=itemsIn(d),n=a.filter(x=>watched.has(x.id)).length,p=100*n/a.length;
      return '<button type="button" class="era-tab'+(d===decade?' selected':'')+'" data-era="'+d+'" aria-pressed="'+(d===decade)+'" style="--era-pct:'+p+'%"><span>'+d+'s</span><i></i><small>'+n+'/'+a.length+'</small></button>';
    }).join('');
    document.querySelector('#eraSummary').textContent=decades.length+' décadas · '+allTitles.length+' itens';
    const breakdown=[...new Set(list.map(atlas13FormatOf))].map(k=>'<span>'+esc(mediaLabels[k]||k)+' <b>'+list.filter(x=>atlas13FormatOf(x)===k).length+'</b></span>').join('');
    const next=list.filter(x=>!watched.has(x.id)).slice(0,3),sample=next.length?next:list.slice(0,3);
    pane.innerHTML='<div class="era-info"><span class="era-year">'+decade+'<small>s</small></span><span class="era-total">'+done+' de '+list.length+' concluídos</span><div class="era-breakdown">'+breakdown+'</div></div><div class="era-feature"><h3>'+(next.length?'Próximos títulos da década':'Títulos da década')+'</h3>'+sample.map(x=>'<button type="button" class="era-item" data-detail="'+esc(x.id)+'"><span class="era-item-year">'+x.year+'</span><span><strong>'+esc(x.title)+'</strong><small>'+esc(x.type)+'</small></span><b aria-hidden="true">›</b></button>').join('')+'</div>';
  }
  document.querySelector('#eraRail').addEventListener('click',e=>{
    const b=e.target.closest('[data-era]');if(!b)return;
    decade=Number(b.dataset.era);drawEra();document.querySelector('#eraRail [data-era="'+decade+'"]')?.focus({preventScroll:true});
  });
  // Every edition gets a deterministic abstract pattern plus format-specific visual treatment.
  // No images, official design assets, or new progression identifiers.
  const originalCover=atlasComicCover;
  atlasComicCover=function(r,won,size=''){
    const html=originalCover(r,won,size);if(!html||!r)return html;
    const id=String(r.id||r.source||r.title);let hash=2166136261;for(let i=0;i<id.length;i++){hash^=id.charCodeAt(i);hash=Math.imul(hash,16777619)}hash=hash>>>0;
    const family=['film','series','episode','comic','issue','special','mission','universe'].includes(r.kind)?r.kind:'other';
    const angle=25+(hash%115),shift=15+((hash>>>9)%65),pattern=hash%5;
    return html.replace('editorial-edition ','editorial-edition format-'+family+' pattern-'+pattern+' ').replace('style="--edition-accent:','style="--art-angle:'+angle+'deg;--art-shift:'+shift+'%;--edition-accent:');
  };
  // Semantically meaningful symbol system, drawn entirely with CSS. No trademark artwork.
  const iconMap={all:'grid',screen:'film',connections:'branch',films:'film',series:'television',animation:'animation',shorts:'clock',bonus:'extras',comics:'book',mcu:'orbit',official:'orbit',tv:'television',fox:'dna',raimi:'web',webb:'web',sony:'film',verse:'layers',ff:'cluster',blade:'crescent',other:'film',a90:'animation',anim:'animation',lego:'block',rising:'spark',motion:'book',imprint:'book',extra:'extras',variants:'layers',archive:'archive',future:'clock',experiences:'branch'};
  const glyph=(route,context='')=>'<span class="atlas-symbol '+context+' symbol-'+(iconMap[route]||'branch')+'" aria-hidden="true"><i></i><b></b></span>';
  const oldNavHTML=navHTML;
  navHTML=function(r,label,icon,color){return oldNavHTML(r,label,icon,color).replace('<span class="nav-icon" aria-hidden="true"></span>',glyph(r,'nav-symbol'))};
  renderAtlas13Media=function(){
    const blocks=atlas13Formats.map(f=>({...f,items:routeItems(f.id).filter(eligible)})).concat([{id:'comics',name:'Guias de HQs',desc:'Origens, sagas, eventos e rotas de leitura.',color:'#eabf60',items:comicTitles}]);
    const fmt=n=>n.toLocaleString('pt-BR'),archiveRead=atlas13ArchiveRead();
    document.querySelector('#atlasMediaGrid').innerHTML=blocks.map(f=>{
      const n=f.items.length,d=f.items.filter(x=>watched.has(x.id)).length,p=n?100*d/n:0;
      return '<button type="button" class="atlas-media-card nano-format-card" data-route="'+f.id+'" style="--media-accent:'+f.color+';--media-pct:'+p+'%"><span class="format-head">'+glyph(f.id,'format-symbol')+'<span class="format-total"><strong>'+fmt(n)+'</strong><small>'+ (f.id==='comics'?'guias':'itens')+'</small></span><span class="media-arrow" aria-hidden="true">›</span></span><span class="atlas-media-title">'+esc(f.name)+'</span><span class="atlas-media-desc">'+esc(f.desc)+'</span><span class="format-bottom"><span class="atlas-media-meter"><i></i></span><span class="atlas-media-count">'+fmt(d)+' concluídos</span></span></button>';
    }).join('');
    document.querySelector('#atlasArchiveCount').textContent=fmt(archiveRead)+' / '+fmt(ATLAS13_ARCHIVE_TOTAL)+' edições lidas';
    document.querySelector('#atlasArchiveMeter').style.width=Math.min(100,100*archiveRead/ATLAS13_ARCHIVE_TOTAL)+'%';
    document.querySelector('#atlasOverviewCount').textContent=fmt(activeTitles.length)+' produções · '+fmt(comicTitles.length)+' guias · '+fmt(ATLAS13_ARCHIVE_TOTAL)+' edições';
  };
  const oldWorldCard=worldCard;
  worldCard=function(r,label,caption,symbol){return oldWorldCard(r,label,caption,symbol).replace(/<div class="world-emblem art-world"[^>]*>.*?<\/div>/,glyph(r,'world-symbol'))};
  const oldPortal=renderPortal;
  renderPortal=function(){oldPortal();document.querySelectorAll('[data-portal-route]').forEach(b=>{
    const icon=b.querySelector('.node-icon');if(icon)icon.outerHTML=glyph(b.dataset.portalRoute,'portal-symbol');
  })};
  // A third catalogue presentation uses the same filters, paging and progress actions.
  // The label describes the actual ordering, never inventing fictional dates.
  if(settings.view==='timeline')viewMode='timeline';
  if(new URLSearchParams(location.search||'').get('view')==='timeline')viewMode='timeline';
  const oldItem=renderItem;
  renderItem=function(x){
    const html=oldItem(x);
    if(viewMode!=='timeline')return html;
    const marker=glyph(atlas13FormatOf(x),'timeline-symbol');
    return html.replace('><button type="button" class="check"', '><span class="timeline-marker" aria-hidden="true">'+marker+'</span><button type="button" class="check"');
  };
  const oldList=renderList;
  renderList=function(){
    oldList();
    const on=viewMode==='timeline';
    document.querySelector('#list').classList.toggle('timeline-mode',on);
    document.querySelector('#timelineInfo').hidden=!on;
    const publication=sort==='release'||sort==='route'&&atlas13IsMedia(route)&&atlas11AnimationFilter==='all';
    document.querySelector('#timelineCaption').textContent=sort==='alpha'?'Ordem alfabética · O ano de cada obra indica seu lançamento.':publication?'Ordem de lançamento · Histórias de diferentes universos podem aparecer juntas.':'Sequência sugerida da rota · O ano exibido é o de lançamento, não o ano ficcional.';
    document.querySelector('#timelineRelease').setAttribute('aria-pressed',sort==='release');
    document.querySelector('#timelineRoute').setAttribute('aria-pressed',sort==='route');
  };
  function timelineSort(next){
    sort=next;document.querySelector('#order').value=next;atlas11PageIndex=0;collapsed.clear();renderList();
  }
  document.querySelector('#timelineRelease').onclick=()=>timelineSort('release');
  document.querySelector('#timelineRoute').onclick=()=>timelineSort('route');
  document.querySelector('#openEraTimeline').onclick=()=>{
    setRoute('all');viewMode='timeline';sort='release';document.querySelector('#order').value='release';
    const entries=routeItems('all').slice().sort(atlas13ByRelease);
    const ix=entries.findIndex(x=>Math.floor(x.year/10)*10===decade);
    atlas11PageIndex=Math.max(0,Math.floor(ix/atlas11PageSize));saveSettings();renderList();
    if(ix>=0)document.querySelector('#item-'+entries[ix].id)?.scrollIntoView({behavior:'smooth',block:'center'});
  };
  // Animate actual navigation only, not every progress recalculation.
  const oldWorkspace=renderWorkspace;
  let lastWorkspace='';
  renderWorkspace=function(){
    oldWorkspace();
    const key=workspace==='catalog'?workspace+':'+route:workspace;
    if(key===lastWorkspace)return;
    lastWorkspace=key;
    const element=document.querySelector(workspace==='home'?'#workspaceHome':workspace==='collection'?'#workspaceCollection':'#catalog');
    element.classList.remove('workspace-arrival');void element.offsetWidth;element.classList.add('workspace-arrival');
  };
  const oldRender=render;render=function(){oldRender();drawEra()};
  render();
  // Keep the preview notice clear across all devices and modes.
  const syncText=document.querySelector('#syncText');
  const sync=document.querySelector('#syncStatus');
  if(sync&&syncText&&sync.dataset.state==='saved'){sync.title='Salvo neste navegador · compartilhado com o site principal.'}
})();
