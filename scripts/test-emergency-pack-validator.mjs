#!/usr/bin/env node
import { createHash } from "node:crypto";
import { cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, resolve } from "node:path";
import { spawnSync } from "node:child_process";

const root = process.cwd();
const validator = resolve(root, "scripts/validate-emergency-pack.mjs");
const sourceManifest = JSON.parse(readFileSync(resolve(root, "emergency-pack-manifest.json"), "utf8"));
const sourceGuard = readFileSync(resolve(root, ".github/workflows/deploy-emergency-pages.yml"), "utf8");

function copyFixture() {
  const dir = mkdtempSync(resolve(tmpdir(), "nugs-emergency-validator-"));
  for (const entry of sourceManifest.files) {
    const source = resolve(root, entry.path);
    const target = resolve(dir, entry.path);
    mkdirSync(dirname(target), { recursive: true });
    cpSync(source, target);
  }
  mkdirSync(resolve(dir, ".github/workflows"), { recursive: true });
  writeFileSync(resolve(dir, ".github/workflows/deploy-emergency-pages.yml"), sourceGuard);
  writeFileSync(resolve(dir, "emergency-demo.html"), readFileSync(resolve(root, "emergency-demo.html"), "utf8"));
  return dir;
}
function runFixture(change) {
  const dir = copyFixture();
  try {
    const manifest = structuredClone(sourceManifest);
    change?.(manifest, dir);
    writeFileSync(resolve(dir, "emergency-pack-manifest.json"), JSON.stringify(manifest, null, 2));
    return spawnSync(process.execPath, [validator], { cwd: dir, encoding: "utf8" });
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}
function gitBlobSha(bytes) {
  const header = Buffer.from(`blob ${bytes.length}\0`, "utf8");
  return createHash("sha1").update(header).update(bytes).digest("hex");
}
function rewriteFixtureFile(manifest, dir, path, from, to) {
  const full = resolve(dir, path);
  const changed = Buffer.from(readFileSync(full, "utf8").replace(from, to), "utf8");
  writeFileSync(full, changed);
  const entry = manifest.files.find(file => file.path === path);
  entry.bytes = changed.length;
  entry.gitBlobSha = gitBlobSha(changed);
}
function expectPass(name, result) {
  if (result.status !== 0) {
    console.error(`FAIL: ${name}\n${result.stdout}\n${result.stderr}`);
    process.exit(1);
  }
  console.log(`PASS: ${name}`);
}
function expectReject(name, result) {
  if (result.status === 0) {
    console.error(`FAIL: invalid fixture was accepted: ${name}`);
    process.exit(1);
  }
  console.log(`PASS: rejected ${name}`);
}

expectPass("valid candidate manifest", runFixture());
expectReject("path traversal", runFixture(m => { m.files[0].path = "../outside.txt"; }));
expectReject("duplicate path", runFixture(m => { m.files.push({ ...m.files[0] }); m.sourceFileCount = m.files.length; }));
expectReject("tampered Git blob SHA", runFixture(m => { m.files[1].gitBlobSha = "0".repeat(40); }));
expectReject("missing required file", runFixture((m, dir) => {
  const index = m.files.findIndex(x => x.path === "health.txt");
  m.files.splice(index, 1);
  m.sourceFileCount = m.files.length;
  rmSync(resolve(dir, "health.txt"), { force: true });
}));
expectReject("public deployment policy enabled", runFixture(m => { m.candidateLifecycle.publicDeploymentAllowed = true; }));
expectReject("legacy local-only Gate Pack state", runFixture(m => {
  m.publicGatePackAllowed = false; m.publicTesterRouteAllowed = false; m.localOnlyGatePackAllowed = true;
  m.candidateLifecycle.publicGatePackAllowed = false; m.candidateLifecycle.localOnlyGatePackAllowed = true;
  m.deployment.publicGatePackAllowed = false; m.deployment.publicTesterRouteAllowed = false; m.deployment.localOnlyGatePackAllowed = true;
}));
expectReject("Main Save namespace leak", runFixture((m, dir) => {
  rewriteFixtureFile(m, dir, "nu-engine.js", "nu-emergency-world-save-v1", "nu-world-save-v1");
}));
expectReject("Main Exchange cache namespace leak", runFixture((m, dir) => {
  rewriteFixtureFile(m, dir, "nu-exchange-sw.js", "nu-emergency-exchange-offline-v1", "nu-exchange-offline-v1");
}));
expectReject("Main Health namespace leak through player UI", runFixture((m, dir) => {
  rewriteFixtureFile(m, dir, "nu-player-ui.js", "nu-emergency-health-records-v1", "nu-health-records-v1");
}));
expectReject("Main Settings namespace leak through graphics core", runFixture((m, dir) => {
  rewriteFixtureFile(m, dir, "nu-graphics-core.js", "nu-emergency-settings-v1", "nu-settings-v1");
}));
expectReject("generic-only demo failure message", runFixture((m, dir) => {
  const path = resolve(dir, "emergency-demo.html");
  writeFileSync(path, readFileSync(path, "utf8").replace("String(message", "generic error"));
}));
expectReject("Pages write permission in deployment guard", runFixture((m, dir) => {
  writeFileSync(resolve(dir, ".github/workflows/deploy-emergency-pages.yml"), "permissions:\n  pages: write\n");
}));
console.log("PASS: all Emergency validator positive/negative fixtures.");
