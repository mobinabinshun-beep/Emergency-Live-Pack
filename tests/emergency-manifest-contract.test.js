const test=require("node:test");
const assert=require("node:assert/strict");
const crypto=require("node:crypto");
const fs=require("node:fs");
const path=require("node:path");
const vm=require("node:vm");

const root=path.resolve(__dirname,"..");
const manifest=JSON.parse(fs.readFileSync(path.join(root,"emergency-pack-manifest.json"),"utf8"));
const blobSha=bytes=>crypto.createHash("sha1").update(Buffer.concat([Buffer.from("blob "+bytes.length+"\0"),bytes])).digest("hex");

test("manifest inventory matches every tracked Emergency runtime file",()=>{
  assert.equal(manifest.sourceFileCount,manifest.files.length);
  const seen=new Set();
  for(const entry of manifest.files){
    assert.ok(!path.isAbsolute(entry.path));
    assert.ok(!entry.path.split("/").includes(".."));
    assert.ok(!seen.has(entry.path),"duplicate manifest path "+entry.path);
    seen.add(entry.path);
    if(entry.verify===false)continue;
    const bytes=fs.readFileSync(path.join(root,entry.path));
    assert.equal(bytes.length,entry.bytes,entry.path+" byte size");
    assert.equal(blobSha(bytes),entry.gitBlobSha,entry.path+" Git blob SHA");
  }
  assert.ok(manifest.files.some(x=>x.path==="nu-emergency-cleanup.js"&&x.verify===true));
});

test("Emergency wrapper uses isolated runtime directory and verified cleanup",()=>{
  const wrapper=fs.readFileSync(path.join(root,"emergency-demo.html"),"utf8");
  assert.match(wrapper,/RUNTIME="\.\/runtime\//);
  assert.match(wrapper,/urlFor\("nu-emergency-cleanup\.js"/);
  assert.match(wrapper,/frame\.src=RUNTIME\+"index\.html/);
  assert.match(wrapper,/nu-return-main/);
  assert.match(wrapper,/emergency-cleanup=pending/);
  assert.match(wrapper,/emergencyOnlyChanges/);
  assert.match(wrapper,/qaChecklist/);
  assert.match(wrapper,/qa-progress/);
  assert.match(wrapper,/stage-record\.json/);
  assert.match(wrapper,/record\.manifestGitBlobSha/);
  assert.match(wrapper,/safePath/);
  assert.match(wrapper,/pendingCleanup/);
  assert.match(wrapper,/nu\\.emergency\\.cleanup\\.pending/);
  assert.match(wrapper,/window\.location\.assign\(MAIN_URL\)/);
});

test("Emergency wrapper inline JavaScript parses",()=>{
  const wrapper=fs.readFileSync(path.join(root,"emergency-demo.html"),"utf8");
  const start=wrapper.indexOf("<script>");
  const end=wrapper.indexOf("</script>",start);
  assert.ok(start>=0&&end>start);
  assert.doesNotThrow(()=>new vm.Script(wrapper.slice(start+8,end)));
});

test("Manifest carries the required manual QA coverage",()=>{
  assert.ok(Array.isArray(manifest.qaChecklist));
  assert.ok(manifest.qaChecklist.length>=10);
  const labels=manifest.qaChecklist.map(item=>item.label).join(" ");
  for(const term of ["اقتصاد","Mana","Ki","Attack","Arcane Shield","Gateway","Sim Pixel","کیف پول","Exchange","کازینو","موبایل"])assert.ok(labels.includes(term),term);
});

test("Emergency wallet UI listens to Emergency save keys only",()=>{
  const ui=fs.readFileSync(path.join(root,"nu-player-ui.js"),"utf8");
  assert.match(ui,/nu-emergency-health-records-v1/);
  assert.match(ui,/nu-emergency-world-save-v1/);
  assert.doesNotMatch(ui,/e\.key==="nu-health-records-v1"/);
  assert.doesNotMatch(ui,/e\.key==="nu-world-save-v1"/);
});
