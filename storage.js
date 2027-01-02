'use strict';
// The published site and its visual preview belong to one local collection.
// Existing deployed keys stay valid; migration never removes old data.
const AtlasStorage=(()=>{
 const keys=pathname=>{
  const current=pathname.replace(/(?:index|hq)\.html$/i,'').replace(/\/+$/,'');
  const root=current.replace(/\/proposta$/,'');
  const progress='atlas-universos-marvel-local-v1:'+root;
  const archive='atlas-universos-marvel-archive-v1:'+root;
  return {progress,archive,settings:progress+':settings',profile:progress+':settings:profile-v8',oldProgress:progress+'/proposta',oldArchive:archive+'/proposta',oldSettings:progress+'/proposta:settings',oldProfile:progress+'/proposta:settings:profile-v8',marker:progress+':unified-v1'};
 };
 const array=x=>Array.isArray(x)?x:[];
 const obj=x=>x&&typeof x==='object'&&!Array.isArray(x)?x:{};
 const stringIds=x=>array(x).filter(id=>typeof id==='string'&&id.length<=120);
 const archiveIds=x=>array(x).map(String).filter(id=>/^\d{1,12}$/.test(id));
 function mergeProgress(a,b){
  a=obj(a);b=obj(b);
  const watched=[...new Set([...stringIds(a.watched),...stringIds(b.watched)])];
  const started=[...new Set([...stringIds(a.started),...stringIds(b.started)])].filter(id=>!watched.includes(id));
  const episodes=Object.create(null);
  for(const source of [obj(a.episodes),obj(b.episodes)])for(const [id,n] of Object.entries(source))if(Number.isFinite(n)&&n>=0&&id.length<=120)episodes[id]=Math.max(episodes[id]||0,Math.floor(n));
  return {watched,started,episodes};
 }
 function read(storage,key){const raw=storage.getItem(key);return raw===null?null:JSON.parse(raw)}
 function verifiedWrite(storage,key,value){const raw=JSON.stringify(value);storage.setItem(key,raw);if(storage.getItem(key)!==raw)throw Error('Não foi possível confirmar o salvamento')}
 function migrate(storage,k){
  try{
   if(storage.getItem(k.marker)==='done')return true;
   const old=[k.oldProgress,k.oldArchive,k.oldSettings,k.oldProfile];
   const current=[k.progress,k.archive,k.settings,k.profile];
   const data=old.map(key=>read(storage,key));
   const existing=current.map(key=>read(storage,key));
   const merged=[mergeProgress(existing[0],data[0]),[...new Set([...archiveIds(existing[1]),...archiveIds(data[1])])],{...obj(data[2]),...obj(existing[2])},{...obj(data[3]),...obj(existing[3]),alias:obj(existing[3]).alias||obj(data[3]).alias||'',recent:[...new Set([...stringIds(obj(existing[3]).recent),...stringIds(obj(data[3]).recent)])].slice(0,12)}];
   for(let i=0;i<current.length;i++)if(data[i]!==null){
    const backup=current[i]+':before-unified-v1';
    if(existing[i]!==null&&storage.getItem(backup)===null)verifiedWrite(storage,backup,existing[i]);
    verifiedWrite(storage,current[i],merged[i]);
   }
   storage.setItem(k.marker,'done');return storage.getItem(k.marker)==='done';
  }catch{return false}
 }
 return {keys,migrate,mergeProgress,read,verifiedWrite,archiveIds};
})();
