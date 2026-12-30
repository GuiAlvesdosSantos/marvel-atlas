// Reward definitions are stable and derived from the same completion records as XP.
// No independent claim counter, random drops, or backend is required.
const rewardEngine=(()=>{
 const tiers={
  episode:{name:'Cartão de episódio',metal:'bronze',color:'#d99c75',symbol:'◇'},
  issue:{name:'Cartão de edição',metal:'bronze',color:'#e4ac74',symbol:'▤'},
  film:{name:'Cartão de cinema',metal:'silver',color:'#b8d5f5',symbol:'✦'},
  series:{name:'Cartão de série',metal:'gold',color:'#ebc671',symbol:'◆'},
  special:{name:'Edição especial',metal:'silver',color:'#bdc5e5',symbol:'✧'},
  comic:{name:'Cartão de leitura',metal:'gold',color:'#eac773',symbol:'▤'},
  mission:{name:'Edição de arco',metal:'platinum',color:'#c9afff',symbol:'✶'},
  universe:{name:'Edição de universo',metal:'legend',color:'#f6dc8b',symbol:'✹'}
 };
 const hash=s=>[...s].reduce((h,c)=>(Math.imul(h,31)+c.charCodeAt(0))>>>0,5381);
 function code(title){const words=title.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^A-Za-z0-9 ]/g,' ').trim().split(/\s+/).filter(w=>!['a','o','as','os','de','da','do','das','dos','the','of','and','e','t'].includes(w.toLowerCase()));return (words.length>=2?words.slice(0,2).map(w=>w[0]).join(''):words[0]?.slice(0,2)||'AT').toUpperCase()}
 function kind(x){return x.track==='comics'?'comic':x.type==='Filme'||x.type==='Filme animado'?'film':x.type==='Série'||x.type==='Animação'&&x.episodes||x.episodes>1?'series':'special'}
 function create(items,campaigns,universes){
  const result=[];
  function add(data){const tier=tiers[data.kind];result.push({...data,...tier,tier:tier.name,palette:hash(data.id)%6,pattern:hash(data.id+'shape')%4})}
  for(const x of items){
   const k=kind(x),mark=code(x.title);
   add({id:'title:'+x.id,source:x.id,track:x.track,kind:k,title:x.title,subtitle:x.type+(x.year?' · '+x.year:''),mark,requirement:'Conclua '+x.title});
   const total=Math.max(0,Math.floor(Number(x.episodes)||0));
   for(let n=1;n<=total;n++){
    const issue=x.track==='comics',label=issue?'Edição':'Episódio',number=issue&&typeof atlasIssueNumber==='function'?atlasIssueNumber(x,n):n;
    add({id:'unit:'+x.id+':'+n,source:x.id,track:x.track,kind:issue?'issue':'episode',title:label+' '+(issue?'#':'')+String(number).padStart(2,'0'),subtitle:x.title,mark:String(number).padStart(2,'0'),code:mark,unit:n,requirement:(issue?'Leia a edição ':'Assista ao episódio ')+number+' de '+x.title})
   }
  }
  for(const m of campaigns)add({id:'mission:'+m.id,source:m.id,track:m.route,kind:'mission',title:m.name,subtitle:m.ids.length+' objetivos',mark:code(m.name),ids:m.ids,requirement:'Conclua todos os objetivos da missão '+m.name});
  for(const u of universes)if(u.ids.length)add({id:'universe:'+u.id,source:u.id,track:u.id,kind:'universe',title:u.name,subtitle:u.ids.length+' produções',mark:code(u.name),ids:u.ids,requirement:'Complete a rota '+u.name});
  return result;
 }
 function unlocked(reward,completed,episodeCount){
  if(reward.ids)return reward.ids.every(completed);
  if(reward.unit)return completed(reward.source)||episodeCount(reward.source)>=reward.unit;
  return completed(reward.source)
 }
 function snapshot(defs,completed,episodeCount){const acquired=new Set();for(const r of defs)if(unlocked(r,completed,episodeCount))acquired.add(r.id);return acquired}
 function gained(defs,before,after){return defs.filter(r=>after.has(r.id)&&!before.has(r.id))}
 return {tiers,create,unlocked,snapshot,gained}
})();

