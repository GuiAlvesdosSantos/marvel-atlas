// Independent catalog additions and campaign definitions. All artwork is original CSS.
// Stable IDs are preserved so existing account progress continues to work.
const franchiseAtlas={
 id:'marvel',name:'Marvel',label:'Marvel Atlas',
 catalogs:[{id:'screen',name:'Cinema e TV'},{id:'comics',name:'HQs · Leituras essenciais'}],
 campaigns:[]
};
const comicCatalog=[
 ['hq-marvel1',1939,0,'Marvel Comics (1939) #1',1,'Início histórico da editora Timely, antecessora da Marvel.','https://share.marvel.com/comics/series'],
 ['hq-cap1',1941,0,'Captain America Comics (1941) #1',1,'Primeira edição da revista do Capitão América.','https://share.marvel.com/comics/series'],
 ['hq-ff1',1961,1,'Fantastic Four (1961) #1',1,'A origem do Quarteto Fantástico.','https://share.marvel.com/comics/discover/27/fantastic-four-must-reads'],
 ['hq-ff5',1962,1,'Fantastic Four (1961) #5',1,'Estreia do Doutor Destino.','https://share.marvel.com/comics/discover/27/fantastic-four-must-reads'],
 ['hq-af15',1962,1,'Amazing Fantasy (1962) #15',1,'A primeira história do Homem-Aranha.','https://share.marvel.com/comics/discover/2521/10-issues-for-new-spider-man-readers'],
 ['hq-x1',1963,1,'X-Men (1963) #1',1,'A formação original dos X-Men.','https://share.marvel.com/comics/discover/2361/celebrate-60-years-of-the-x-men'],
 ['hq-av1',1963,1,'Avengers (1963) #1',1,'A reunião original dos Vingadores.','https://share.marvel.com/comics/series'],
 ['hq-dd1',1964,1,'Daredevil (1964) #1',1,'Origem de Matt Murdock.','https://share.marvel.com/comics/discover/2479/foggy-nelson'],
 ['hq-galactus',1966,1,'Fantastic Four (1961) #48–50',3,'A trilogia de Galactus.','https://share.marvel.com/comics/discover/2511/the-heralds-of-galactus'],
 ['hq-asm50',1967,1,'The Amazing Spider-Man (1963) #50',1,'Spider-Man No More!','https://share.marvel.com/comics/discover/2521/10-issues-for-new-spider-man-readers'],
 ['hq-gsx1',1975,2,'Giant-Size X-Men (1975) #1',1,'Uma nova formação dos mutantes.','https://share.marvel.com/comics/discover/2361/celebrate-60-years-of-the-x-men'],
 ['hq-dofp',1981,2,'X-Men (1963) #141–142',2,'Days of Future Past.','https://share.marvel.com/comics/discover/1188/start-here-x-men'],
 ['hq-sw84',1984,2,'Secret Wars (1984) #1–12',12,'Minissérie original; apenas a série central.','https://share.marvel.com/comics/discover/690/al-ewings-recommended-reads'],
 ['hq-ig',1991,3,'Infinity Gauntlet (1991) #1–6',6,'Minissérie central da Manopla do Infinito.','https://share.marvel.com/comics/discover/787/infinity-trilogy'],
 ['hq-x1991',1991,3,'X-Men (1991) #1',1,'O início da série de 1991.','https://share.marvel.com/comics/discover/2361/celebrate-60-years-of-the-x-men'],
 ['hq-iw',1992,3,'Infinity War (1992) #1–6',6,'Segunda minissérie da trilogia do Infinito.','https://share.marvel.com/comics/discover/787/infinity-trilogy'],
 ['hq-ic',1993,3,'Infinity Crusade (1993) #1–6',6,'Terceira minissérie da trilogia do Infinito.','https://share.marvel.com/comics/discover/787/infinity-trilogy'],
 ['hq-newx',2001,4,'New X-Men (2001) #114–116',3,'E Is for Extinction, arco inicial.','https://share.marvel.com/comics/discover/2361/celebrate-60-years-of-the-x-men'],
 ['hq-hom',2005,4,'House of M (2005) #1–8',8,'Minissérie central de Dinastia M, sem os tie-ins.','https://share.marvel.com/comics/series'],
 ['hq-cw',2006,4,'Civil War (2006) #1–7',7,'Minissérie central de Guerra Civil, sem os tie-ins.','https://share.marvel.com/comics/series'],
 ['hq-sw15',2015,5,'Secret Wars (2015) #1–9',9,'Minissérie central de 2015, sem os tie-ins.','https://share.marvel.com/comics/discover/508/secret-wars'],
 ['hq-hox',2019,5,'House of X (2019) #1',1,'O início da era de Krakoa.','https://share.marvel.com/comics/discover/2361/celebrate-60-years-of-the-x-men']
];
const comicTrack=['comics','HQs · Leituras essenciais','Uma seleção introdutória por lançamento, das primeiras revistas a grandes eventos. Não é uma lista completa de todos os quadrinhos.','HQ','#eabf60'];
tracks.push(comicTrack);trackMap.comics=comicTrack;
groups.comics=['Raízes da editora','Era de Prata','Revolução dos quadrinhos','Era dos grandes eventos','Nova geração','Multiverso moderno'];
for(const [id,year,group,title,issues,note,source] of comicCatalog)catalog.push({id,year,group,title,original:'',era:year.toString(),note,platform:'Revistas, encadernados ou catálogo oficial Marvel Comics (verificar disponibilidade)',watchLink:source,track:'comics',type:'HQ',episodes:issues,order:catalog.length});
franchiseAtlas.campaigns=[
 {id:'first',name:'Primeiro chamado',desc:'Conclua os três marcos das origens. A missão Peggy Carter acompanha as duas temporadas.',icon:'◆',color:'#e84b59',route:'mcu',ids:['eyes','ca1','acshot']},
 {id:'peggy',name:'Missões de Peggy Carter',desc:'Assista às duas temporadas após O Primeiro Vingador e antes do One-Shot na rota sugerida.',icon:'◎',color:'#e6a95d',route:'mcu',ids:['act1','act2']},
 {id:'assemble',name:'Reunir os heróis',desc:'Os primeiros filmes solo e a reunião dos Vingadores.',icon:'✦',color:'#fdab59',route:'mcu',ids:['im1','im2','hulk','thor1','av1']},
 {id:'raimi',name:'Nas teias',desc:'Complete a trilogia original do Homem-Aranha.',icon:'✸',color:'#eb5267',route:'raimi',ids:catalog.filter(x=>x.track==='raimi').map(x=>x.id)},
 {id:'mutants',name:'Gene mutante',desc:'Três capítulos iniciais da rota X-Men.',icon:'✕',color:'#f5bc55',route:'fox',ids:catalog.filter(x=>x.track==='fox').slice(0,3).map(x=>x.id)},
 {id:'origins',name:'O começo de tudo',desc:'Mergulhe nas primeiras páginas da história editorial.',icon:'▤',color:'#e4b861',route:'comics',ids:['hq-marvel1','hq-cap1','hq-ff1','hq-af15','hq-x1']},
 {id:'infinity',name:'Trilogia do Infinito',desc:'Leia as três minisséries centrais dos quadrinhos.',icon:'◎',color:'#b894ff',route:'comics',ids:['hq-ig','hq-iw','hq-ic']},
 {id:'reality',name:'Realidades em colisão',desc:'Dois grandes eventos dos quadrinhos.',icon:'◇',color:'#79bcfe',route:'comics',ids:['hq-sw84','hq-sw15']},
 {id:'lego',name:'Mundo em blocos',desc:'Comece pelas três primeiras aventuras LEGO catalogadas.',icon:'▦',color:'#ffba48',route:'lego',ids:catalog.filter(x=>x.track==='lego').slice(0,3).map(x=>x.id)}
];

// Edition 8: optional themed side campaigns, independent of the viewing order.
franchiseAtlas.campaigns.push(
 {id:'atlas8-iron',name:'Legado de armadura',desc:'Reúna os três filmes solo do Homem de Ferro.',icon:'⟐',color:'#ec9b64',route:'mcu',ids:['im1','im2','im3']},
 {id:'atlas8-space',name:'Patrulha cósmica',desc:'Complete a trilogia dos Guardiões da Galáxia.',icon:'✷',color:'#be9dff',route:'mcu',ids:['gotg1','gotg2','gotg3']},
 {id:'atlas8-assem',name:'A longa batalha',desc:'Percorra os quatro primeiros filmes dos Vingadores.',icon:'✦',color:'#78bfff',route:'mcu',ids:['av1','av2','av3','av4']},
 {id:'atlas8-magic',name:'Além do tempo',desc:'Explore os dois filmes do Doutor Estranho e as duas temporadas de Loki.',icon:'◎',color:'#73d2bd',route:'mcu',ids:['ds1','loki1','ds2','loki2']},
 {id:'atlas8-night',name:'Caçadores noturnos',desc:'Complete a trilogia de Blade.',icon:'◇',color:'#a199ed',route:'blade',ids:['blade1','blade2','blade3']},
 {id:'atlas8-symbiote',name:'Vínculo simbiótico',desc:'Complete os três filmes de Venom.',icon:'✧',color:'#c2cbdc',route:'sony',ids:['venom1','venom2','venom3']},
 {id:'atlas8-90',name:'Sábado de manhã',desc:'Reviva as cinco temporadas da série animada clássica dos X-Men.',icon:'✕',color:'#ffca73',route:'a90',ids:['xa1','xa2','xa3','xa4','xa5']}
);
