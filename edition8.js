// Atlas: local profile, level rewards, and inspectable collectibles.
// All unlocks are derived from the existing progression; no new XP or duplicate claims.
const atlasCosmetics=[
 {id:'initiate',level:1,name:'Primeira edição',title:'Leitor iniciante',icon:'◇',color:'#a6abbf'},
 {id:'spark',level:2,name:'Página de estreia',title:'Fã em formação',icon:'✦',color:'#ed9b75'},
 {id:'explorer',level:3,name:'Colecionador',title:'Colecionador de histórias',icon:'◎',color:'#6cdbd7'},
 {id:'sentinel',level:5,name:'Era clássica',title:'Fã da Era Clássica',icon:'⟐',color:'#7bbdfd'},
 {id:'nova',level:8,name:'Era moderna',title:'Colecionador avançado',icon:'✷',color:'#c799ff'},
 {id:'veteran',level:15,name:'Arquivo completo',title:'Colecionador veterano',icon:'✧',color:'#d7e1f1'},
 {id:'guardian',level:25,name:'Lenda das páginas',title:'Colecionador lendário',icon:'✹',color:'#ffd27e'}
];
let atlasV8State=null,atlasV8InspectId=null,v8LevelTimer=null;
function v8Data(){
 if(!atlasV8State){
  const raw=getStorage(SETTINGS+':profile-v8',{});
  atlasV8State={alias:typeof raw?.alias==='string'?raw.alias.trim().slice(0,24):'',cosmetic:typeof raw?.cosmetic==='string'?raw.cosmetic:'initiate',recent:Array.isArray(raw?.recent)?raw.recent.filter(x=>typeof x==='string').slice(0,12):[]};
 }
 return atlasV8State;
}
function saveV8(){try{localStorage.setItem(SETTINGS+':profile-v8',JSON.stringify(v8Data()));return true}catch{return false}}
function readV8Recent(){return [...v8Data().recent]}
function saveV8Recent(ids){v8Data().recent=[...ids];saveV8()}
function v8Player(){return gameSnapshot().player}
function v8Cosmetic(player){return atlasCosmetics.find(c=>c.id===v8Data().cosmetic&&c.level<=player.level)||atlasCosmetics[0]}
function v8Medal(c,extra=''){return '<span class="v8-frame v9-cosmetic-art '+extra+'" style="--frame:'+c.color+'" aria-hidden="true">'+atlasArtFamilyMarkup(atlasArtCosmetic(c))+'</span>'}
function renderV8(){
 const player=v8Player(),state=v8Data(),selected=v8Cosmetic(player),unlocked=atlasCosmetics.filter(c=>c.level<=player.level),next=atlasCosmetics.find(c=>c.level>player.level);
 // The default profile stays anonymous and the existing equipped trophy is retained.
 $('#playerDisplayName').textContent=state.alias||'Minha jornada';
 const profileBtn=$('#profileBtn'),profileMark=$('.profile-mark');
 for(const el of [profileBtn,profileMark]){el.style.setProperty('--player-frame',selected.color);el.classList.add('v8-profile-frame');if(!el.classList.contains('has-reward'))el.textContent=state.alias?Array.from(state.alias)[0].toUpperCase():'A'}
 profileBtn.setAttribute('aria-label','Abrir meu perfil');
 const xp=$('#xpPanel');xp.style.setProperty('--xp-progress',100*player.within/player.target+'%');xp.style.setProperty('--player-frame',selected.color);
 $('#evolutionHint').textContent=next?'Próximo desbloqueio: '+next.name+' · nível '+next.level:'Você desbloqueou todos os estilos de evolução!';
 const track=$('#evolutionTrack');
 track.innerHTML=atlasCosmetics.map(c=>{const won=c.level<=player.level,isSelected=selected.id===c.id;return '<button type="button" class="evo-item '+(won?'earned':'locked')+(next?.id===c.id?' upcoming':'')+(isSelected?' active':'')+'" data-v8-cosmetic="'+c.id+'" aria-label="'+esc(c.name+' — nível '+c.level+(won?', desbloqueado':', bloqueado'))+'">'+v8Medal(c)+'<small>NÍVEL '+c.level+'</small><strong>'+esc(c.name)+'</strong><span>'+ (isSelected?'✓ Equipado':won?'Desbloqueado':next?.id===c.id?'Próximo':'Bloqueado')+'</span></button>'}).join('');
 $('#evolutionCount').textContent=unlocked.length+' de '+atlasCosmetics.length+' estilos desbloqueados';
 if($('#v8Profile').open)renderV8Profile(false);
 if($('#v8Inspect').open&&atlasV8InspectId)renderV8Inspect(atlasV8InspectId);
}
function renderV8Profile(setName=true){
 const player=v8Player(),state=v8Data(),chosen=v8Cosmetic(player),reward=rewardSnapshot().has(equippedReward)?rewardById.get(equippedReward):null;
 $('#v8ProfilePreview').innerHTML='<div class="v8-id-avatar" style="--frame:'+chosen.color+'">'+(reward?rewardBadge(reward,true,'profile-preview-medal'):'<span>'+esc(state.alias?Array.from(state.alias)[0].toUpperCase():'A')+'</span>')+'</div><div><small>NÍVEL '+player.level+' · '+esc(player.rank)+'</small><strong>'+esc(state.alias||'Minha jornada')+'</strong><span style="color:'+chosen.color+'">'+esc(chosen.title)+'</span><span>'+rewardNum(player.xp)+' XP · '+rewardNum(rewardSnapshot().size)+' colecionáveis</span></div>';
 if(setName)$('#v8Alias').value=state.alias;
 $('#v8Cosmetics').innerHTML=atlasCosmetics.map(c=>{const won=c.level<=player.level,equipped=c.id===chosen.id;return '<button class="v8-cosmetic '+(won?'earned':'locked')+(equipped?' active':'')+'" data-v8-equip="'+c.id+'" '+(!won?'aria-disabled="true"':'')+'>'+v8Medal(c)+'<span><strong>'+esc(c.name)+'</strong><small>'+esc(c.title)+'</small></span><b>'+(equipped?'✓ Equipado':won?'Equipar':'Nível '+c.level)+'</b></button>'}).join('');
}
function openV8Profile(id){
 closeMenu();
 for(const d of $$('dialog'))if(d.id!=='v8Profile'&&d.open)d.close();
 detailId=null;renderV8Profile(true);$('#v8NameStatus').textContent='Fica salvo apenas neste navegador.';
 if(!$('#v8Profile').open)$('#v8Profile').showModal();
 if(id){const el=$('[data-v8-equip="'+id+'"]');if(el){el.scrollIntoView({block:'nearest',behavior:'auto'});el.focus({preventScroll:true})}}
}
function renderV8Inspect(id){
 const r=rewardById.get(id);if(!r)return;
 const won=rewardSnapshot().has(r.id),equipped=won&&equippedReward===r.id;
 $('#v8InspectBody').innerHTML='<div class="v8-inspect-stage '+(won?'earned':'locked')+'" style="--collect:'+r.color+'"><span class="v8-inspect-status">'+(won?'✓ Conquistado':'◇ Bloqueado')+'</span>'+rewardBadge(r,won,'v8-big-medal')+'<span class="v8-inspect-tier">'+esc(r.tier)+'</span></div><h2 id="v8InspectTitle">'+esc(rewardLabel(r))+'</h2><p>'+esc(r.unit?r.requirement:r.subtitle)+'</p><div class="v8-inspect-requirement"><strong>'+(won?'Objetivo concluído':'Como desbloquear')+'</strong><span>'+esc(r.requirement)+'</span></div><div class="v8-profile-actions">'+(won?'<button class="hero-button" data-v8-reward-equip="'+esc(r.id)+'" '+(equipped?'disabled':'')+'>'+(equipped?'✓ Equipado':'Equipar no perfil')+'</button>':'')+(byId.has(r.source)?'<button class="outline" data-v8-reward-detail="'+esc(r.source)+'">Abrir produção</button>':r.kind==='mission'?'<button class="outline" data-v8-reward-mission="'+esc(r.source)+'">Abrir missão</button>':r.kind==='universe'?'<button class="outline" data-v8-reward-route="'+esc(r.source)+'">Abrir universo</button>':'')+'</div>';
}
function openV8Inspect(id){
 if(!rewardById.has(id))return;
 atlasV8InspectId=id;renderV8Inspect(id);
 if(!$('#v8Inspect').open)$('#v8Inspect').showModal();
}
function closeV8Stack(){
 for(const d of $$('dialog'))if(d.open)d.close();detailId=null;
}
function announceV8Level(oldLevel,newLevel){
 const panel=$('#xpPanel');let notice=$('#v8LevelNotice');
 if(!notice){notice=document.createElement('button');notice.type='button';notice.id='v8LevelNotice';notice.className='v8-level-notice';notice.dataset.v8Profile='';notice.setAttribute('aria-live','polite');panel.append(notice)}
 const earned=atlasCosmetics.filter(c=>c.level>oldLevel&&c.level<=newLevel);
 notice.innerHTML='<span>✦</span><div><strong>Nível '+newLevel+' alcançado!</strong><small>'+esc(earned.length?earned.map(c=>c.name).join(' · ')+' desbloqueado(s)':'Sua evolução continua!')+'</small></div><b>›</b>';
 notice.classList.remove('celebrate');void notice.offsetWidth;notice.classList.add('celebrate');
 clearTimeout(v8LevelTimer);v8LevelTimer=setTimeout(()=>notice.remove(),10000);
}
function renderV8Missions(campaigns=gameSnapshot().campaigns){
 const status=$('#v8MissionStatus').value,route=$('#v8MissionRoute').value;
 const filtered=campaigns.filter(m=>(status==='all'||status==='complete'&&m.complete||status==='active'&&m.count>0&&!m.complete||status==='pending'&&m.count===0)&&(route==='all'||route===m.route||route==='other'&&!['mcu','comics'].includes(m.route)));
 $('#missionsGrid').innerHTML=filtered.length?filtered.map(missionCard).join(''):'<p class="v8-mission-empty">Nenhum arco neste filtro.</p>';
}
function initAtlasV8(){
 $('#v8MissionStatus').addEventListener('change',()=>renderV8Missions());$('#v8MissionRoute').addEventListener('change',()=>renderV8Missions());
 $('#profileBtn').onclick=()=>openV8Profile();
 $('#v8Backup').onclick=()=>{closeV8Stack();$('#backupBtn').click()};
 $('#v8NameForm').addEventListener('submit',e=>{e.preventDefault();v8Data().alias=$('#v8Alias').value.trim().slice(0,24);const ok=saveV8();renderV8();$('#v8NameStatus').textContent=ok?'Nome salvo neste navegador.':'Não foi possível salvar neste navegador.'});
 document.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;
  if(b.hasAttribute('data-v8-close-inspect'))$('#v8Inspect').close();
  else if(b.hasAttribute('data-v8-profile'))openV8Profile();
  else if(b.dataset.v8Cosmetic)openV8Profile(b.dataset.v8Cosmetic);
  else if(b.dataset.v8Equip){const c=atlasCosmetics.find(x=>x.id===b.dataset.v8Equip);if(c&&c.level<=v8Player().level){v8Data().cosmetic=c.id;const ok=saveV8();renderV8();$('#v8NameStatus').textContent=ok?'Estilo equipado.':'Não foi possível salvar o estilo.'}else if(c)$('#v8NameStatus').textContent='Alcance o nível '+c.level+' para desbloquear este estilo.'}
  else if(b.dataset.v8Inspect)openV8Inspect(b.dataset.v8Inspect);
  else if(b.dataset.v8RewardEquip){equipReward(b.dataset.v8RewardEquip);renderV8Inspect(b.dataset.v8RewardEquip)}
  else if(b.dataset.v8RewardDetail){closeV8Stack();detail(b.dataset.v8RewardDetail)}
  else if(b.dataset.v8RewardMission){closeV8Stack();openMission(b.dataset.v8RewardMission)}
  else if(b.dataset.v8RewardRoute){closeV8Stack();setRoute(b.dataset.v8RewardRoute)}
 });
}
