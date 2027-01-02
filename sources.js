// Source navigator. External links are discovery, not proof of availability.
const AtlasSources=(()=>{
 const jw='https://www.justwatch.com/br';
 const direct={
  eyes:'/serie/eyes-of-wakanda/temporada-1',ca1:'/filme/captain-america-the-first-avenger',
  acshot:'/filme/agente-carter',act1:'/serie/marvels-agent-carter',act2:'/serie/marvels-agent-carter',
  cm:'/filme/captain-marvel-capitao-marvel',im1:'/filme/homem-de-ferro',hulk:'/filme/o-incrivel-hulk',
  thor1:'/filme/thor',av1:'/filme/marvels-the-avengers',thor2:'/filme/thor-o-mundo-sombrio',
  ca2:'/filme/capitao-america-2-o-soldado-invernal',thor3:'/filme/thor-ragnarok',thor4:'/filme/thor-love-and-thunder'
 };
 const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const enc=encodeURIComponent;
 const search=(domain,q)=>'https://www.google.com/search?q='+enc((domain?'site:'+domain+' ':'')+q);
 const link=(name,kind,url,desc)=>({name,kind,url,desc});
 const cleanTitle=s=>String(s||'').replace(/\s*·\s*(?:T(?:emporada\s*)?\d+|Season\s*\d+)$/i,'').trim();
 function safe(url){return typeof url==='string'&&/^https:\/\/[a-z0-9.-]+(?:[/:?#]|$)/i.test(url)&&!/[\s<>"']/.test(url)}
 function references(x,links){
  for(const url of new Set([x.watchLink,x.auditSource])){
   if(!safe(url)||links.some(l=>l.url===url))continue;
   if(/^https:\/\/www\.disneyplus\.com\//.test(url))links.unshift(link('Disney+','Página da obra',url,'Abra o título e confirme o acesso na sua região.'));
   else if(/^https:\/\/www\.youtube\.com\/watch\?/.test(url))links.unshift(link('YouTube','Vídeo vinculado',url,'Confira o vídeo e o canal de origem.'));
   else links.push(link('Fonte do registro','Referência',url,'Identificação e contexto; não garante acesso à obra.'));
  }
  return links;
 }
 function comics(title,series,number,year,gcd){
  const exact=String(title||series||'Marvel').trim();
  const term=String(series||exact).replace(/\s*\(\d{4}\)/g,'').replace(/\s*#.*$/,'').trim()||exact;
  const q=[term,number?'#'+number:'',year||''].filter(Boolean).join(' ');
  const links=[
   link('Marvel Comics','Leitura digital','https://www.marvelcomicsapp.com/','Pesquise '+exact+' no catálogo oficial. Edições e idiomas variam.'),
   link('Panini Brasil','Comprar novas','https://panini.com.br/catalogsearch/result/?q='+enc(term),'Busca por série; procure também encadernados e reedições.'),
   link('Estante Virtual','Comprar usadas',search('estantevirtual.com.br',q),'Busca por edição, incluindo sebos e exemplares antigos.'),
   link('Buscar edição digital','Pesquisa',search('marvel.com',q),'Consulte referência oficial pela série e edição; não é link de leitura.')
  ];
  if(gcd&&/^\d+$/.test(String(gcd)))links.push(link('Grand Comics Database','Ficha bibliográfica','https://www.comics.org/issue/'+gcd+'/','Confirme número, ano e publicação original.'));
  return {title:'Onde ler ou comprar',query:exact,links,note:'O acervo registra edições originais. No Brasil, elas podem aparecer reunidas em outros volumes, com nomes traduzidos, esgotadas ou ainda sem edição digital. Confira número, idioma e conteúdo antes de comprar.'};
 }
 function forItem(x){
  if(x.track==='comics'){
   const res=comics(x.title,x.original||x.title,'',x.year);
   references(x,res.links);return res;
  }
  const base=cleanTitle(x.original||x.title),pt=cleanTitle(x.title);
  const query=[base,x.year].filter(Boolean).join(' ');
  const historical=x.track==='archive'||x.id==='ff94'||x.track==='historical'||x.track==='history'||x.historical||x.unreleased||/piloto não|não lançado|não exibido|inédito|perdido/i.test(x.platform||'');
  const future=x.track==='future';
  const links=[];
  if(x.track==='immersive'){
   links.push(link('Consultar experiência','Acesso específico',search('',query+' '+(x.platform||'')+' oficial'),'Confira o equipamento, local e condições de acesso. Não é streaming comum.'));
  }else if(future){
   links.push(link('Pesquisar anúncio','Informações',search('marvel.com',base),'Consulte notícias oficiais, estreia e futuras plataformas.'));
  }else if(historical){
   links.push(link('Pesquisar registro','Informações',search('',query+' Marvel lançamento oficial'),'Pode não existir distribuição pública.'));
  }else{
   links.push(direct[x.id]?link('JustWatch Brasil','Página da obra',jw+direct[x.id],'Consulte streaming, aluguel ou compra atualizados no Brasil.'):link('Buscar no JustWatch','Pesquisa',search('justwatch.com/br',query),'Localize a obra pelo título e ano; a oferta pode não estar cadastrada.'));
   if(x.id!=='hulk'&&/Disney\+/i.test(x.platform||'')&&!/^https:\/\/www\.disneyplus\.com\//.test(x.watchLink||''))links.push(link('Disney+','Consultar catálogo','https://www.disneyplus.com/pt-br','Pesquise '+pt+'; acesso não confirmado.'));
   if(/curta|animação|animado|motion|especial|documentário/i.test(x.type||''))links.push(link('Marvel HQ','Canal oficial','https://www.youtube.com/@MarvelHQ/search?query='+enc(base),'Procure vídeos ou episódios oficiais, que podem ser apenas trechos.'));
   links.push(link('Outras fontes legais','Pesquisa',search('',query+' onde assistir streaming oficial Brasil'),'Confira apenas serviços autorizados e o título correto.'));
  }
  references(x,links);
  return {title:x.track==='immersive'?'Onde acessar a experiência':future?'Onde acompanhar a estreia':historical?'Onde procurar o registro':'Onde assistir',query:query,links,note:x.track==='immersive'?'Acesso depende de equipamento, localização e oferta atual.':future?'A estreia pode mudar; não há confirmação de acesso.':historical?'Registro histórico: a obra pode estar indisponível ou nunca ter sido lançada.':'Catálogos mudam por país e data. Os links não garantem acesso, preço ou inclusão em uma assinatura.'};
 }
 function forIssue(row,series){
  const [id,,number,pub,sale]=row;
  const name=series?.[1]||'Marvel';
  const year=String(series?.[2]||pub||sale||'').slice(0,4);
  const title=name+(year?' ('+year+')':'')+(number?' #'+number:'');
  return comics(title,name,number,year,id);
 }
 function html(res){
  return '<section class="atlas-sources" aria-label="'+esc(res.title)+'"><div class="atlas-source-heading"><div><h3>'+esc(res.title)+'</h3><p>'+esc(res.query)+'</p></div></div><div class="atlas-source-grid">'+res.links.filter(l=>safe(l.url)).map(l=>'<a class="atlas-source-link" href="'+esc(l.url)+'" target="_blank" rel="noopener noreferrer"><span class="atlas-source-kind">'+esc(l.kind)+'</span><strong>'+esc(l.name)+' <span aria-hidden="true">↗</span></strong><small>'+esc(l.desc)+'</small></a>').join('')+'</div><p class="atlas-source-note">'+esc(res.note)+'</p></section>';
 }
 return {forItem,forIssue,html};
})();
