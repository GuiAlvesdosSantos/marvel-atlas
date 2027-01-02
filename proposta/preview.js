'use strict';
// Preview only: shared catalogue and logic, isolated storage by /proposta/ path.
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
  const oldRender=render;render=function(){oldRender();drawEra()};
  drawEra();renderRewardPanel();
  // Keep the preview notice clear across all devices and modes.
  const syncText=document.querySelector('#syncText');
  const sync=document.querySelector('#syncStatus');
  if(sync&&syncText){sync.title='Salvamento separado: somente desta demonstração.'}
})();
