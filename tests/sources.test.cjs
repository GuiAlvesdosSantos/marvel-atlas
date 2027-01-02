const fs=require('fs'),vm=require('vm'),assert=require('assert/strict'),path=require('path');
const root=path.join(__dirname,'..');
const ctx=vm.createContext({console});
for(const f of ['data.js','franchises.js','edition11-catalog.js','edition14-audit.js','sources.js'])vm.runInContext(fs.readFileSync(path.join(root,f),'utf8'),ctx);
const items=vm.runInContext('catalog.map(x=>({id:x.id,track:x.track,info:AtlasSources.forItem(x),html:AtlasSources.html(AtlasSources.forItem(x))}))',ctx);
for(const x of items){assert(x.info.links.length>0,x.id);for(const l of x.info.links){assert.equal(new URL(l.url).protocol,'https:',x.id);assert(l.kind&&l.desc)}assert(x.html.includes('atlas-sources'));if(x.track==='future')assert(!x.info.links.some(l=>l.url.includes('justwatch.com')))}
assert(items.find(x=>x.id==='hulk').info.links[0].url.includes('o-incrivel-hulk'));
assert(!items.find(x=>x.id==='hulk').info.links.some(l=>l.name==='Disney+'));
assert.equal(items.find(x=>x.id==='ff94').info.title,'Onde procurar o registro');
assert.equal(items.find(x=>x.id==='whatifxr').info.title,'Onde acessar a experiência');
const issue=vm.runInContext('AtlasSources.forIssue([42,8,"12",19640200,0],[8,"Amazing Spider-Man",1963])',ctx);
assert(issue.query.includes('1963')&&issue.query.includes('#12'));
assert(issue.links.some(l=>l.url==='https://www.comics.org/issue/42/'));
assert(issue.links.some(l=>l.url.includes('panini.com.br')));
assert(issue.links.some(l=>decodeURIComponent(l.url).includes('#12')));
for(const h of ['index.html','proposta/index.html','hq.html','proposta/hq.html']){const s=fs.readFileSync(path.join(root,h),'utf8');assert(s.includes('sources.css?v=1'));assert(s.includes('sources.js?v=1'));if(h.includes('hq.html'))assert(s.includes('id="issueSources"'))}
const css=fs.readFileSync(path.join(root,'proposta/nano.css'),'utf8');
assert(!css.includes('melavya-heroes'));assert(css.includes('atlas-stories.webp'));
assert(fs.existsSync(path.join(root,'proposta/assets/atlas-stories.webp')));
console.log('PASS: sources for '+items.length+' catalogue entries, individual issue identity, sources for unreleased/immersive titles, no hero artwork reference.');
