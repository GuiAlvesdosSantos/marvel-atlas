// Reusable game engine. XP is derived from completion state, never click count.
const campaignEngine=(()=>{
 const xpValue=x=>x.type==='HQ'?(x.episodes>1?80:35):x.episodes?150:x.type==='Filme'||x.type==='Filme animado'?100:45;
 function score(items,completed,episodeCount){
  return items.reduce((sum,x)=>sum+(completed(x.id)?xpValue(x):x.episodes?Math.floor(xpValue(x)*Math.min(x.episodes,Math.max(0,episodeCount(x.id)||0))/x.episodes):0),0);
 }
 function player(xp){const level=Math.floor(xp/250)+1,within=xp%250;return {xp,level,within,target:250,next:250-within,rank:level>=25?'Colecionador lendário':level>=15?'Colecionador veterano':level>=8?'Colecionador avançado':level>=3?'Colecionador': 'Iniciante'};}
 function campaign(spec,completed){const count=spec.ids.filter(completed).length;return {...spec,count,total:spec.ids.length,complete:count===spec.ids.length};}
 return {xpValue,score,player,campaign};
})();
