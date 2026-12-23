// Atlas: original collectible artwork families. IDs, unlock conditions and progress do not change.
const atlasArtFamilies=['feline','compass','valor','reactor','web','arcane','cosmos','blade','archive','blocks','storm','rift'];
const atlasArtMissions={
 first:'valor',peggy:'compass',assemble:'reactor',raimi:'web',mutants:'feline',origins:'archive',
 infinity:'cosmos',reality:'rift',lego:'blocks','atlas8-iron':'reactor','atlas8-space':'cosmos',
 'atlas8-assem':'storm','atlas8-magic':'arcane','atlas8-night':'blade','atlas8-symbiote':'web','atlas8-90':'feline'
};
const atlasArtTracks={all:'rift',official:'valor',linked:'valor',mcu:'reactor',tv:'compass',fox:'feline',raimi:'web',webb:'web',sony:'web',verse:'web',ff:'storm',blade:'blade',other:'compass',a90:'feline',anim:'cosmos',lego:'blocks',rising:'valor',motion:'archive',imprint:'compass',extra:'archive',variants:'archive',future:'rift',archive:'archive',comics:'archive'};
function atlasArtForTitle(x){
 if(!x)return 'rift';
 const id=x.id||'',t=(x.title||'').toLowerCase();
 if(x.track==='comics')return /infinity|infinito|galactus/.test(t)?'cosmos':/secret wars|house of/.test(t)?'rift':'archive';
 if(x.track==='lego'||/lego/.test(t))return 'blocks';
 if(/wakanda|pantera negra|black panther/.test(t)||['bp1','bp2','eyes'].includes(id))return 'feline';
 if(/agente carter|agent carter|s\.h\.i\.e\.l\.d\.|capitão américa|captain america|soldado invernal|winter soldier/.test(t))return /carter|s\.h\.i\.e\.l\.d\./.test(t)?'compass':'valor';
 if(/homem de ferro|iron man|ironheart|coração de ferro/.test(t))return 'reactor';
 if(/aranha|spider|venom|carnificina|kraven|morbius/.test(t))return 'web';
 if(/estranho|strange|wanda|agatha|loki|feiticeira|witch/.test(t))return 'arcane';
 if(/guardiões|guardians|groot|capitã marvel|eternos|eternals|infinita|ultimato|infinity|endgame|marvels/.test(t))return 'cosmos';
 if(/blade|wolverine|logan|justiceiro|punisher|demolidor|daredevil|elektra/.test(t))return 'blade';
 if(/thor|raio|quarteto|fantastic four|storm|tempestade/.test(t))return 'storm';
 if(/homem-formiga|ant-man|quantumania|what if|multiverso|multiverse/.test(t))return 'rift';
 if(/x-men|mutante|mutant|deadpool/.test(t))return 'feline';
 return atlasArtTracks[x.track]||'rift';
}
function atlasArtForReward(r){
 if(r.kind==='mission')return atlasArtMissions[r.source]||atlasArtTracks[r.track]||'rift';
 if(r.kind==='universe')return atlasArtTracks[r.source]||'rift';
 return atlasArtForTitle(byId.get(r.source));
}
function atlasArtFamilyMarkup(family,extra=''){
 const key=atlasArtFamilies.includes(family)?family:'rift';
 return '<span class="atlas-art art-'+key+' '+extra+'" aria-hidden="true"></span>';
}
function atlasArtMission(m,extra=''){return atlasArtFamilyMarkup(atlasArtMissions[m.id]||atlasArtTracks[m.route]||'rift',extra)}
function atlasArtCosmetic(c){return ({initiate:'compass',spark:'reactor',explorer:'rift',sentinel:'valor',nova:'cosmos',veteran:'storm',guardian:'arcane'})[c.id]||'rift'}
function initAtlas9(){
 const hero=document.querySelector('#campaignHome');
 if(!hero||typeof window.matchMedia!=='function'||window.matchMedia('(prefers-reduced-motion: reduce)').matches||!window.matchMedia('(hover:hover)').matches)return;
 // A subtle parallax follows the pointer rather than continuously moving the UI.
 hero.addEventListener('pointermove',e=>{
  const r=hero.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
  hero.style.setProperty('--art-dx',(x*9).toFixed(1)+'px');hero.style.setProperty('--art-dy',(y*7).toFixed(1)+'px');
 });
 hero.addEventListener('pointerleave',()=>{hero.style.setProperty('--art-dx','0px');hero.style.setProperty('--art-dy','0px')});
}
