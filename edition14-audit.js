// Edition 14 — catalog audit, 01/01/2027. Append-only IDs, no storage migration.
const atlas14Disney={
 gotg:'https://www.disneyplus.com/pt-br/browse/entity-1c16b7e5-63d0-45cd-b090-07651b1f60df',
 spider:'https://www.disneyplus.com/en-br/browse/entity-133d6369-075f-44ab-ae24-d4781a291d3b',
 avengers:'https://www.disneyplus.com/browse/entity-1bf81500-d982-4709-83f3-ff32e03ad41c',
 spidey:'https://www.disneyplus.com/browse/entity-1354618d-0e62-457f-9737-87274b1f16b1',
 iron:'https://www.disneyplus.com/en-br/browse/entity-a8a601e3-01d3-47f0-b0d9-4bdec1ffd2ae'
};
const atlas14SpideyRef='https://en.wikipedia.org/wiki/List_of_Spidey_and_His_Amazing_Friends_episodes';
add('anim',3,`
gotgshorts1|2015|Curta|Guardiões da Galáxia: Origens · Curtas T1|Guardians of the Galaxy (Shorts)|Antes da série animada de 2015|Dez curtas de origem; não integram o MCU nem são os filmes I Am Groot.|Disney+ / verificar
gotgshorts2|2017|Curta|Guardiões da Galáxia · Curtas T2|Guardians of the Galaxy (Shorts)|Antes da segunda temporada da série animada|Seis curtas separados da série longa, incluindo o reencontro dos Guardiões.|Disney+ / verificar
avsecretshorts|2017|Curta|Vingadores: Guerras Secretas (Curtas)|Avengers: Secret Wars (Shorts)|Antes da T4 de Avengers Assemble|Seis capítulos introdutórios; a série longa está catalogada em Vingadores Unidos.|Disney+ / verificar
sporigins17|2017|Curta|Homem-Aranha: Origens (Curtas)|Spider-Man (Shorts)|Antes de Marvel's Spider-Man (2017)|Seis curtas de origem que introduzem a série animada.|Disney+ / verificar
meetspidey1|2021|Curta|Meet Spidey and His Amazing Friends · T1||Antes da T1 da série longa|Curtas introdutórios da continuidade Disney Jr.|Disney+ / Disney Jr. (verificar)
meetspidey2|2022|Curta|Meet Spidey and His Amazing Friends · T2||Antes / durante T2 da série longa|Curtas associados à segunda temporada.|Disney+ / Disney Jr. (verificar)
meetspidey3|2023|Curta|Meet Spidey and His Amazing Friends · T3||2023–2024|Curtas associados à terceira temporada, incluindo Web-Spinners e Dino-Webs.|Disney+ / Disney Jr. (verificar)
meetspidey4|2025|Curta|Meet Spidey and His Amazing Friends · T4||2025|Curtas associados às aventuras de piratas e Water-Webs.|Disney+ / Disney Jr. (verificar)
meetspidey5|2026|Curta|Meet Spidey and His Amazing Friends · T5||2026|Dez curtas identificados até 01/01/2027.|Disney+ / Disney Jr. (verificar)
meetiron|2025|Curta|Meet Iron Man and His Awesome Friends||2025–2026|Curtas separados da série principal; 20 episódios listados na Disney+ na data desta auditoria.|Disney+ / Disney Jr. (verificar)
whatthe|2009|Curta|Marvel Super Heroes: What The--?!||2009 em diante|Websérie oficial de paródias em stop-motion com figuras. Total ainda não auditado.|Marvel Entertainment / YouTube
mashup|2012|Curta|Marvel Mash-Up||Paródias independentes|Curtas humorísticos que reutilizam desenhos clássicos em novas dublagens; não são continuação canônica.|Disney XD / arquivo histórico
`);
add('extra',1,`
stanmutants|2002|Documentário|Stan Lee's Mutants, Monsters and Marvels|||Entrevista documental de Kevin Smith com Stan Lee sobre sua trajetória e a Marvel.|Sony Pictures / verificar
cap75|2016|Documentário|Marvel's Captain America: 75 Heroic Years|||Especial da ABC sobre a história editorial e audiovisual do Capitão América.|ABC / verificar
`);
add('immersive',0,`
marvel4d2010|2010|Especial|Marvel Super Heroes 4D||Experiência de atração|Filme animado 4D lançado no Madame Tussauds de Londres; variantes locais não catalogadas individualmente.|Atração histórica; não presumir streaming
marvel4d2021|2021|Especial|Marvel Universe 4D||Experiência de atração|Filme 4D posterior, exibido em atrações Madame Tussauds; disponibilidade varia por unidade.|Madame Tussauds / verificar
`);
const atlas14ById=id=>catalog.find(x=>x.id===id);
const atlas14Details=[
 ['gotgshorts1',10,atlas14Disney.gotg],['gotgshorts2',6,atlas14Disney.gotg],
 ['avsecretshorts',6,atlas14Disney.avengers],['sporigins17',6,atlas14Disney.spider],
 ['meetspidey1',11,atlas14Disney.spidey,atlas14SpideyRef],
 ['meetspidey2',10,atlas14Disney.spidey,atlas14SpideyRef],
 ['meetspidey3',11,atlas14Disney.spidey,atlas14SpideyRef],
 ['meetspidey4',10,atlas14Disney.spidey,atlas14SpideyRef],
 ['meetspidey5',10,atlas14Disney.spidey,atlas14SpideyRef],
 ['meetiron',20,atlas14Disney.iron],
 ['whatthe',null,'https://www.youtube.com/watch?v=m_W1_OWy3Pg'],
 ['mashup',null,null,'https://chipandco.com/wondercon-2012-marvel-television-panel-recap-68488/'],
 ['stanmutants',null,'https://www.sonypictures.com/movies/stanleesmutantsmonstersandmarvels'],
 ['cap75',null,'https://d23.com/a-to-z/marvels-captain-america-75-heroic-years-television/'],
 ['marvel4d2010',null,null,'https://www.kraftwerk.at/reference/marvel-universe-4d/'],
 ['marvel4d2021',null,'https://www.madametussauds.com/marvel-universe-4d/']
];
for(const [id,episodes,watchLink,source] of atlas14Details){
 const x=atlas14ById(id);if(episodes)x.episodes=episodes;if(watchLink)x.watchLink=watchLink;x.auditSource=source||watchLink;
}
// Historic shows: counts use original broadcast blocks, not reruns or separately cataloged edits.
const atlas14HulkRef='https://en.wikipedia.org/wiki/List_of_The_Incredible_Hulk_(1978_TV_series)_episodes';
for(const [id,total,source,note] of [
 ['spidey74',29,'https://pt.wikipedia.org/wiki/Spidey_Super_Stories','29 segmentos de The Electric Company; não a série CBS posterior.'],
 ['spider78',13,'https://en.wikipedia.org/wiki/The_Amazing_Spider-Man_(TV_series)','13 episódios regulares; o piloto de 1977 é uma entrada separada. Algumas remontagens estão em Extras e versões.'],
 ['hulktv1',10,atlas14HulkRef,'Dez episódios regulares; os dois filmes-piloto de 1977 são entradas separadas.'],
 ['hulktv2',22,atlas14HulkRef,'22 blocos de exibição original; algumas edições dividem Married em dois episódios e listam 23.'],
 ['hulktv3',23,atlas14HulkRef,'23 blocos de exibição original.'],
 ['hulktv4',18,atlas14HulkRef,'18 blocos de exibição original.'],
 ['hulktv5',7,atlas14HulkRef,'Sete episódios; os filmes de reunião posteriores têm registros separados.'],
 ['thing',26,'https://www.thetvdb.com/series/the-thing/allseasons/official','26 segmentos animados do Coisa, originalmente exibidos em 13 programas duplos.'],
 ['adventures',40,'https://en.wikipedia.org/wiki/Marvel_Super_Hero_Adventures','40 curtas distribuídos em quatro temporadas (2017–2020).'],
 ['whih1',5,'https://www.thetvdb.com/series/whih-newsfront','Cinco boletins ficcionais de 2015, antes de Homem-Formiga.'],
 ['whih2',5,'https://www.thetvdb.com/series/whih-newsfront','Cinco boletins ficcionais de 2016, antes de Guerra Civil.']
]){
 const x=atlas14ById(id);if(!x.episodes)x.episodes=total;x.auditSource=source;x.note=[x.note,note].filter(Boolean).join(' ');
}
atlas14ById('adventures').type='Curta';
atlas14ById('moon2').note='24 episódios oficialmente disponibilizados; a contagem não inclui material produzido mas não lançado oficialmente.';
atlas14ById('spidey').note='Série longa em andamento. Os curtas Meet Spidey são registros separados por temporada; a contagem da série longa será revista quando a temporada em curso terminar.';
atlas14ById('imfriends').note='Série longa em andamento. Os curtas Meet Iron Man estão separados; a contagem da série longa não é definitiva.';
// Links are recommendations within each animated continuity; never requirements for the MCU.
for(const [main,pre,kind] of [
 ['gotga','gotgshorts1','Prelúdio animado: antes da T1'],['gotga','gotgshorts2','Complemento: antes da T2'],
 ['ava','avsecretshorts','Prelúdio animado: antes da T4'],['sp17','sporigins17','Prelúdio animado: antes da série'],
 ['imfriends','meetiron','Curtas da mesma continuidade'],
 ...[1,2,3,4,5].map(n=>['spidey','meetspidey'+n,'Curtas associados à T'+n])
]){
 (atlas11Links[main]??=[]).push({id:pre,kind});(atlas11Links[pre]??=[]).push({id:main,kind:'Série animada relacionada'});
}
atlas11AnimationOrder.avengers=['ultsp','ava','avsecretshorts','smash','gotgshorts1','gotga','gotgshorts2'];
atlas11AnimationOrder.superhero=['meetspidey1','spidey','meetspidey2','meetspidey3','meetspidey4','meetspidey5','meetiron','imfriends','spideyteam','spideyh'];
atlas11AnimationRoutes.push(['spider17','Marvel’s Spider-Man (2017)'],['animatedshorts','Curtas animados e paródias']);
atlas11AnimationOrder.spider17=['sporigins17','sp17'];
atlas11AnimationOrder.animatedshorts=['whatthe','mashup','gotgshorts1','gotgshorts2','avsecretshorts','sporigins17','rocket','anta','adventures','funko','meetspidey1','meetspidey2','meetspidey3','meetspidey4','meetspidey5','meetiron'];
// Selected primary issues / central miniseries, not a claim to complete all tie-ins.
const atlas14ComicRows=`
hq-pym27|1962|Tales to Astonish (1959)|27|27|Introdução de Hank Pym.|ant1
hq-pym35|1962|Tales to Astonish (1959)|35|35|Estreia de Hank Pym como Homem-Formiga.|ant1
hq-wasp44|1963|Tales to Astonish (1959)|44|44|Primeira aparição de Janet van Dyne como Vespa.|ant2
hq-av4|1964|Avengers (1963)|4|4|Retorno do Capitão América na Era de Prata.|av1
hq-x4|1964|X-Men (1963)|4|4|Primeiras aparições de Feiticeira Escarlate e Mercúrio.|av2
hq-shield135|1965|Strange Tales (1951)|135|135|Introdução da S.H.I.E.L.D. nos quadrinhos.|aos1
hq-inhumans45|1965|Fantastic Four (1961)|45|47|Introdução da família real dos Inumanos; recorte inicial.|inh
hq-marvell12|1967|Marvel Super-Heroes (1967)|12|12|Estreia de Mar-Vell, Capitão Marvel original.|cm
hq-marvell13|1968|Marvel Super-Heroes (1967)|13|13|Primeira aparição de Carol Danvers.|cm
hq-guardians18|1969|Marvel Super-Heroes (1967)|18|18|Primeira equipe de Guardiões da Galáxia; ano de capa.|gotg1
hq-werewolfspot|1972|Marvel Spotlight (1971)|2|4|Primeiras histórias de Jack Russell, Lobisomem.|wolf
hq-ghostrider5|1972|Marvel Spotlight (1971)|5|5|Estreia do Motoqueiro Fantasma de Johnny Blaze.|gr1
hq-lukecage1|1972|Hero for Hire (1972)|1|1|Origem de Luke Cage.|lc1
hq-ironfist15|1974|Marvel Premiere (1972)|15|16|Primeiras histórias de Danny Rand.|if1
hq-moonknight32|1975|Werewolf by Night (1972)|32|33|Introdução do Cavaleiro da Lua.|moon
hq-carol1|1977|Ms. Marvel (1977)|1|1|Início da série solo de Carol Danvers.|cm
hq-elektra168|1981|Daredevil (1964)|168|168|Estreia de Elektra.|dd2
hq-deadpool98|1991|New Mutants (1983)|98|98|Primeira aparição de Deadpool.|dead1
hq-alias1|2001|Alias (2001)|1|5|Primeiro arco de Jessica Jones.|jj1
hq-runaways1|2003|Runaways (2003)|1|6|Primeiro arco dos Fugitivos.|run1
hq-gotg2008|2008|Guardians of the Galaxy (2008)|1|6|Primeiro arco da equipe moderna.|gotg1
hq-secretempire|2017|Secret Empire (2017)|0|10|Evento central; não inclui Omega nem tie-ins.|
hq-spidergeddon|2018|Spider-Geddon (2018)|0|5|Evento central; histórias complementares à parte.|verse2
hq-warrealms|2019|War of the Realms (2019)|1|6|Evento central, sem tie-ins.|thor4
hq-absolute-carnage|2019|Absolute Carnage (2019)|1|5|Evento central dos simbiontes.|venom2
hq-hox-continue|2019|House of X (2019)|2|6|Continuação da edição #1 já catalogada; intercalar com Powers of X.|
hq-powersx|2019|Powers of X (2019)|1|6|Ler intercalado com House of X; consulte a ordem indicada na fonte.|
hq-empyre|2020|Empyre (2020)|1|6|Evento central; prólogos e epílogos à parte.|
hq-kingblack|2020|King in Black (2020)|1|5|Evento central, sem tie-ins.|venom3
hq-devilsreign|2021|Devil's Reign (2021)|1|6|Evento central, sem tie-ins.|dba1
hq-deathstrange|2021|Death of Doctor Strange (2021)|1|5|Minissérie central.|
hq-judgmentday|2022|A.X.E.: Judgment Day (2022)|1|6|Evento central de Vingadores, X-Men e Eternos.|
hq-fallhouse|2024|Fall of the House of X (2024)|1|5|Minissérie do fim da era de Krakoa; ler em paralelo com Rise of the Powers of X.|
hq-risepowers|2024|Rise of the Powers of X (2024)|1|5|Minissérie paralela a Fall of the House of X.|
hq-bloodhunt|2024|Blood Hunt (2024)|1|5|Evento central de vampiros; sem tie-ins.|blade1
hq-doomworld|2025|One World Under Doom (2025)|1|9|Evento central; sequência editorial de Blood Hunt.|
`.trim().split('\n').map(l=>l.split('|'));
const atlas14ComicRefs={
 'hq-shield135':'https://www.youtube.com/watch?v=cM2qLuJjCDE',
 'hq-deadpool98':'https://share.marvel.com/comics/discover/448/deadpool',
 'hq-hox-continue':'https://share.marvel.com/comics/discover/1188/start-here-x-men',
 'hq-powersx':'https://share.marvel.com/comics/discover/1188/start-here-x-men',
 'hq-absolute-carnage':'https://share.marvel.com/comics/discover/1707/absolute-carnage',
 'hq-kingblack':'https://share.marvel.com/comics/discover/1956/knull',
 'hq-bloodhunt':'https://share.marvel.com/comics/discover/2447/blood-hunt',
 'hq-doomworld':'https://share.marvel.com/comics/discover/2493/one-world-under-doom',
 'hq-lukecage1':'https://share.marvel.com/comics/discover/1305/80th-anniversary-the-70s',
 'hq-ghostrider5':'https://share.marvel.com/comics/discover/1305/80th-anniversary-the-70s'
};
for(const [id,yr,name,first,last,note,related] of atlas14ComicRows){
 const a=+first,b=+last;
 const ref=atlas14ComicRefs[id]||atlas11Sources.comics;
 const x={id,year:+yr,group:11,track:'comics',type:'HQ',title:name+' #'+a+(a===b?'':'–'+b),original:name,era:'Terra-616 · ordem editorial',note,platform:'HQ — revista, encadernado ou edição digital (verificar)',watchLink:ref,episodes:b-a+1,issueStart:a,order:catalog.length};
 catalog.push(x);
 if(related&&atlas14ById(related)){
  (atlas11Links[related]??=[]).push({id,kind:'Inspiração / leitura opcional'});
  (atlas11Links[id]??=[]).push({id:related,kind:'Obra audiovisual relacionada'});
 }
}
for(const [id,other] of [['hq-hox','hq-hox-continue'],['hq-hox','hq-powersx'],['hq-hox-continue','hq-powersx'],['hq-fallhouse','hq-risepowers'],['hq-bloodhunt','hq-doomworld']]){
 (atlas11Links[id]??=[]).push({id:other,kind:'Leitura relacionada'});(atlas11Links[other]??=[]).push({id,kind:'Leitura relacionada'});
}

// The original #1 retains its ID; explicit alternating citation avoids a duplicate reading.
const atlas14KrakoaOrder='Ordem de leitura: House of X #1, Powers of X #1, House of X #2, Powers of X #2–3, House of X #3–4, Powers of X #4, House of X #5, Powers of X #5, House of X #6, Powers of X #6.';
for(const id of ['hq-hox','hq-hox-continue','hq-powersx']){
 const x=atlas14ById(id);x.note+=' '+atlas14KrakoaOrder;
 x.auditSource='https://crushingkrisis.com/definitive-guide-to-collecting-x-men-as-graphic-novels/x-men-the-age-of-krakoa-the-definitive-collecting-guide-reading-order/';
}
