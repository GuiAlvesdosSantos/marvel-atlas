// Original comic illustration library. Each cell is an original narrative motif, never official cover art.
// All existing title, episode, mission, profile and reward IDs are retained.
const atlasArtFamilies=[
 'wakanda','valor','radio','gauntlet','reactor','web','symbiote','glitch','sonar','claws','mutation','thunder','rocket','sapling','photon','sorcery',
 'microverse','science','eclipse','impact','dossier','noir','arrow','team','helmet','blocks','archive','film','rift','meteor','clock','burst',
 'street','spy','pilot','armor','mystic','runner','strongman','spacecrew','martial','cityhero','vigilante','experiment','aviator','mercenary','hunter','youngteam'
];
const atlasArtTracks={all:'rift',official:'valor',linked:'aviator',mcu:'team',tv:'dossier',fox:'mutation',raimi:'web',webb:'street',sony:'symbiote',verse:'glitch',ff:'science',blade:'eclipse',other:'noir',a90:'burst',anim:'youngteam',lego:'blocks',rising:'youngteam',motion:'archive',imprint:'film',extra:'film',variants:'archive',future:'rift',archive:'archive',comics:'archive'};
const atlasArtMissions={first:'aviator',peggy:'radio',assemble:'team',raimi:'web',mutants:'mutation',origins:'archive',infinity:'meteor',reality:'rift',lego:'blocks','atlas8-iron':'armor','atlas8-space':'spacecrew','atlas8-assem':'team','atlas8-magic':'clock','atlas8-night':'hunter','atlas8-symbiote':'symbiote','atlas8-90':'experiment'};
// Curated images for core MCU and classic crossovers; sequels and seasons intentionally change the composition.
const atlasTitleArt={
 eyes:'wakanda',ca1:'valor',act1:'radio',act2:'aviator',acshot:'dossier',cm:'pilot',im1:'gauntlet',im2:'reactor',im3:'armor',hulk:'impact',hammer:'thunder',thor1:'thunder',consult:'radio',av1:'team',item47:'dossier',thor2:'eclipse',hail:'noir',ca2:'spy',gotg1:'rocket',gotg2:'spacecrew',gotg3:'meteor',groot1:'sapling',groot2:'rocket',dd1:'sonar',dd2:'street',dd3:'noir',jj1:'noir',jj2:'dossier',jj3:'spy',av2:'helmet',ant1:'microverse',ant2:'experiment',ant3:'rift',lc1:'cityhero',lc2:'strongman',if1:'martial',if2:'burst',def:'team',ca3:'aviator',bw:'spy',bp1:'runner',bp2:'wakanda',sm1:'web',sm2:'street',sm3:'glitch',pun1:'vigilante',pun2:'noir',ds1:'mystic',ds2:'sorcery',thor3:'meteor',thor4:'thunder',av3:'photon',av4:'team',loki1:'clock',loki2:'rift',wv:'sorcery',wi1:'glitch',wi2:'rift',wi3:'clock',mz:'eclipse',sc:'martial',fws:'aviator',et:'photon',hawk:'arrow',moon:'eclipse',echo:'sonar',sh:'strongman',msm:'burst',ironheart:'armor',wolf:'hunter',hol:'sapling',si:'dossier',marvels:'spacecrew',xfirst:'experiment',xorig:'claws',x1:'mutation',x2:'helmet',x3:'meteor',wolverine:'claws',wol2:'martial',xdo:'clock',xapo:'impact',xdark:'photon',dead1:'mercenary',dead2:'burst',deadshort:'street',newmut:'eclipse',logan:'claws',r1:'web',r2:'street',r3:'symbiote',w1:'street',w2:'thunder',venom1:'symbiote',venom2:'eclipse',venom3:'glitch',blade1:'hunter',blade2:'eclipse',blade3:'noir',ff1:'science',ff2:'photon',ff15:'experiment','hq-marvel1':'archive','hq-cap1':'valor','hq-ff1':'science','hq-ff5':'helmet','hq-af15':'web','hq-x1':'mutation','hq-av1':'team','hq-dd1':'sonar','hq-galactus':'meteor','hq-asm50':'street','hq-gsx1':'experiment','hq-dofp':'clock','hq-sw84':'rift','hq-ig':'photon','hq-x1991':'claws','hq-iw':'meteor','hq-ic':'pilot','hq-newx':'mutation','hq-hom':'sorcery','hq-cw':'team','hq-sw15':'glitch','hq-hox':'sapling'
};
const atlasHash=s=>[...String(s)].reduce((h,c)=>(Math.imul(h,31)+c.charCodeAt(0))>>>0,5381);
const atlasMotifs=[
 [/wakanda|pantera negra|black panther/,['wakanda','runner']],
 [/carter|s\.h\.i\.e\.l\.d\.|shield|agente|agent|invasão secreta/,['radio','dossier','spy','aviator']],
 [/capitão américa|captain america|soldado invernal|winter soldier/,['valor','aviator','spy']],
 [/homem de ferro|iron man|ironheart|coração de ferro/,['gauntlet','reactor','armor']],
 [/aranhaverso|spider-verse/,['glitch','web','street']],
 [/aranha|spider/,['web','street','glitch','symbiote']],
 [/venom|carnificina|kraven|morbius/,['symbiote','hunter','eclipse','noir']],
 [/estranho|strange|wanda|agatha|feiticeira|witch|loki/,['mystic','sorcery','clock','rift']],
 [/guardiões|guardians|eternos|eternals|capitã marvel|marvels/,['rocket','spacecrew','photon','pilot','meteor']],
 [/groot/,['sapling','rocket']],
 [/blade|vampir|dracula|lobisomem|werewolf/,['hunter','eclipse','noir']],
 [/wolverine|logan|sabretooth/,['claws','experiment','hunter']],
 [/justiceiro|punisher/,['vigilante','noir','dossier']],
 [/demolidor|daredevil|elektra|eco|echo/,['sonar','street','spy']],
 [/jessica jones|manto e adaga|cloak|dagger/,['noir','dossier','sorcery']],
 [/luke cage/,['cityhero','strongman']],
 [/punho de ferro|iron fist|shang-chi/,['martial','burst']],
 [/thor|asgard|raio/,['thunder','meteor','eclipse']],
 [/quarteto|fantastic four/,['science','experiment','photon']],
 [/hulk/,['impact','strongman','experiment']],
 [/homem-formiga|ant-man|quantumania|vespa/,['microverse','experiment','rift']],
 [/x-men|mutante|mutant|legion|legião|gifted/,['mutation','experiment','claws','helmet','clock']],
 [/deadpool/,['mercenary','burst','glitch']],
 [/gavião|hawkeye/,['arrow','street']],
 [/moon|lua|cavaleiro/,['eclipse','hunter','sorcery']],
 [/vingadores|avengers|defensores|defenders/,['team','youngteam','helmet','meteor','valor']],
 [/what if|multiverso|multiverse|secret wars/,['rift','glitch','clock','meteor']],
 [/lego|blocos/,['blocks','burst','youngteam']],
 [/documentário|legends|lendas|avante|assembled|behind|bastidores/,['film','archive','dossier']]
];
const atlasFallback={comics:['archive','team','burst','glitch'],extra:['film','archive','dossier','burst'],other:['street','noir','vigilante','burst','pilot'],imprint:['dossier','noir','pilot','youngteam'],motion:['archive','street','burst','team'],variants:['film','archive','glitch'],a90:['burst','mutation','street','team','science'],anim:['youngteam','burst','spacecrew','experiment','street','sapling'],rising:['youngteam','burst','team','arrow'],lego:['blocks','burst','youngteam'],fox:['mutation','experiment','claws','helmet','clock'],tv:['dossier','spy','cityhero','radio','noir','experiment']};
function atlasArtForTitle(x){
 if(!x)return 'rift';
 if(atlasTitleArt[x.id])return atlasTitleArt[x.id];
 const hit=atlasMotifs.find(([regex])=>regex.test(x.title.toLowerCase()+' '+(x.original||'').toLowerCase()));
 const choices=hit?.[1]||atlasFallback[x.track]||[atlasArtTracks[x.track]||'rift','team','burst','street'];
 return choices[atlasHash(x.id)%choices.length];
}
function atlasArtForReward(r){
 if(r.kind==='mission')return atlasArtMissions[r.source]||atlasArtTracks[r.track]||'team';
 if(r.kind==='universe')return atlasArtTracks[r.source]||'team';
 return atlasArtForTitle(byId.get(r.source));
}
function atlasArtFamilyMarkup(family,extra=''){
 const index=Math.max(0,atlasArtFamilies.indexOf(family)),key=atlasArtFamilies[index];
 return '<span class="atlas-art comic-art art-'+key+' '+extra+'" data-art-sheet="'+(Math.floor(index/16)+1)+'" style="--ax:'+(index%4)*100/3+'%;--ay:'+Math.floor(index%16/4)*100/3+'%" aria-hidden="true"></span>';
}
function atlasArtMission(m,extra=''){return atlasArtFamilyMarkup(atlasArtMissions[m.id]||atlasArtTracks[m.route]||'team',extra)}
function atlasArtCosmetic(c){return ({initiate:'archive',spark:'burst',explorer:'pilot',sentinel:'valor',nova:'team',veteran:'spacecrew',guardian:'rift'})[c.id]||'team'}
const atlasCoverPalettes=[
 ['#ed6258','#ffe4a6','#151f31'],['#4ea4d9','#f4e5c9','#102a42'],['#e9b74c','#f4f0db','#37262f'],['#9573ce','#f4dfba','#231c3c'],['#58bba6','#e9edc2','#173b39'],['#f47b57','#f6dadd','#412234'],['#d9dbe5','#e9dcc4','#262a35'],['#b8b94d','#f3e1b0','#303725']
];
// A production-specific visual identity: title, year, issue number, accent, panel cut and a second motif.
// Episodes remain identifiable as the same series, but each has its own printed issue layout.
const atlasSecondArt={wakanda:['runner','science','aviator'],valor:['radio','aviator','team'],radio:['aviator','dossier','spy'],gauntlet:['reactor','armor','helmet'],reactor:['armor','gauntlet','science'],web:['street','glitch','symbiote'],symbiote:['street','eclipse','glitch'],glitch:['web','rift','clock'],sonar:['street','noir','vigilante'],claws:['mutation','hunter','experiment'],mutation:['experiment','helmet','claws'],thunder:['photon','meteor','eclipse'],rocket:['spacecrew','sapling','photon'],sapling:['rocket','spacecrew','photon'],photon:['pilot','rocket','meteor'],sorcery:['mystic','clock','rift'],microverse:['experiment','science','rift'],science:['experiment','reactor','photon'],eclipse:['hunter','noir','sorcery'],impact:['strongman','experiment','cityhero'],dossier:['radio','spy','noir'],noir:['dossier','vigilante','street'],arrow:['street','spy','team'],team:['valor','armor','thunder'],helmet:['armor','reactor','mutation'],blocks:['youngteam','burst','team'],archive:['film','burst','team'],film:['archive','dossier','burst'],rift:['clock','glitch','meteor'],meteor:['photon','rocket','team'],clock:['rift','radio','glitch'],burst:['youngteam','street','team'],street:['web','sonar','noir'],spy:['dossier','street','aviator'],pilot:['photon','aviator','rocket'],armor:['gauntlet','reactor','helmet'],mystic:['sorcery','clock','rift'],runner:['wakanda','science','street'],strongman:['impact','cityhero','experiment'],spacecrew:['rocket','photon','sapling'],martial:['burst','street','thunder'],cityhero:['strongman','noir','street'],vigilante:['noir','dossier','street'],experiment:['mutation','science','impact'],aviator:['valor','radio','pilot'],mercenary:['burst','street','glitch'],hunter:['eclipse','claws','noir'],youngteam:['burst','team','glitch']};
function atlasCoverSpec(r){
 const h=atlasHash(r.source),n=r.unit||0,main=atlasArtForReward(r),choices=atlasSecondArt[main]||['archive','burst','team'];
 const x=byId.get(r.source),palette=atlasCoverPalettes[(h+n*3)%atlasCoverPalettes.length],secondary=choices[(h+n)%choices.length];
 return {main,secondary,palette,layout:(h+n)%4,year:x?.year||'',title:r.unit?r.subtitle:r.title,issue:r.unit?(r.kind==='issue'?'HQ':'EP')+' '+String(r.unit).padStart(2,'0'):r.kind==='mission'?'ARCO':r.kind==='universe'?'SAGA':r.kind==='film'?'CINEMA':r.kind==='comic'?'HQ':r.kind==='series'?'SÉRIE':'EXTRA'};
}
// Typographic collectibles. No pictures or logo artwork are requested or loaded.
// Titles, issue numbers, categories and dates distinguish each earned edition.
function atlasComicCover(r,won,size){
 if(!r)return '';
 const x=byId.get(r.source),c=atlasCoverSpec(r);
 const kind={film:'Cinema',series:'Televisão',episode:'Episódio',comic:'Quadrinhos',issue:'Edição',special:'Especial',mission:'Saga',universe:'Continuidade'}[r.kind]||'Coleção';
 const unit=r.unit?(r.kind==='issue'?'#'+atlasIssueNumber(x,r.unit):'EP '+String(r.unit).padStart(2,'0')):'';
 const title=r.unit?r.subtitle:r.title;
 const short=['avatar-medal','profile-preview-medal','detail-medal','unlock-medal'].includes(size);
 const mark=r.unit?String(r.kind==='issue'?atlasIssueNumber(x,r.unit):r.unit):({film:'▣',series:'◫',comic:'▤',special:'✧',mission:'◇',universe:'◎'}[r.kind]||'A');
 return '<span class="collectible-medal editorial-edition '+(won?'claimed':'unclaimed')+' '+size+'" style="--edition-accent:'+r.color+'" aria-hidden="true">'+
 (short?'<span class="edition-mark">'+esc(mark)+'</span>':'<span class="edition-top"><span>'+esc(kind)+'</span><span>'+esc(x?.year||'Atlas')+'</span></span><span class="edition-title">'+esc(title)+'</span>'+(unit?'<span class="relic-unit">'+esc(unit)+'</span>':'')+'<span class="edition-foot">'+(won?'✓ Conquistado':'Bloqueado')+'</span>')+
 (short&&r.unit?'<span class="relic-unit" hidden>'+esc(unit)+'</span>':'')+'</span>';
}
function initAtlas9(){
 // Motion is limited to a gentle comic-page hover; reduced-motion preferences stay respected.
 const hero=document.querySelector('#campaignHome');
 if(!hero||typeof window.matchMedia!=='function'||window.matchMedia('(prefers-reduced-motion: reduce)').matches||!window.matchMedia('(hover:hover)').matches)return;
 hero.addEventListener('pointermove',e=>{const r=hero.getBoundingClientRect();hero.style.setProperty('--art-dx',((e.clientX-r.left)/r.width-.5)*6+'px')});
 hero.addEventListener('pointerleave',()=>hero.style.setProperty('--art-dx','0px'));
}

