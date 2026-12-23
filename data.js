// Catalog: titles, release dates, continuity and viewing order. Dates are original release years (some series are tracked per season).
const catalog=[];
const tracks=[
['mcu','MCU · Linha principal','A saga cinematográfica, Defensores e histórias da Marvel Studios.','MCU','#fa4258'],
['tv','Marvel Television','Séries associadas ao MCU, com posição ou cânone discutidos.','TV','#e6a95d'],
['fox','X-Men · Fox','Mutantes, Wolverine, duas linhas temporais e Deadpool.','X','#f4b94c'],
['raimi','Homem-Aranha · Raimi','A trilogia de Tobey Maguire.','SM','#e94f60'],
['webb','O Espetacular Homem-Aranha','Os filmes de Andrew Garfield.','ASM','#45a6f8'],
['sony','Universo Sony','Venom e outros personagens do universo de Homem-Aranha.','SSU','#b6b9c7'],
['verse','Aranhaverso','Miles Morales e os filmes animados de universos paralelos.','AV','#ca65e3'],
['ff','Quarteto Fantástico · Legado','As adaptações anteriores à Marvel Studios.','4','#52a9e4'],
['blade','Blade','Trilogia original e série derivada.','B','#a08de8'],
['other','Outros filmes e séries live-action','Adaptações independentes, clássicos e pilotos históricos.','LV','#99a8bd'],
['a90','Animações clássicas · Anos 90','Desenhos de X-Men, Homem-Aranha e outros heróis; inclui a continuação X-Men ’97.','90','#ec8e44'],
['anim','Animações · Outras continuidades','Das primeiras animações aos desenhos modernos e animes.','AN','#48c7bd'],
['lego','Marvel LEGO','Especiais e minisséries de LEGO, independentes do MCU.','LEGO','#ffbc43'],
['rising','Marvel Rising','Série de curtas e especiais das Guerreiras Secretas.','MR','#e479ad'],
['motion','Motion comics','Adaptações de quadrinhos em animação limitada.','MC','#a29de8'],
['imprint','Selos e adaptações relacionadas','Malibu, Icon e outras propriedades editoriais associadas.','EX','#93aebf'],
['extra','Extras e bastidores','Paródias oficiais, material promocional narrativo e documentários.','+','#909db0'],
['future','Próximas estreias','Títulos anunciados, ainda não lançados em 20/12/2026.','2027','#8799ae']
];
const trackMap=Object.fromEntries(tracks.map(t=>[t[0],t]));
const groups={
mcu:['Origens e primeiros Vingadores','Heróis se reúnem','A ameaça de Thanos','Depois do estalo','A Saga do Multiverso'],
tv:['S.H.I.E.L.D. e Peggy Carter','Outros ramos da Marvel Television'],
fox:['Linha original e reinício','Outros ramos dos mutantes'],
a90:['Universo animado clássico','Continuação X-Men ’97'],
anim:['Clássicos e novas gerações','Marvel Anime','Filmes animados','Animações contemporâneas'],
other:['Primeiras adaptações','Filmes independentes'],
extra:['Narrativa suplementar','Documentários e bastidores'],
imprint:['Malibu Comics','Icon Comics','Outras adaptações']
};
function add(track,group,lines){lines.trim().split('\n').filter(Boolean).forEach((line)=>{
 let [id,year,type,title,original='',era='',note='',platform='']=line.split('|');
 if(!id||!year||!type||!title) throw Error(line);
 catalog.push({id,year:+year,type,title,original,era,note,platform:platform||(track==='mcu'?'Disney+ / verificar':track==='future'?'Em breve':'Consultar catálogo'),track,group,order:catalog.length});
});}
add('mcu',0,`
eyes|2025|Animação|Olhos de Wakanda|Eyes of Wakanda|Antiguidade–século XIX|Antologia histórica da Terra principal.
ca1|2011|Filme|Capitão América: O Primeiro Vingador|Captain America: The First Avenger|1943–1945
acshot|2013|Curta|Marvel One-Shot: Agente Carter|Agent Carter|Após a guerra · posição discutida|Curta distinto da série. Na rota ampliada, sugerimos assistir depois das duas temporadas; sua posição exata diverge entre guias.
cm|2019|Filme|Capitã Marvel|Captain Marvel|1995
im1|2008|Filme|Homem de Ferro|Iron Man|2008
im2|2010|Filme|Homem de Ferro 2|Iron Man 2|2010
hulk|2008|Filme|O Incrível Hulk|The Incredible Hulk|2010
hammer|2011|Curta|Marvel One-Shot: Uma Coisa Engraçada Aconteceu no Caminho para o Martelo de Thor|A Funny Thing Happened on the Way to Thor’s Hammer|2010
thor1|2011|Filme|Thor||2010
consult|2011|Curta|Marvel One-Shot: O Consultor|The Consultant|2010
av1|2012|Filme|Os Vingadores|The Avengers|2012
item47|2012|Curta|Marvel One-Shot: Item 47|Item 47|2012
`);
add('mcu',1,`
thor2|2013|Filme|Thor: O Mundo Sombrio|Thor: The Dark World|2013
im3|2013|Filme|Homem de Ferro 3|Iron Man 3|2013
hail|2014|Curta|Marvel One-Shot: Todos Saúdem o Rei|All Hail the King|2014
ca2|2014|Filme|Capitão América: O Soldado Invernal|Captain America: The Winter Soldier|2014
gotg1|2014|Filme|Guardiões da Galáxia|Guardians of the Galaxy|2014
gotg2|2017|Filme|Guardiões da Galáxia Vol. 2|Guardians of the Galaxy Vol. 2|2014
groot1|2022|Animação|Eu Sou Groot · T1|I Am Groot|2014|O primeiro curta antecede parte de Vol. 2.
groot2|2023|Animação|Eu Sou Groot · T2|I Am Groot|2014
dd1|2015|Série|Demolidor · T1|Daredevil|2014–2015|Saga dos Defensores.
jj1|2015|Série|Jessica Jones · T1||2015
av2|2015|Filme|Vingadores: Era de Ultron|Avengers: Age of Ultron|2015
ant1|2015|Filme|Homem-Formiga|Ant-Man|2015
dd2|2016|Série|Demolidor · T2|Daredevil|2015–2016
lc1|2016|Série|Luke Cage · T1||2015–2016
if1|2017|Série|Punho de Ferro · T1|Iron Fist|2016
def|2017|Série|Os Defensores|The Defenders|2016
`);
add('mcu',2,`
ca3|2016|Filme|Capitão América: Guerra Civil|Captain America: Civil War|2016
bw|2021|Filme|Viúva Negra|Black Widow|2016|A cena pós-créditos dá spoiler de Ultimato.
bp1|2018|Filme|Pantera Negra|Black Panther|2016
sm1|2017|Filme|Homem-Aranha: De Volta ao Lar|Spider-Man: Homecoming|2016||Direitos Sony: verificar
pun1|2017|Série|O Justiceiro · T1|The Punisher|2016
ds1|2016|Filme|Doutor Estranho|Doctor Strange|2016–2017
jj2|2018|Série|Jessica Jones · T2||2017
lc2|2018|Série|Luke Cage · T2||2017
if2|2018|Série|Punho de Ferro · T2|Iron Fist|2017
dd3|2018|Série|Demolidor · T3|Daredevil|2017
thor3|2017|Filme|Thor: Ragnarok||2017
pun2|2019|Série|O Justiceiro · T2|The Punisher|2018
jj3|2019|Série|Jessica Jones · T3||2018
ant2|2018|Filme|Homem-Formiga e a Vespa|Ant-Man and the Wasp|2018
av3|2018|Filme|Vingadores: Guerra Infinita|Avengers: Infinity War|2018
av4|2019|Filme|Vingadores: Ultimato|Avengers: Endgame|2018 / 2023
`);
add('mcu',3,`
loki1|2021|Série|Loki · T1||Fora do tempo|Siga após Ultimato, não em 2012.
wi1|2021|Animação|What If...? · T1||Realidades alternativas|Antologia do multiverso.
mz|2025|Animação|Marvel Zumbis|Marvel Zombies|Realidade alternativa|Após o episódio dos zumbis de What If...?.
wv|2021|Série|WandaVision||2023
sc|2021|Filme|Shang-Chi e a Lenda dos Dez Anéis|Shang-Chi and the Legend of the Ten Rings|2024
fws|2021|Série|Falcão e o Soldado Invernal|The Falcon and the Winter Soldier|2024
sm2|2019|Filme|Homem-Aranha: Longe de Casa|Spider-Man: Far From Home|2024||Direitos Sony: verificar
et|2021|Filme|Eternos|Eternals|2024|Inclui eventos antigos.
sm3|2021|Filme|Homem-Aranha: Sem Volta para Casa|Spider-Man: No Way Home|2024|Recomendo concluir as trilogias Raimi e Webb antes. Venom 1–2 ajuda.||Direitos Sony: verificar
ds2|2022|Filme|Doutor Estranho no Multiverso da Loucura|Doctor Strange in the Multiverse of Madness|2024
hawk|2021|Série|Gavião Arqueiro|Hawkeye|Dez. 2024
moon|2022|Série|Cavaleiro da Lua|Moon Knight|2025
bp2|2022|Filme|Pantera Negra: Wakanda Para Sempre|Black Panther: Wakanda Forever|2025
echo|2024|Série|Eco|Echo|2025
sh|2022|Série|Mulher-Hulk: Defensora de Heróis|She-Hulk: Attorney at Law|2025
msm|2022|Série|Ms. Marvel||2025
thor4|2022|Filme|Thor: Amor e Trovão|Thor: Love and Thunder|2025
ironheart|2025|Série|Coração de Ferro|Ironheart|Após Wakanda Para Sempre
wolf|2022|Especial|Lobisomem na Noite|Werewolf by Night|Posição aproximada
hol|2022|Especial|Guardiões da Galáxia: Especial de Festas|The Guardians of the Galaxy Holiday Special|Natal de 2025
ant3|2023|Filme|Homem-Formiga e a Vespa: Quantumania|Ant-Man and the Wasp: Quantumania|Após Ultimato
gotg3|2023|Filme|Guardiões da Galáxia Vol. 3|Guardians of the Galaxy Vol. 3|Após especial de festas
si|2023|Série|Invasão Secreta|Secret Invasion|Após Ultimato
marvels|2023|Filme|As Marvels|The Marvels|Após Ms. Marvel
`);
add('mcu',4,`
loki2|2023|Série|Loki · T2||Fora do tempo
wi2|2023|Animação|What If...? · T2||Realidades alternativas
dw|2024|Filme|Deadpool & Wolverine||Multiverso|Assista à saga Fox, Blade, Demolidor (2003), Elektra e Quarteto legado antes.
agatha|2024|Série|Agatha Desde Sempre|Agatha All Along|Após WandaVision
wi3|2024|Animação|What If...? · T3||Realidades alternativas
dba1|2025|Série|Demolidor: Renascido · T1|Daredevil: Born Again|Após Eco
ca4|2025|Filme|Capitão América: Admirável Mundo Novo|Captain America: Brave New World|Após Falcão e o Soldado Invernal
thunder|2025|Filme|Thunderbolts*||Após Admirável Mundo Novo
ff6|2025|Filme|Quarteto Fantástico: Primeiros Passos|The Fantastic Four: First Steps|Anos 1960 · Terra alternativa|Posição narrativa multiversal, não é a Terra principal.
wonder|2026|Série|Magnum|Wonder Man|Após Thunderbolts*|Título original: Wonder Man.
dba2|2026|Série|Demolidor: Renascido · T2|Daredevil: Born Again|Após T1
punlast|2026|Especial|O Justiceiro: One Last Kill|The Punisher: One Last Kill|Após Renascido T2
vision|2026|Série|VisionQuest||Após Agatha Desde Sempre
sm4|2026|Filme|Homem-Aranha: Um Novo Dia|Spider-Man: Brand New Day|Após Sem Volta para Casa|Posição final provisória.||Direitos Sony: verificar
doom|2026|Filme|Vingadores: Doomsday|Avengers: Doomsday|Saga do Multiverso|Estreia em dezembro de 2026; posição provisória.||Cinema / verificar
`);
add('tv',0,`
act1|2015|Série|Agente Carter · T1|Agent Carter|1946|Assista após O Primeiro Vingador (8 episódios); depois, T2.|Disney+ / verificar
act2|2016|Série|Agente Carter · T2|Agent Carter|1947|10 episódios. Na rota ampliada, siga pelo One-Shot antes de Capitã Marvel.|Disney+ / verificar
aos1|2013|Série|Agentes da S.H.I.E.L.D. · T1|Agents of S.H.I.E.L.D.|2013–2014|Após Vingadores; ep. 1–7 antes de Thor 2, 8–16 antes de Soldado Invernal, 17–22 depois.
aos2|2014|Série|Agentes da S.H.I.E.L.D. · T2|Agents of S.H.I.E.L.D.|2014–2015|Ep. 1–19 antes de Era de Ultron; 20–22 depois.
aos3|2015|Série|Agentes da S.H.I.E.L.D. · T3|Agents of S.H.I.E.L.D.|2015–2016|Ep. 1–19 antes de Guerra Civil; 20–22 depois.
aos4|2016|Série|Agentes da S.H.I.E.L.D. · T4|Agents of S.H.I.E.L.D.|2016–2017|Depois de Guerra Civil; Slingshot após ep. 8.
slingshot|2016|Curta|Agents of S.H.I.E.L.D.: Slingshot||2016–2017|Assista aos seis capítulos após o episódio 8 da T4.
aos5|2017|Série|Agentes da S.H.I.E.L.D. · T5|Agents of S.H.I.E.L.D.|2017–2018|Próxima a Guerra Infinita; cronologia discutida.
aos6|2019|Série|Agentes da S.H.I.E.L.D. · T6|Agents of S.H.I.E.L.D.|Após T5|Divulgação oficial no MCU incerta.
aos7|2020|Série|Agentes da S.H.I.E.L.D. · T7|Agents of S.H.I.E.L.D.|Viagens no tempo
`);
add('tv',1,`
inh|2017|Série|Inumanos|Inhumans|2017|Ligação com MCU discutida.
cd1|2018|Série|Manto e Adaga · T1|Cloak & Dagger|2017
cd2|2019|Série|Manto e Adaga · T2|Cloak & Dagger|2018
run1|2017|Série|Fugitivos · T1|Runaways|2017
run2|2018|Série|Fugitivos · T2|Runaways|2018
run3|2019|Série|Fugitivos · T3|Runaways|Após Manto e Adaga T2|Crossover.
hel|2020|Série|Helstrom||Independente|Não é tratado como parte da linha principal.
`);
add('fox',0,`
xfirst|2011|Filme|X-Men: Primeira Classe|X-Men: First Class|1962
xorig|2009|Filme|X-Men Origens: Wolverine|X-Men Origins: Wolverine|1979 (maior parte)
x1|2000|Filme|X-Men: O Filme|X-Men
x2|2003|Filme|X-Men 2|X2
x3|2006|Filme|X-Men: O Confronto Final|X-Men: The Last Stand
wol2|2013|Filme|Wolverine: Imortal|The Wolverine
xdo|2014|Filme|X-Men: Dias de um Futuro Esquecido|X-Men: Days of Future Past|1973 / futuro|Cria a linha alterada; veja depois da trilogia original.
xapo|2016|Filme|X-Men: Apocalipse|X-Men: Apocalypse|1983
xdark|2019|Filme|X-Men: Fênix Negra|Dark Phoenix|1992
dead1|2016|Filme|Deadpool||2016
deadshort|2017|Curta|Deadpool: No Good Deed||Antes de Deadpool 2
dead2|2018|Filme|Deadpool 2
newmut|2020|Filme|Os Novos Mutantes|The New Mutants|Indeterminado
logan|2017|Filme|Logan||2029|Veja antes de Deadpool & Wolverine para contexto, apesar da data futura.
`);
add('fox',1,`
legion1|2017|Série|Legião · T1|Legion
legion2|2018|Série|Legião · T2|Legion
legion3|2019|Série|Legião · T3|Legion
gift1|2017|Série|The Gifted · T1
gift2|2018|Série|The Gifted · T2
`);
add('raimi',0,`
r1|2002|Filme|Homem-Aranha|Spider-Man
r2|2004|Filme|Homem-Aranha 2|Spider-Man 2
r3|2007|Filme|Homem-Aranha 3|Spider-Man 3
`);
add('webb',0,`
w1|2012|Filme|O Espetacular Homem-Aranha|The Amazing Spider-Man
w2|2014|Filme|O Espetacular Homem-Aranha 2: A Ameaça de Electro|The Amazing Spider-Man 2
`);
add('sony',0,`
venom1|2018|Filme|Venom
venom2|2021|Filme|Venom: Tempo de Carnificina|Venom: Let There Be Carnage
morbius|2022|Filme|Morbius
madame|2024|Filme|Madame Teia|Madame Web|2003|Independente; veja antes se quiser cronologia interna.
venom3|2024|Filme|Venom: A Última Rodada|Venom: The Last Dance
kraven|2024|Filme|Kraven: O Caçador|Kraven the Hunter
noir|2026|Série|Spider-Noir||Anos 1930 · realidade própria|Versões em cores e preto e branco.||Prime Video / verificar
`);
add('verse',0,`
ham|2019|Curta|Spider-Ham: Caught in a Ham||Antes de Aranhaverso
verse1|2018|Filme animado|Homem-Aranha no Aranhaverso|Spider-Man: Into the Spider-Verse
within|2023|Curta|The Spider Within: A Spider-Verse Story||Entre filmes
verse2|2023|Filme animado|Homem-Aranha: Através do Aranhaverso|Spider-Man: Across the Spider-Verse
`);
add('ff',0,`
ff94|1994|Filme|O Quarteto Fantástico|The Fantastic Four||Produção completa nunca lançada oficialmente; curiosidade histórica.||Não lançado oficialmente
ff05|2005|Filme|Quarteto Fantástico|Fantastic Four
ff07|2007|Filme|Quarteto Fantástico e o Surfista Prateado|Fantastic Four: Rise of the Silver Surfer
ff15|2015|Filme|Quarteto Fantástico|Fantastic Four||Reinício independente.
`);
add('blade',0,`
blade1|1998|Filme|Blade: O Caçador de Vampiros|Blade
blade2|2002|Filme|Blade II
blade3|2004|Filme|Blade: Trinity
bladetv|2006|Série|Blade: A Série|Blade: The Series
`);
add('other',0,`
cap44|1944|Série|Captain America (serial de cinema)||15 capítulos
spidey74|1974|Série|Spidey Super Stories
spider77|1977|Filme|Spider-Man (piloto de TV)||Antes da série de 1978.
spider78|1978|Série|The Amazing Spider-Man (CBS)||1978–1979|Inclui os episódios que foram remontados em filmes internacionais.
hulk77|1977|Filme|The Incredible Hulk (piloto)
hulkreturn77|1977|Filme|Return of the Incredible Hulk
hulktv1|1978|Série|O Incrível Hulk · T1|The Incredible Hulk
hulktv2|1978|Série|O Incrível Hulk · T2|The Incredible Hulk
hulktv3|1979|Série|O Incrível Hulk · T3|The Incredible Hulk
hulktv4|1980|Série|O Incrível Hulk · T4|The Incredible Hulk
hulktv5|1981|Série|O Incrível Hulk · T5|The Incredible Hulk
hulk88|1988|Filme|O Retorno do Incrível Hulk|The Incredible Hulk Returns
hulk89|1989|Filme|O Julgamento do Incrível Hulk|The Trial of the Incredible Hulk
hulk90|1990|Filme|A Morte do Incrível Hulk|The Death of the Incredible Hulk
toeis1|1978|Série|Homem-Aranha Japonês (Toei)|Spider-Man
toeishort|1978|Curta|Spider-Man (filme Toei)||Entre episódios 10 e 11.
dr78|1978|Filme|Dr. Strange
ca79|1979|Filme|Captain America
ca79b|1979|Filme|Captain America II: Death Too Soon
how|1986|Filme|Howard, o Super-Herói|Howard the Duck
p89|1989|Filme|O Justiceiro|The Punisher
ca90|1990|Filme|Capitão América|Captain America
power|1991|Especial|Power Pack||Piloto de TV
genx|1996|Filme|Generation X||Piloto de TV
nick98|1998|Filme|Nick Fury: Agent of S.H.I.E.L.D.
mutant|2001|Série|Mutant X
`);
add('other',1,`
dd03|2003|Filme|Demolidor: O Homem Sem Medo|Daredevil
hulk03|2003|Filme|Hulk
p04|2004|Filme|O Justiceiro|The Punisher
elektra|2005|Filme|Elektra||Ligado a Demolidor (2003).
manthing|2005|Filme|O Homem-Coisa|Man-Thing
gr1|2007|Filme|Motoqueiro Fantasma|Ghost Rider
p08|2008|Filme|Justiceiro: Em Zona de Guerra|Punisher: War Zone
gr2|2012|Filme|Motoqueiro Fantasma: Espírito de Vingança|Ghost Rider: Spirit of Vengeance
`);
add('a90',0,`
pryde|1989|Especial|Pryde of the X-Men||Piloto não relacionado à série de 1992.
xa1|1992|Animação|X-Men: A Série Animada · T1|X-Men: The Animated Series
xa2|1993|Animação|X-Men: A Série Animada · T2|X-Men: The Animated Series
xa3|1994|Animação|X-Men: A Série Animada · T3|X-Men: The Animated Series
xa4|1995|Animação|X-Men: A Série Animada · T4|X-Men: The Animated Series
xa5|1996|Animação|X-Men: A Série Animada · T5|X-Men: The Animated Series
sp94|1994|Animação|Homem-Aranha: A Série Animada|Spider-Man
im94|1994|Animação|Homem de Ferro|Iron Man
ff94a|1994|Animação|Quarteto Fantástico|Fantastic Four
hulka96|1996|Animação|O Incrível Hulk|The Incredible Hulk
surf98|1998|Animação|Surfista Prateado|Silver Surfer
spun|1999|Animação|Homem-Aranha Sem Limites|Spider-Man Unlimited
avut|1999|Animação|Os Vingadores: Unidos|The Avengers: United They Stand
`);
add('a90',1,`
x971|2024|Animação|X-Men ’97 · T1||1997|Continuação direta da série de 1992.
x972|2026|Animação|X-Men ’97 · T2||Após T1
`);
add('anim',0,`
ms66|1966|Animação|The Marvel Super Heroes||Inclui Capitão América, Hulk, Homem de Ferro, Thor e Namor.
ff67|1967|Animação|Quarteto Fantástico|Fantastic Four
sp67|1967|Animação|Homem-Aranha|Spider-Man
ff78|1978|Animação|The New Fantastic Four
thing|1979|Animação|The Thing (segmentos de Fred and Barney Meet the Thing)
spwoman|1979|Animação|Mulher-Aranha|Spider-Woman
spfriends|1981|Animação|Homem-Aranha e Seus Incríveis Amigos|Spider-Man and His Amazing Friends
sp81|1981|Animação|Homem-Aranha|Spider-Man
hulka82|1982|Animação|O Incrível Hulk|The Incredible Hulk
solar|1992|Especial|Solarman||Piloto
xevo|2000|Animação|X-Men: Evolution
spmtv|2003|Animação|Homem-Aranha: A Nova Série Animada|Spider-Man: The New Animated Series||Inspirada pelo filme de 2002.
ffwg|2006|Animação|Quarteto Fantástico: Os Maiores Heróis da Terra|Fantastic Four: World's Greatest Heroes
spec|2008|Animação|O Espetacular Homem-Aranha|The Spectacular Spider-Man
wolx|2009|Animação|Wolverine e os X-Men|Wolverine and the X-Men
imaa|2009|Animação|Homem de Ferro: A Nova Série Animada|Iron Man: Armored Adventures
squad|2009|Animação|Esquadrão de Heróis|The Super Hero Squad Show
aemh|2010|Animação|Os Vingadores: Os Super-Heróis Mais Poderosos da Terra|The Avengers: Earth's Mightiest Heroes||Inclui a microssérie de abertura.
ultsp|2012|Animação|Ultimate Homem-Aranha|Ultimate Spider-Man
ava|2013|Animação|Os Vingadores Unidos|Avengers Assemble
smash|2013|Animação|Hulk e os Agentes de S.M.A.S.H.|Hulk and the Agents of S.M.A.S.H.
gotga|2015|Animação|Guardiões da Galáxia|Guardians of the Galaxy
`);
add('anim',1,`
animeim|2010|Animação|Marvel Anime: Iron Man
animew|2011|Animação|Marvel Anime: Wolverine
animex|2011|Animação|Marvel Anime: X-Men
animeb|2011|Animação|Marvel Anime: Blade
disk|2014|Animação|Marvel Disk Wars: The Avengers
futureav|2017|Animação|Marvel Future Avengers
`);
add('anim',2,`
dracula|1980|Filme animado|Dracula: Sovereign of the Damned
frank|1981|Filme animado|Monster of Frankenstein
ua|2006|Filme animado|Os Supremos: O Filme|Ultimate Avengers
ua2|2006|Filme animado|Os Supremos 2|Ultimate Avengers 2
invim|2007|Filme animado|O Invencível Homem de Ferro|The Invincible Iron Man
dsa|2007|Filme animado|Doutor Estranho: O Mago Supremo|Doctor Strange: The Sorcerer Supreme
next|2008|Filme animado|Os Novos Vingadores: Heróis do Amanhã|Next Avengers: Heroes of Tomorrow
hulkv|2009|Filme animado|Hulk Vs.||Inclui Hulk vs. Thor e Hulk vs. Wolverine.
phulk|2010|Filme animado|Planeta Hulk|Planet Hulk
thora|2011|Filme animado|Thor: Contos de Asgard|Thor: Tales of Asgard
techno|2013|Filme animado|Homem de Ferro: A Ascensão de Technovore|Iron Man: Rise of Technovore
unitedh|2013|Filme animado|Homem de Ferro e Hulk: Super-Heróis Unidos|Iron Man & Hulk: Heroes United
conf|2014|Filme animado|Avengers Confidential: Black Widow & Punisher
unitedc|2014|Filme animado|Homem de Ferro e Capitão América: Super-Heróis Unidos|Iron Man & Captain America: Heroes United
frost|2015|Especial|Marvel Super Hero Adventures: Frost Fight!
monsters|2016|Filme animado|Hulk: Onde os Monstros Habitam|Hulk: Where Monsters Dwell
`);
add('anim',3,`
rocket|2017|Curta|Rocket & Groot
anta|2017|Curta|Marvel's Ant-Man
sp17|2017|Animação|Marvel's Spider-Man
adventures|2017|Animação|Marvel Super Hero Adventures
modok|2021|Animação|M.O.D.O.K.
hit1|2021|Animação|Hit-Monkey · T1
hit2|2024|Animação|Hit-Monkey · T2
spidey|2021|Animação|Spidey e Seus Amigos Espetaculares|Spidey and His Amazing Friends
moon1|2023|Animação|Garota da Lua e o Dinossauro Demônio · T1|Moon Girl and Devil Dinosaur
moon2|2024|Animação|Garota da Lua e o Dinossauro Demônio · T2|Moon Girl and Devil Dinosaur
yfns|2025|Animação|Seu Amigão da Vizinhança: Homem-Aranha|Your Friendly Neighborhood Spider-Man||Universo alternativo da Marvel Animation.
imfriends|2025|Animação|Homem de Ferro e Seus Amigos Incríveis|Iron Man and His Awesome Friends
spideyteam|2025|Especial|Spidey and Iron Man: Avengers Team-Up!
spideyh|2026|Especial|Spidey and the Avengers: Halloween Team-Up!
`);
add('lego',0,`
leg12|2012|Curta|LEGO Marvel Super Heroes (Avengers vs. Loki)
leg13|2013|Especial|LEGO Marvel Super Heroes: Maximum Overload
leg15|2015|Especial|LEGO Marvel Super Heroes: Avengers Reassembled
leg17|2017|Especial|LEGO Marvel Super Heroes: Guardians of the Galaxy — The Thanos Threat
leg18|2018|Especial|LEGO Marvel Super Heroes: Black Panther — Trouble in Wakanda
leg19|2019|Especial|LEGO Marvel Spider-Man: Vexed by Venom
leg20|2020|Especial|LEGO Marvel Avengers: Climate Conundrum
leg21|2021|Especial|LEGO Marvel Avengers: Loki in Training
leg22|2022|Especial|LEGO Marvel Avengers: Time Twisted
leg23|2023|Especial|LEGO Marvel Vingadores: Código Vermelho|Code Red
leg24|2024|Especial|LEGO Marvel Vingadores: Missão Demolição|Mission Demolition
leg25|2025|Especial|LEGO Marvel Avengers: Strange Tails
`);
add('rising',0,`
risi|2018|Curta|Marvel Rising: Initiation
riss|2018|Filme animado|Marvel Rising: Secret Warriors
risc|2019|Especial|Marvel Rising: Chasing Ghosts
risu|2019|Curta|Marvel Rising: Ultimate Comics
rish|2019|Especial|Marvel Rising: Heart of Iron
risb|2019|Especial|Marvel Rising: Battle of the Bands
riso|2019|Especial|Marvel Rising: Operation Shuri
risp|2019|Especial|Marvel Rising: Playing with Fire
`);
add('motion',0,`
swcomic|2009|Motion comic|Spider-Woman: Agent of S.W.O.R.D.
ax1|2009|Motion comic|Astonishing X-Men: Gifted
bpcomic|2010|Motion comic|Black Panther
extremis|2010|Motion comic|Iron Man: Extremis
blood|2011|Motion comic|Thor & Loki: Blood Brothers
ax2|2012|Motion comic|Astonishing X-Men: Dangerous
ax3|2012|Motion comic|Astonishing X-Men: Torn
ax4|2012|Motion comic|Astonishing X-Men: Unstoppable
inhcomic|2013|Motion comic|Inhumans
worig|2013|Motion comic|Wolverine: Origin
whulk|2013|Motion comic|Ultimate Wolverine vs. Hulk
wvs|2014|Motion comic|Wolverine Versus Sabretooth
weapon|2014|Motion comic|Wolverine: Weapon X — Tomorrow Dies Today
etcomic|2014|Motion comic|Eternals
wreborn|2015|Motion comic|Wolverine Versus Sabretooth: Reborn
`);
add('imprint',0,`
ultra|1995|Animação|Ultraforce
mib1|1997|Filme|MIB: Homens de Preto|Men in Black
miba|1997|Animação|Homens de Preto: A Série|Men in Black: The Series
nightman|1997|Série|Night Man
mib2|2002|Filme|MIB: Homens de Preto II|Men in Black II
mib3|2012|Filme|MIB: Homens de Preto 3|Men in Black 3
mib4|2019|Filme|MIB: Homens de Preto — Internacional|Men in Black: International
`);
add('imprint',1,`
ka1|2010|Filme|Kick-Ass: Quebrando Tudo|Kick-Ass
ka2|2013|Filme|Kick-Ass 2
king0|2021|Filme|King's Man: A Origem|The King's Man
king1|2015|Filme|Kingsman: Serviço Secreto|Kingsman: The Secret Service
king2|2017|Filme|Kingsman: O Círculo Dourado|Kingsman: The Golden Circle
powers1|2015|Série|Powers · T1
powers2|2016|Série|Powers · T2
`);
add('imprint',2,`
bh6|2014|Filme animado|Operação Big Hero|Big Hero 6
bh6tv|2017|Animação|Operação Big Hero: A Série|Big Hero 6: The Series
baydream|2018|Curta|Baymax Dreams
chibi|2018|Curta|Big Chibi 6: The Shorts
baymax|2022|Animação|Baymax!
`);
add('extra',0,`
furyfiles|2012|Curta|Fury Files
phineas|2013|Especial|Phineas e Ferb: Missão Marvel|Phineas and Ferb: Mission Marvel
whih1|2015|Curta|WHIH Newsfront · T1||Antes de Homem-Formiga
whih2|2016|Curta|WHIH Newsfront · T2||Antes de Guerra Civil
team1|2016|Curta|Team Thor: Parte 1||Paródia oficial.
team2|2017|Curta|Team Thor: Parte 2
team3|2018|Curta|Team Darryl
once|2018|Filme|Era Uma Vez um Deadpool|Once Upon a Deadpool||Versão alternativa de Deadpool 2.
petertodo|2019|Curta|Peter's To-Do List||Complemento de Longe de Casa.
bugle|2019|Curta|The Daily Bugle||Material narrativo de Longe de Casa / Sem Volta para Casa.
battleworld|2020|Curta|Marvel Battleworld: Mystery of the Thanostones
mech|2021|Curta|Marvel's Avengers: Mech Strike
korg|2021|Curta|Deadpool and Korg React||Promoção oficial.
stunt|2023|Curta|Marvel's Avengers: Stunt Squad
playdoh|2024|Curta|Play-Doh Marvel
`);
add('extra',1,`
stan|2023|Documentário|Stan Lee
expanding|2019|Documentário|Marvel Studios: Expanding the Universe
616|2020|Documentário|Marvel 616
legend|2021|Documentário|Marvel Studios: Lendas|Marvel Studios: Legends
assembled|2021|Documentário|Marvel Studios: Avante|Marvel Studios: Assembled
mpower|2023|Documentário|MPower
mask|2021|Documentário|Marvel: Behind the Mask
`);
add('future',0,`
avsecret|2027|Filme|Vingadores: Guerras Secretas|Avengers: Secret Wars||Previsão, sujeita a alterações.
verse3|2027|Filme animado|Homem-Aranha: Além do Aranhaverso|Spider-Man: Beyond the Spider-Verse
yfns2|2027|Animação|Seu Amigão da Vizinhança: Homem-Aranha · T2|Your Friendly Neighborhood Spider-Man
x973|2027|Animação|X-Men ’97 · T3
dba3|2027|Série|Demolidor: Renascido · T3|Daredevil: Born Again
mz2|2027|Animação|Marvel Zumbis: Soldado Invernal|Marvel Zombies: The Winter Soldier
mighty|2027|Animação|Avengers: Mightiest Friends
zodiac|2028|Série|Zodiac
mz3|2028|Animação|Marvel Zombies: The Fist of Khonshu
mz4|2029|Animação|Marvel Zombies: The Last Guardian
`);
// Correct non-standard metadata when needed, avoiding claims of a live regional streaming catalog.
catalog.forEach(x=>{if(x.id==='sm3'||x.id==='sm4'||x.id==='doom'||x.id==='noir')x.platform=x.id==='doom'?'Cinema / verificar':x.id==='noir'?'Prime Video / verificar':'Direitos Sony: verificar';});

// Revisão Atlas 2: produções complementares e edições oficialmente lançadas.
tracks.splice(tracks.findIndex(x=>x[0]==='future'),0,
 ['variants','Versões alternativas','Cortes estendidos, edições especiais e remontagens oficiais.','CUT','#dbb977'],
 ['archive','Arquivo histórico','Pilotos e projetos não exibidos oficialmente; apenas para referência.','ARQ','#8591ac']);
tracks.slice(-3).forEach(t=>{trackMap[t[0]]=t});
groups.variants=['Versões dos filmes','Episódios remontados para cinema e vídeo'];
groups.archive=['Projetos não exibidos'];
add('imprint',0,`
hardcase|1993|Curta|Hardcase||Malibu / Ultraverse|Curta lançado em VHS.
firearm|1993|Curta|Firearm||Malibu / Ultraverse|Curta lançado junto de edição especial.
`);
add('imprint',1,`
supercrooks|2021|Animação|Super Crooks||Millarworld / Icon Comics|Adaptação dos quadrinhos publicados originalmente pela Icon.||Netflix / verificar
argylle|2024|Filme|Argylle: O Superespião|Argylle||Relacionado à franquia Kingsman; não adaptação direta de um quadrinho Marvel.||Apple TV / verificar
`);
add('imprint',2,`
battlefever|1979|Série|Battle Fever J||Super Sentai|Coprodução japonesa ligada à Marvel; ramo associado.
denjiman|1980|Série|Denshi Sentai Denjiman||Super Sentai|Coprodução japonesa ligada à Marvel.
sunvulcan|1981|Série|Taiyo Sentai Sun Vulcan||Super Sentai|Coprodução japonesa ligada à Marvel.
baymaxand|2018|Curta|Baymax And
baymaxmochi|2019|Curta|Baymax & Mochi
`);
add('anim',3,`
funko|2016|Curta|Marvel Funko Shorts||2016–2022|Série de curtas oficial.
marvelvideo|2016|Curta|Marvel Video Comics|Marvel Ultimate Comics||Coleção digital animada.
bf2|2021|Curta|Marvel Battleworld: Treachery at Twilight||Temporada 2
jeffav|2023|Curta|It's Jeff & the Avengers||2023–2024|Série oficial Marvel HQ.
todaymarvel|2025|Curta|Today in Marvel History||2025|Série de curtas oficiais.
jeffriends|2026|Curta|Jeff & His Super Hero Friends||2026|Série oficial Marvel HQ.||YouTube / Disney+ (verificar)
herbie|2026|Curta|Fantastic Four: Adventures with H.E.R.B.I.E.||2026|Série de curtas Marvel HQ.||YouTube
`);
add('rising',0,`
risyoung|2019|Curta|Marvel Rising: Young Storytellers
`);
add('extra',1,`
assembling|2014|Documentário|Marvel Studios: Construindo um Universo|Marvel Studios: Assembling a Universe||Especial de TV.
marvel75|2014|Documentário|Marvel 75 Anos: De Underground a Pop!|Marvel 75 Years: From Pulp to Pop!
heroproject|2019|Documentário|Marvel's Hero Project||2019–2020|Série documental; catálogo pode variar.
superhumans|2010|Documentário|Stan Lee's Superhumans||2010–2014|Série documental sobre habilidades humanas.
voices|2023|Documentário|Voices Rising: The Music of Wakanda Forever||2023|Três episódios sobre a trilha sonora.
director|2022|Documentário|Director by Night||2022|Bastidores de Lobisomem na Noite.
deadlook|2024|Documentário|Deadpool & Wolverine: A Special Look||2024|Especial de bastidores.
`);
add('variants',0,`
ddcut|2004|Filme|Daredevil: Director's Cut||Edição alternativa de 2003
sp21|2007|Filme|Spider-Man 2.1||Corte estendido de Homem-Aranha 2
sp3edit|2017|Filme|Spider-Man 3: Editor's Cut||Edição alternativa de Homem-Aranha 3
wolverinecut|2013|Filme|The Wolverine: Unleashed Extended Edition||Corte estendido de Wolverine: Imortal
roguecut|2015|Filme|X-Men: Days of Future Past — The Rogue Cut||Corte alternativo
logannoir|2017|Filme|Logan Noir||Versão oficial em preto e branco
dead2extended|2018|Filme|Deadpool 2: Super Duper Cut||Corte estendido
sm3more|2022|Filme|Spider-Man: No Way Home — The More Fun Stuff Version||Corte estendido
wolfcolor|2023|Especial|Werewolf by Night in Color||Versão colorizada do especial de 2022
av4encore|2026|Filme|Avengers Endgame: Encore||Corte atualizado com cenas adicionais.||Disney+ (verificar)
`);
add('variants',1,`
married|1978|Filme|The Incredible Hulk: Married||Especial de dois episódios|Já integra a série clássica.
spstrikes|1978|Filme|Spider-Man Strikes Back||Remontagem da série CBS
spdragon|1981|Filme|Spider-Man: The Dragon's Challenge||Remontagem da série CBS
bladehouse|2006|Filme|Blade: House of Chthon||Versão estendida do piloto.
inhfirst|2017|Especial|Inhumans: The First Chapter||Versão cinematográfica dos dois primeiros episódios
nightworld|1997|Filme|Nightman: World Premiere||Piloto de duas partes da série Night Man.
bayreturns|2017|Especial|Baymax Returns||Piloto de Operação Big Hero: A Série.
`);
add('archive',0,`
mostwanted|2016|Série|Marvel's Most Wanted||Piloto não exibido|Projeto derivado de Agentes da S.H.I.E.L.D.||Sem lançamento oficial
newwarriors|2017|Série|New Warriors||Piloto não exibido|Produção não exibida oficialmente.||Sem lançamento oficial
allwinners|2012|Animação|Marvel: All Winners Squad||Piloto / projeto|Projeto raramente documentado; não exige marcação.||Arquivo histórico
`);
add('future',0,`
criminal|2027|Série|Criminal||Adaptação de quadrinhos Icon / Image|Lançamento anunciado; data pode mudar.
`);
const episodeTotals={
 eyes:4,act1:8,act2:10,groot1:5,groot2:5,dd1:13,dd2:13,dd3:13,jj1:13,jj2:13,jj3:13,lc1:13,lc2:13,if1:13,if2:10,def:8,pun1:13,pun2:13,
 aos1:22,aos2:22,aos3:22,aos4:22,aos5:22,aos6:13,aos7:13,slingshot:6,inh:8,cd1:10,cd2:10,run1:10,run2:13,run3:10,hel:10,
 loki1:6,loki2:6,wi1:9,wi2:9,wi3:8,mz:4,wv:9,fws:6,hawk:6,moon:6,echo:5,sh:9,msm:6,ironheart:6,si:6,agatha:9,dba1:9,dba2:8,wonder:8,vision:8,noir:8,
 legion1:8,legion2:11,legion3:8,gift1:13,gift2:16,
 cap44:15,toeis1:41,mutant:66,ms66:65,ff67:20,sp67:52,ff78:13,spwoman:16,sp81:26,spfriends:24,hulka82:13,
 sp94:65,im94:26,ff94a:26,hulka96:21,surf98:13,spun:13,avut:13,xevo:52,spmtv:13,ffwg:26,spec:26,wolx:26,imaa:52,squad:52,aemh:52,ultsp:104,ava:127,smash:52,gotga:79,
 animeim:12,animew:12,animex:12,animeb:12,disk:51,futureav:39,rocket:12,anta:6,sp17:58,modok:10,hit1:10,hit2:10,yfns:10,x971:10,x972:9,
 risi:6,risu:6,risyoung:7,ax1:6,ax2:6,ax3:6,ax4:7,bpcomic:6,extremis:6,swcomic:5,blood:4,inhcomic:12,worig:6,whulk:6,wvs:6,weapon:6,etcomic:10,wreborn:4,
 ultra:13,nightman:44,miba:53,powers1:10,powers2:10,supercrooks:13,bh6tv:56,baydream:6,chibi:12,baymax:6,baymaxand:6,baymaxmochi:3,heroproject:20,voices:3,mpower:4,assembled:23,'616':8,legend:49,furyfiles:21,funko:14,marvelvideo:4,jeffav:10,jeffriends:6,herbie:5,todaymarvel:10,battlefever:52,denjiman:51,sunvulcan:50
};
const exactLinks={
 marvel75:'https://www.disneyplus.com/pt-br/browse/entity-c6479c00-9ca7-4566-bbc6-bf5e15d210c1',
 assembling:'https://www.disneyplus.com/en-br/browse/entity-b6bfb7a2-db35-44e6-bfa2-788cafed80bf',
 jeffav:'https://www.youtube.com/watch?v=4_V_yPleiRE',
 jeffriends:'https://www.youtube.com/watch?v=sP5bStFwE6s'
};
catalog.forEach(x=>{if(episodeTotals[x.id])x.episodes=episodeTotals[x.id];if(exactLinks[x.id])x.watchLink=exactLinks[x.id]});
// Keep known dates and aliases current. Series episode totals are for the listed season or complete series, not separate segments.
catalog.find(x=>x.id==='battleworld').note='Temporada 1; depois veja Treachery at Twilight.';
