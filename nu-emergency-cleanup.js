(function(root,factory){
  "use strict";
  const api=factory();
  if(typeof module==="object"&&module.exports)module.exports=api;
  if(root)root.NUEmergencyCleanup=api;
})(typeof window!=="undefined"?window:globalThis,function(){
  "use strict";
  const STORAGE_PREFIXES=["nu-emergency-","nu.emergency.","nu_emergency_"];
  const CACHE_PREFIXES=["nu-emergency-exchange-offline-"];
  function matches(key,prefixes){return prefixes.some(prefix=>String(key).startsWith(prefix));}
  async function cleanup(env){
    env=env||((typeof window!=="undefined")?window:globalThis);
    const summary={removedLocalStorage:0,removedSessionStorage:0,removedCaches:0,unregisteredServiceWorkers:0};
    const errors=[];
    for(const [name,storage] of [["localStorage",env.localStorage],["sessionStorage",env.sessionStorage]]){
      if(!storage)continue;
      try{
        const keys=[];
        for(let i=0;i<storage.length;i++){const key=storage.key(i);if(matches(key,STORAGE_PREFIXES))keys.push(key);}
        for(const key of keys)storage.removeItem(key);
        for(let i=0;i<storage.length;i++){const key=storage.key(i);if(matches(key,STORAGE_PREFIXES))throw new Error(name+" still contains "+key);}
        summary[name==="localStorage"?"removedLocalStorage":"removedSessionStorage"]=keys.length;
      }catch(error){errors.push(String(error&&error.message||error));}
    }
    if(env.caches&&typeof env.caches.keys==="function"){
      try{
        const keys=await env.caches.keys();
        const targets=keys.filter(key=>matches(key,CACHE_PREFIXES));
        for(const key of targets){if(!await env.caches.delete(key))throw new Error("Could not delete cache "+key);}
        const remaining=(await env.caches.keys()).filter(key=>matches(key,CACHE_PREFIXES));
        if(remaining.length)throw new Error("Emergency caches remain: "+remaining.join(", "));
        summary.removedCaches=targets.length;
      }catch(error){errors.push(String(error&&error.message||error));}
    }
    const sw=env.navigator&&env.navigator.serviceWorker;
    if(sw&&typeof sw.getRegistrations==="function"){
      try{
        const origin=env.location.origin;
        const basePath=new URL("./",env.location.href).pathname;
        const registrations=await sw.getRegistrations();
        const targets=registrations.filter(reg=>{
          try{const scope=new URL(reg.scope);return scope.origin===origin&&scope.pathname.startsWith(basePath);}
          catch(_){return false;}
        });
        for(const reg of targets){if(!await reg.unregister())throw new Error("Could not unregister Emergency service worker "+reg.scope);}
        const remaining=(await sw.getRegistrations()).filter(reg=>{
          try{const scope=new URL(reg.scope);return scope.origin===origin&&scope.pathname.startsWith(basePath);}
          catch(_){return false;}
        });
        if(remaining.length)throw new Error("Emergency service-worker registrations remain.");
        summary.unregisteredServiceWorkers=targets.length;
      }catch(error){errors.push(String(error&&error.message||error));}
    }
    if(errors.length)throw new Error("Emergency cleanup incomplete: "+errors.join(" | "));
    return summary;
  }
  return {cleanup,STORAGE_PREFIXES,CACHE_PREFIXES};
});
