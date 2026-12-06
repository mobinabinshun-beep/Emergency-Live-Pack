const test=require("node:test");
const assert=require("node:assert/strict");
const {cleanup}=require("../nu-emergency-cleanup.js");

function storage(seed){
  const values=new Map(Object.entries(seed||{}));
  return {
    get length(){return values.size;},
    key(index){return [...values.keys()][index]??null;},
    getItem(key){return values.has(key)?values.get(key):null;},
    setItem(key,value){values.set(key,String(value));},
    removeItem(key){values.delete(key);},
    snapshot(){return Object.fromEntries(values);}
  };
}

test("cleanup removes only Emergency keys, cache names and scoped worker",async()=>{
  const localStorage=storage({
    "nu-emergency-world-save-v1":"temporary",
    "nu_emergency_exchange_cache_v3":"temporary",
    "nu.emergency.session.active":"1",
    "nu-world-save-v1":"MAIN-SAVE",
    "nu-shop-guide-seen":"MAIN-SHOP",
    "nu-launcher-calibration-v1":"MAIN-CALIBRATION",
    "nu-launcher-preferences-v1":"MAIN-PREFERENCES",
    "nu-motion-level-v1":"MAIN-MOTION",
    "nu-health-records-v1":"MAIN-HEALTH",
    "nu_exchange_cache_v3":"MAIN-EXCHANGE-CACHE",
    "nu_exchange_chart_preferences_v1":"MAIN-CHART-PREFS",
    "nu_exchange_cooldown_until_v1":"MAIN-COOLDOWN",
    "nu_exchange_transfer_locked_v1":"MAIN-TRANSFER-LOCK",
    "nu_exchange_chart_annotations_v1":"MAIN-ANNOTATIONS"
  });
  const sessionStorage=storage({"nu-emergency-launcher-calibration-v1":"temporary","main-session":"keep"});
  const cacheNames=["nu-emergency-exchange-offline-v1","nu-exchange-offline-v1","other-cache"];
  const deleted=[];
  const caches={async keys(){return cacheNames.slice();},async delete(key){deleted.push(key);const i=cacheNames.indexOf(key);if(i<0)return false;cacheNames.splice(i,1);return true;}};
  const registrations=[
    {scope:"https://example.test/",async unregister(){throw new Error("Main worker must not be touched");}},
    {scope:"https://example.test/emergency/",async unregister(){this.removed=true;return true;},removed:false},
    {scope:"https://example.test/emergency-extra/",async unregister(){throw new Error("Adjacent scope must not be touched");}}
  ];
  const serviceWorker={async getRegistrations(){return registrations.filter(r=>!r.removed);}};
  const env={localStorage,sessionStorage,caches,navigator:{serviceWorker},location:{origin:"https://example.test",href:"https://example.test/emergency/"}};
  const result=await cleanup(env);
  for(const [key,value] of Object.entries({
    "nu-world-save-v1":"MAIN-SAVE",
    "nu-shop-guide-seen":"MAIN-SHOP",
    "nu-launcher-calibration-v1":"MAIN-CALIBRATION",
    "nu-launcher-preferences-v1":"MAIN-PREFERENCES",
    "nu-motion-level-v1":"MAIN-MOTION",
    "nu-health-records-v1":"MAIN-HEALTH",
    "nu_exchange_cache_v3":"MAIN-EXCHANGE-CACHE",
    "nu_exchange_chart_preferences_v1":"MAIN-CHART-PREFS",
    "nu_exchange_cooldown_until_v1":"MAIN-COOLDOWN",
    "nu_exchange_transfer_locked_v1":"MAIN-TRANSFER-LOCK",
    "nu_exchange_chart_annotations_v1":"MAIN-ANNOTATIONS"
  }))assert.equal(localStorage.getItem(key),value,key+" must remain untouched");
  assert.equal(localStorage.getItem("nu-emergency-world-save-v1"),null);
  assert.equal(sessionStorage.getItem("main-session"),"keep");
  assert.equal(sessionStorage.getItem("nu-emergency-launcher-calibration-v1"),null);
  assert.deepEqual(deleted,["nu-emergency-exchange-offline-v1"]);
  assert.deepEqual((await serviceWorker.getRegistrations()).map(r=>r.scope),["https://example.test/","https://example.test/emergency-extra/"]);
  assert.equal(result.removedLocalStorage,3);
  assert.equal(result.removedSessionStorage,1);
  assert.equal(result.removedCaches,1);
  assert.equal(result.unregisteredServiceWorkers,1);
});

test("cleanup reports storage failures instead of claiming success",async()=>{
  const broken={length:1,key(){return "nu-emergency-world-save-v1";},removeItem(){throw new Error("blocked");}};
  const env={localStorage:broken,sessionStorage:storage(),location:{origin:"https://example.test",href:"https://example.test/emergency/"}};
  await assert.rejects(cleanup(env),/Emergency cleanup incomplete/);
});
