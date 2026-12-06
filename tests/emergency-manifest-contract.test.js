const test=require("node:test");
const assert=require("node:assert/strict");
const crypto=require("node:crypto");
const fs=require("node:fs");
const path=require("node:path");

const root=path.resolve(__dirname,"..");
const manifest=JSON.parse(fs.readFileSync(path.join(root,"emergency-pack-manifest.json"),"utf8"));
const blobSha=bytes=>crypto.createHash("sha1").update(Buffer.concat([Buffer.from("blob "+bytes.length+"\\0"),bytes])).digest("hex");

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
  assert.match(wrapper,/var RUNTIME="\.\/runtime\//);
  assert.match(wrapper,/urlFor\("nu-emergency-cleanup\.js"/);
  assert.match(wrapper,/frame\.src=RUNTIME\+"index\.html/);
  assert.match(wrapper,/nu-return-main/);
  assert.match(wrapper,/emergency-cleanup=pending/);
  assert.match(wrapper,/emergencyOnlyChanges/);
});

test("Emergency wallet UI listens to Emergency save keys only",()=>{
  const ui=fs.readFileSync(path.join(root,"nu-player-ui.js"),"utf8");
  assert.match(ui,/nu-emergency-health-records-v1/);
  assert.match(ui,/nu-emergency-world-save-v1/);
  assert.doesNotMatch(ui,/e\.key==="nu-health-records-v1"/);
  assert.doesNotMatch(ui,/e\.key==="nu-world-save-v1"/);
});
