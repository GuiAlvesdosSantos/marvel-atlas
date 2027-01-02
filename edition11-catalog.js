// Edition 11 — sources and cross-media reading routes. Existing IDs stay stable.
// Canon and recommendation are independent; a comic inspiration is never an MCU prerequisite.
const atlas11Sources={
 tie:'https://en.wikipedia.org/wiki/Marvel_Cinematic_Universe_tie-in_comics',
 comics:'https://share.marvel.com/comics/series',
 tv:'https://en.wikipedia.org/wiki/List_of_television_series_based_on_Marvel_Comics_publications',
 animation:'https://en.wikipedia.org/wiki/List_of_films_based_on_Marvel_Comics_publications',
 disney:'https://www.disneyplus.com/explore/articles/marvel-movies-in-order',
 gcd:'https://www.comics.org/publisher/78/',
 gcdata:'https://gcdata.org/explore/'
};
// New audiovisual items: title, year and classification; no copyrighted art or descriptions.
add('extra',0,`
bartloki|2021|Curta|O Bem, o Bart e o Loki|The Good, the Bart, and the Loki||Crossover oficial de Os Simpsons; paródia independente.|Disney+ / verificar
`);
add('extra',1,`
aosdeclass|2013|Especial|Agents of S.H.I.E.L.D.: Declassified|||Recapitulações e bastidores da primeira temporada; não é parte da história.|ABC / verificar
aosdouble|2015|Série|Agents of S.H.I.E.L.D.: Double Agent|||Minissérie promocional metalinguística de cinco partes.|YouTube / ABC
aosacademy|2016|Especial|Agents of S.H.I.E.L.D.: Academy|||Competição promocional com fãs, não é um capítulo do MCU.|ABC / verificar
`);
catalog.find(x=>x.id==='aosdouble').episodes=5;
catalog.find(x=>x.id==='aosdouble').watchLink='https://www.youtube.com/watch?v=7UEWHFyk0qo';
catalog.find(x=>x.id==='aosacademy').watchLink='https://www.youtube.com/watch?v=D1CrBL8UjqA';
const bart= catalog.find(x=>x.id==='bartloki'); bart.watchLink='https://www.disneyplus.com/pt-br/browse/entity-3ffb8049-a23a-4251-b0f6-8a70386919e2';
tracks.splice(tracks.findIndex(t=>t[0]==='future'),0,['immersive','Experiências narrativas','Histórias oficiais interativas e experiências especiais; não são episódios da cronologia principal.','XR','#66c5c0']);
trackMap.immersive=tracks.find(t=>t[0]==='immersive');
add('immersive',0,`
whatifxr|2024|Especial|What If...? – An Immersive Story||Multiverso|Experiência narrativa em realidade mista; requer Apple Vision Pro.|Apple Vision Pro
`);
catalog.find(x=>x.id==='whatifxr').watchLink='https://press.disneyplus.com/news/disney-plus-marvel-studios-ilm-immersive-announce-first-ever-interactive-story-free-for-limited-time';
// Totals for previously uncounted finished series. Counts refer to the listed run/season, not a new ID.
const atlas11EpisodeTotals={bladetv:12,xa1:13,xa2:13,xa3:19,xa4:17,xa5:14,moon1:16,moon2:24};
for(const [id,total] of Object.entries(atlas11EpisodeTotals)){const x=catalog.find(x=>x.id===id);if(x&&!x.episodes)x.episodes=total}
// The five X-Men season entries stay intact and in the release route.
groups.comics.push('Quadrinhos do MCU · Prelúdios e complementos','Quadrinhos do MCU · Adaptações e recapitulações','Universo animado · Quadrinhos associados','Ultimate original · Terra-1610','Ultimate moderno · Terra-6160','Eventos e histórias da Terra-616','Outras realidades');
trackMap.comics[1]='HQs · Guias de leitura';
trackMap.comics[2]='Rotas de leitura por continuidade, prelúdios, adaptações e eventos. O acervo bibliográfico de edições tem navegação própria.';
// id / year of publication / group / title / first issue / final issue / status / audiovisual linkage
const atlas11ComicRows=`
tie-ff-first-steps|2025|6|Fantastic Four: First Steps|1|1|Prelúdio oficial na Terra-828; complementa a primeira missão da equipe.|ff6
tie-fast|2008|6|Iron Man: Fast Friends|1|2|Complemento promocional; cânone não assumido.|im1
tie-security|2008|6|Iron Man: Security Measures|1|1|Complemento promocional.|im1
tie-iam|2010|7|Iron Man: I Am Iron Man!|1|2|Adaptação do filme; opcional.|im1
tie-public|2010|6|Iron Man 2: Public Identity|1|3|História complementar; após Iron Man e antes de Iron Man 2.|im2
tie-shield|2010|6|Iron Man 2: Agents of S.H.I.E.L.D.|1|1|Complemento da fase inicial.|im2
tie-fist|2010|6|Iron Man 2: Fist of Iron|1|1|Material promocional; cânone não assumido.|im2
tie-vengeance|2011|6|Captain America: First Vengeance|1|4|História complementar da Segunda Guerra.|ca1
tie-ca-thor|2011|6|Captain America & Thor: Avengers|1|1|Material associado aos filmes.|av1
tie-thor-adapt|2013|7|Thor Adaptation|1|2|Adaptação do filme; opcional.|thor1
tie-im2-adapt|2012|7|Iron Man 2 Adaptation|1|2|Adaptação; opcional.|im2
tie-fury|2012|6|The Avengers Prelude: Fury's Big Week|1|4|Edição impressa; integra o período de Iron Man 2, Hulk e Thor.|av1
tie-widow|2012|6|The Avengers: Black Widow Strikes|1|3|História complementar anterior a Os Vingadores.|av1
tie-init|2012|6|The Avengers Initiative|1|1|Complemento promocional.|av1
tie-im3|2013|6|Iron Man 3 Prelude|1|2|Prelúdio do filme.|im3
tie-dark|2013|6|Thor: The Dark World Prelude|1|2|Prelúdio do filme.|thor2
tie-ws|2014|6|Captain America: The Winter Soldier Infinite Comic|1|1|Complemento digital.|ca2
tie-gotg|2014|6|Guardians of the Galaxy Prelude|1|2|Prelúdio do filme.|gotg1
tie-gotg-inf|2014|6|Guardians of the Galaxy Prequel Infinite Comic|1|1|Complemento digital.|gotg1
tie-aos|2014|6|Agents of S.H.I.E.L.D.: The Chase|1|1|História digital associada à série.|aos1
tie-age|2015|6|Avengers: Age of Ultron Prelude Infinite Comic|1|1|Complemento digital.|av2
tie-ant|2015|6|Ant-Man Prelude|1|2|Prelúdio do filme.|ant1
tie-ant-inf|2015|6|Ant-Man Infinite Comic|1|1|Complemento digital.|ant1
tie-jj|2015|6|Jessica Jones|1|1|Quadrinho promocional associado à série Netflix; não confundir com outras séries de HQs.|jj1
tie-civil|2015|7|Captain America: Civil War Prelude|1|4|Recapitula filmes anteriores; opcional.|ca3
tie-civil-inf|2016|6|Captain America: Civil War Prelude Infinite Comic|1|1|Complemento digital.|ca3
tie-strange|2016|6|Doctor Strange Prelude|1|2|Prelúdio do filme.|ds1
tie-strange-inf|2016|6|Doctor Strange Prelude Infinite Comic|1|1|Complemento digital.|ds1
tie-gotg2|2017|7|Guardians of the Galaxy Vol. 2 Prelude|1|2|Recapitulação; não é uma história obrigatória nova.|gotg2
tie-home|2017|7|Spider-Man: Homecoming Prelude|1|2|Adaptação/recapitulação anterior ao filme.|sm1
tie-ragnarok|2017|7|Thor: Ragnarok Prelude|1|4|Recapitula eventos anteriores.|thor3
tie-panther|2017|6|Black Panther Prelude|1|2|Prelúdio do filme.|bp1
tie-infinity|2018|6|Avengers: Infinity War Prelude|1|2|Prelúdio/recapitulação; ler após Guerra Civil.|av3
tie-wasp|2018|7|Ant-Man and the Wasp Prelude|1|2|Recapitula Homem-Formiga.|ant2
tie-cm|2018|6|Captain Marvel Prelude|1|2|Complemento anterior ao filme.|cm
tie-endgame|2018|7|Avengers: Endgame Prelude|1|3|Adapta Guerra Infinita; após av3.|av4
tie-ffh|2019|7|Spider-Man: Far From Home Prelude|1|2|Recapitulação anterior ao filme.|sm2
tie-bw|2020|6|Black Widow Prelude|1|2|Material associado ao filme.|bw
tie-ca-adapt|2013|7|Captain America: The First Avenger Adaptation|1|2|Adaptação; opcional.|ca1
tie-av-adapt|2014|7|The Avengers Adaptation|1|2|Adaptação; opcional.|av1
hq-yfns|2024|8|Your Friendly Neighborhood Spider-Man|1|5|Prelúdio da série animada; realidade alternativa.|yfns
hq-x97|2024|8|X-Men '97|1|4|Prelúdio oficial da animação.|x971
hq-ultsp|2000|9|Ultimate Spider-Man (2000)|1|7|Primeiro arco: Terra-1610.|verse1
hq-ultx|2001|9|Ultimate X-Men (2001)|1|6|Introdução dos X-Men da Terra-1610.|
hq-ultimates|2002|9|The Ultimates (2002)|1|13|Terra-1610; influência visual e narrativa em adaptações.|av1
hq-ultff|2004|9|Ultimate Fantastic Four (2004)|1|6|Origem do Quarteto na Terra-1610.|ff15
hq-ult2|2004|9|The Ultimates 2 (2004)|1|13|Continuação de The Ultimates.|
hq-ult3|2007|9|Ultimates 3|1|5|Terra-1610.|
hq-ultimatum|2008|9|Ultimatum|1|5|Evento central; não inclui todos os tie-ins.|
hq-ultfallout|2011|9|Ultimate Fallout|1|6|Evento de transição de Terra-1610.|verse1
hq-ultmiles|2011|9|Ultimate Comics Spider-Man (2011)|1|5|Primeiro arco de Miles Morales.|verse1
hq-ultinvasion|2023|10|Ultimate Invasion|1|4|Origem da nova realidade Ultimate (Terra-6160).|
hq-ultuniverse|2023|10|Ultimate Universe|1|1|Especial após Ultimate Invasion.|
hq-ultsp2024|2024|10|Ultimate Spider-Man (2024)|1|6|Primeiro arco da Terra-6160.|
hq-ultx2024|2024|10|Ultimate X-Men (2024)|1|6|Primeiro arco da Terra-6160.|
hq-ultbp2024|2024|10|Ultimate Black Panther (2024)|1|6|Primeiro arco da Terra-6160.|
hq-ultimates2024|2024|10|Ultimates (2024)|1|6|Primeiro arco da Terra-6160.|
hq-hulk1|1962|11|The Incredible Hulk (1962)|1|6|Primeira série solo de Hulk.|hulk
hq-jim83|1962|11|Journey into Mystery (1952)|83|83|Primeira aparição de Thor.|thor1
hq-tos39|1963|11|Tales of Suspense (1959)|39|39|Primeira aparição do Homem de Ferro.|im1
hq-strange110|1963|11|Strange Tales (1951)|110|110|Estreia do Doutor Estranho.|ds1
hq-asm1|1963|11|The Amazing Spider-Man (1963)|1|1|Primeira revista solo.|sm1
hq-ff52|1966|11|Fantastic Four (1961)|52|53|Introdução de Pantera Negra.|bp1
hq-tomb10|1973|11|Tomb of Dracula (1972)|10|10|Primeira aparição de Blade.|blade1
hq-asm129|1974|11|The Amazing Spider-Man (1963)|129|129|Primeira aparição do Justiceiro.|pun1
hq-iron128|1979|11|Iron Man (1968)|128|128|História conhecida como Demon in a Bottle.|im2
hq-darkphoenix|1980|11|X-Men / Uncanny X-Men (1963)|129|137|Saga da Fênix Negra.|xdark
hq-wolverine82|1982|11|Wolverine (1982)|1|4|Minissérie no Japão.|wol2
hq-claremont|1982|11|Marvel Graphic Novel: X-Men – God Loves, Man Kills|5|5|Inspiração relevante para X2.|x2
hq-thanosquest|1990|11|Thanos Quest|1|2|Anteriores à Manopla do Infinito.|av3
hq-siege|2010|11|Siege|1|4|Evento central; tie-ins não inclusos.|
hq-avdisassembled|2004|11|Avengers (1998)|500|503|Vingadores: A Queda; série central.|
hq-annihilation|2006|11|Annihilation|1|6|Evento central cósmico; prelúdios e tie-ins à parte.|gotg1
hq-planet|2006|11|Incredible Hulk (1999)|92|105|Planeta Hulk; base também do filme animado.|phulk
hq-extremis|2005|11|Iron Man (2005)|1|6|Arco Extremis; inspiração parcial de Homem de Ferro 3.|im3
hq-wwh|2007|11|World War Hulk|1|5|Continuação de Planeta Hulk; evento central.|
hq-secretinvasion|2008|11|Secret Invasion|1|8|Evento central; inspiração da série, continuidade diferente.|si
hq-oldman|2008|12|Wolverine (2003)|66|72|Old Man Logan, mais Giant-Size separadamente.|logan
hq-oldman-final|2009|12|Wolverine: Old Man Logan Giant-Size|1|1|Conclusão da história anterior.|logan
hq-fear|2011|11|Fear Itself|1|7|Evento central.|
hq-avx|2012|11|Avengers vs. X-Men|1|12|Evento central.|
hq-aou|2013|11|Age of Ultron|1|10|Evento dos quadrinhos; não é enredo idêntico ao filme.|av2
hq-infinity|2013|11|Infinity|1|6|Evento central cósmico.|av3
hq-spiderverse|2014|11|The Amazing Spider-Man (2014)|9|15|Núcleo do evento Spider-Verse; demais séries à parte.|verse1
hq-vision15|2015|11|Vision (2015)|1|12|Referência temática a WandaVision.|wv
hq-cw2|2016|11|Civil War II|1|8|Evento central.|
hq-daredevil-born|1986|11|Daredevil (1964)|227|233|Arco Born Again.|dba1
hq-daredevil-man|1993|11|Daredevil: The Man Without Fear|1|5|Minissérie de origem.|dd1
hq-hawkeye12|2012|11|Hawkeye (2012)|1|5|Primeiro arco da série.|hawk
hq-msmarvel14|2014|11|Ms. Marvel (2014)|1|5|Primeiro arco de Kamala Khan.|msm
hq-wscomics|2005|11|Captain America (2004)|8|9|Parte do arco Winter Soldier; não representa o arco inteiro.|ca2
hq-marvels94|1994|11|Marvels|1|4|Visão retrospectiva da Terra-616.|
hq-history|2019|11|History of the Marvel Universe|1|6|Guia narrativo da história da Terra-616.|
hq-1602|2003|12|Marvel 1602|1|8|Realidade alternativa.|
hq-zombies|2005|12|Marvel Zombies|1|5|Realidade alternativa dos quadrinhos.|mz
hq-zombies2|2007|12|Marvel Zombies 2|1|5|Continuação.|
hq-whatif77|1977|12|What If? (1977)|1|47|Antologia de realidades; numeração regular do primeiro volume.|wi1
hq-spidergwen|2015|12|Spider-Gwen (2015, primeira série)|1|5|Terra-65; inspiração das animações.|verse2
hq-spiderlife|2019|12|Spider-Man: Life Story|1|6|Realidade alternativa.|
hq-ruins|1995|12|Ruins|1|2|Realidade alternativa.|
hq-noir|2008|12|Spider-Man Noir|1|4|Realidade alternativa; inspiração do personagem audiovisual.|noir
`.trim().split('\n').map(l=>l.split('|'));
const atlas11Links={};
for(const [id,year,group,name,start,end,note,related] of atlas11ComicRows){
 const a=+start,b=+end,g=+group, x={id,year:+year,group:g,title:name+' #'+a+(b===a?'':'–'+b),original:name,era:g===9?'Terra-1610':g===10?'Terra-6160':g===11?'Terra-616':g===12?'Realidade alternativa':g===8?'Continuidade animada':'Material associado ao MCU',note,platform:'HQ — catálogo, encadernado ou edição digital (verificar)',watchLink:atlas11Sources.comics,track:'comics',type:'HQ',episodes:b-a+1,issueStart:a,order:catalog.length,source:g===6||g===7?atlas11Sources.tie:atlas11Sources.comics};
 catalog.push(x);
 if(related)(atlas11Links[related]??=[]).push({id,kind:g===7?'Adaptação / recapitulação':g===6||g===8?'Complemento oficial':'Inspiração / leitura opcional'});
}
// Real issue labels for old multi-issue entries, preserving ordinal reward IDs.
const atlasOldIssueStarts={'hq-galactus':48,'hq-dofp':141,'hq-newx':114};
for(const [id,start] of Object.entries(atlasOldIssueStarts))catalog.find(x=>x.id===id).issueStart=start;
for(const x of catalog.filter(x=>x.track==='comics'&&!x.issueStart)){const m=x.title.match(/#(\d+)/);if(m)x.issueStart=+m[1]}
function atlasIssueNumber(x,unit){return x?.track==='comics'&&Number.isInteger(x.issueStart)?x.issueStart+unit-1:unit}
const atlas11ExistingReads={
 ca1:['hq-cap1'],ff6:['hq-ff1','hq-galactus'],im1:['hq-tos39'],im3:['hq-extremis','hq-iron128'],x1:['hq-x1'],xdo:['hq-dofp'],ca3:['hq-cw'],av3:['hq-ig','hq-thanosquest'],av4:['hq-ig','hq-iw','hq-ic'],doom:['hq-sw84','hq-sw15','hq-ff5'],sm3:['hq-af15','hq-asm50','hq-spiderverse'],dd1:['hq-dd1'],verse1:['hq-af15','hq-ultfallout','hq-ultmiles'],verse2:['hq-spiderverse'],x971:['hq-x1','hq-gsx1'],hulkv:['hq-wolverine82'],gotg1:['hq-annihilation'],wi1:['hq-whatif77']
};
for(const [id,related] of Object.entries(atlas11ExistingReads))for(const r of related)if(!atlas11Links[id]?.some(l=>l.id===r))(atlas11Links[id]??=[]).push({id:r,kind:'Inspiração / leitura opcional'});
const atlas11WatchLinks={
 sm3:[['r1','r2','r3','w1','w2'],'Contexto importante'],dw:[['xfirst','x1','x2','x3','xdo','xapo','xdark','xorig','wol2','dead1','dead2','logan','blade1','dd03','elektra','ff05','ff07'],'Contexto / referências (opcional)'],
 dba1:[['dd1','dd2','def','dd3','pun1','pun2','echo'],'Contexto recomendado'],dba2:[['dba1'],'Temporada anterior'],punlast:[['pun1','pun2','dba2'],'Contexto recomendado'],vision:[['wv','agatha'],'Contexto recomendado'],ironheart:[['bp2'],'Contexto recomendado'],agatha:[['wv'],'Contexto recomendado'],marvels:[['cm','wv','msm'],'Contexto recomendado'],ds2:[['wv','ds1'],'Contexto recomendado'],echo:[['hawk','dd1','dd3'],'Contexto recomendado'],gotg3:[['gotg1','gotg2','hol'],'Contexto recomendado'],mz:[['wi1'],'Contexto: episódio 5 da T1 de What If...?'],x971:[['xa1','xa2','xa3','xa4','xa5'],'Continuação direta'],x972:[['x971'],'Temporada anterior'],verse2:[['verse1'],'Filme anterior'],within:[['verse1'],'Contexto recomendado'],phulk:[['hq-planet'],'Inspiração dos quadrinhos'],yfns:[['hq-yfns'],'Prelúdio opcional'],av2:[['av1','ca2','im3'],'Contexto recomendado'],av3:[['ca3','thor3','gotg2'],'Contexto recomendado'],av4:[['av3','ant2','cm'],'Contexto recomendado'],doom:[['av4','loki2','ff6','thunder','dw'],'Contexto recomendado (sem afirmar exigência)'],
 sp94:[['xa1','xa2'],'Conexão animada: crossover na 2ª temporada'],unitedc:[['unitedh'],'Mesmo ciclo de especiais Heroes United'],
 leg24:[['leg23'],'Outra produção LEGO (opcional)'],leg25:[['leg24'],'Outra produção LEGO (opcional)']
};
for(const [id,[related,kind]] of Object.entries(atlas11WatchLinks))for(const r of related)if(!atlas11Links[id]?.some(l=>l.id===r))(atlas11Links[id]??=[]).unshift({id:r,kind});
for(const [id,links] of Object.entries(atlas11Links))for(const link of links){if(catalog.find(x=>x.id===link.id)?.track==='comics'&&catalog.find(x=>x.id===id)?.track!=='comics'){const list=atlas11Links[link.id]??=[];if(!list.some(l=>l.id===id))list.push({id,kind:'Obra audiovisual relacionada'})}}
// Reading order is a curator's route within a universe, not a universal fiction timeline.
const atlas11ComicRoutes=[
 ['all','Todas as leituras'],['616','Terra-616 / história editorial'],['mcu','MCU: prelúdios e complementos'],['recap','MCU: adaptações e recapitulações'],['1610','Ultimate original · Terra-1610'],['6160','Ultimate moderno · Terra-6160'],['animated','Quadrinhos das animações'],['alternate','Realidades alternativas']
];
function atlas11ComicCategory(x){return x.group===6?'mcu':x.group===7?'recap':x.group===8?'animated':x.group===9?'1610':x.group===10?'6160':x.group===12?'alternate':'616'}
const atlas11AnimationRoutes=[
 ['all','Todas as animações'],
 ['90','Clássicos dos anos 90 e X-Men ’97'],
 ['avengers','Vingadores, Ultimate Spider-Man e Hulk (2012–)'],
 ['emh','Earth’s Mightiest Heroes'],
 ['heroes','Marvel Animated Features: filmes Lionsgate'],
 ['heroesunited','Heroes United'],
 ['superhero','Spidey, Homem de Ferro e amigos'],
 ['anime','Marvel Anime'],
 ['lego','LEGO Marvel'],['rising','Marvel Rising'],
 ['verse','Aranhaverso'],['big','Operação Big Hero']
];
const atlas11AnimationOrder={
 '90':['xa1','xa2','xa3','xa4','xa5','im94','ff94a','sp94','hulka96','x971','x972'],
 avengers:['ultsp','ava','smash','gotga'],
 emh:['aemh'],heroes:['ua','ua2','invim','dsa','next','hulkv','phulk','thora'],
 heroesunited:['unitedh','unitedc'],superhero:['spidey','imfriends','spideyteam','spideyh'],
 anime:['animeim','animew','animex','animeb'],lego:catalog.filter(x=>x.track==='lego').map(x=>x.id),rising:catalog.filter(x=>x.track==='rising').map(x=>x.id),
 verse:['ham','verse1','within','verse2'],big:['bh6','bayreturns','bh6tv','baydream','chibi','baymaxand','baymaxmochi','baymax']
};
// Stage by series within alternate universes, with crossover positions explained rather than claimed.
const atlas11MCUOrder=['eyes','ca1','act1','act2','acshot','cm','im1','im2','hulk','hammer','thor1','consult','av1','item47','aos1','thor2','im3','hail','ca2','aos2','gotg1','groot1','gotg2','groot2','dd1','jj1','av2','aos3','whih1','ant1','dd2','lc1','if1','def','whih2','ca3','aos4','slingshot','inh','bw','bp1','sm1','pun1','ds1','jj2','lc2','if2','dd3','thor3','aos5','cd1','run1','pun2','jj3','ant2','av3','cd2','run2','av4','run3','aos6','aos7','loki1','wi1','wv','sc','fws','petertodo','sm2','bugle','et','sm3','ds2','hawk','moon','bp2','echo','sh','msm','thor4','ironheart','wolf','hol','ant3','gotg3','si','marvels','loki2','wi2','dw','agatha','wi3','yfns','mz','dba1','ca4','thunder','ff6','wonder','dba2','punlast','vision','sm4','doom'];
function atlas11Ordered(items,ids){const map=new Map(items.map(x=>[x.id,x]));const ordered=ids.map(id=>map.get(id)).filter(Boolean);const seen=new Set(ordered.map(x=>x.id));return [...ordered,...items.filter(x=>!seen.has(x.id))]}

