#!/usr/bin/env node
import { createHash } from "node:crypto";
import { readFileSync, lstatSync } from "node:fs";
import { resolve, sep, isAbsolute } from "node:path";

const ROOT = process.cwd();
const MANIFEST_PATH = "emergency-pack-manifest.json";
const MAX_FILES = 256;
const MAX_FILE_BYTES = 15 * 1024 * 1024;
const MAX_TOTAL_BYTES = 40 * 1024 * 1024;

function fail(message) {
  console.error(`FAIL: ${message}`);
  process.exitCode = 1;
  throw new Error(message);
}
function requireValue(condition, message) {
  if (!condition) fail(message);
}
function isSha1(value) {
  return typeof value === "string" && /^[a-f0-9]{40}$/i.test(value);
}
function safeRelativePath(value) {
  if (typeof value !== "string" || value.length === 0) return false;
  if (value.includes("\\") || value.startsWith("/") || isAbsolute(value)) return false;
  if (/^[a-zA-Z]:/.test(value)) return false;
  const parts = value.split("/");
  if (parts.some(part => part === "" || part === "." || part === "..")) return false;
  const resolved = resolve(ROOT, value);
  return resolved === ROOT || resolved.startsWith(ROOT + sep);
}
function gitBlobSha(bytes) {
  const header = Buffer.from(`blob ${bytes.length}\0`, "utf8");
  return createHash("sha1").update(header).update(bytes).digest("hex");
}

const manifestBytes = readFileSync(resolve(ROOT, MANIFEST_PATH));
let manifest;
try {
  manifest = JSON.parse(manifestBytes.toString("utf8"));
} catch {
  fail("Manifest is not valid UTF-8 JSON.");
}

requireValue(manifest.schema === "NUGS-EMERGENCY-PACK/1", "Unsupported manifest schema.");
requireValue(manifest.packId === "NUGS-EMERGENCY-LIVE-PACK", "Unexpected pack identity.");
requireValue(manifest.temporary === true, "Candidate must be explicitly temporary.");
requireValue(isSha1(manifest.sourceRuntimeCommit), "sourceRuntimeCommit must be a full Git SHA-1.");
requireValue(Array.isArray(manifest.files), "Manifest files must be an array.");
requireValue(manifest.files.length > 0 && manifest.files.length <= MAX_FILES, "Manifest file count is outside the safe bound.");
requireValue(manifest.sourceFileCount === manifest.files.length, "sourceFileCount does not match manifest files.");
requireValue(manifest.originalBootstrapSourceCommit === manifest.sourceRuntimeCommit, "Original bootstrap provenance must remain separate and unchanged.");
requireValue(manifest.publicGatePackAllowed === true && manifest.publicTesterRouteAllowed === true && manifest.localOnlyGatePackAllowed === false,
  "Product canonical same-origin Gate Pack must be enabled; standalone Emergency Pages remains blocked.");
requireValue(manifest.deployment?.productCanonicalGatePack?.allowed === true
  && manifest.deployment.productCanonicalGatePack.route === "SAME_ORIGIN_PRODUCT_CANONICAL_HOME_ONLY"
  && manifest.deployment.productCanonicalGatePack.standaloneEmergencyPagesAllowed === false
  && manifest.deployment.productCanonicalGatePack.directEmergencyUrlAllowed === false,
  "Canonical Product Gate Pack route and standalone Emergency Pages boundary are required.");

const lifecycle = manifest.candidateLifecycle;
requireValue(lifecycle && lifecycle.role === "LINE2_TEMPORARY_CANDIDATE_WORKSPACE", "Candidate-only lifecycle declaration is missing.");
requireValue(lifecycle.runtimeAuthority === "mobinabinshun-beep/Live-Pack", "Live-Pack must remain the runtime authority.");
requireValue(lifecycle.publicDeploymentAllowed === false, "Public deployment must be prohibited for this candidate.");
requireValue(lifecycle.localPreviewAllowed === true, "Local preview must remain available.");
requireValue(lifecycle.line3PromotionRequired === true, "Promotion must remain gated by Line 3.");
requireValue(lifecycle.promotionEligible === false, "Stale candidate must not be marked promotion-eligible.");
requireValue(isSha1(lifecycle.currentEmergencyHead), "Current Emergency head must be recorded.");
requireValue(isSha1(lifecycle.currentMainHead), "Compared Main head must be recorded.");
requireValue(isSha1(manifest.runtimeRefreshSourceCommit), "Runtime refresh source SHA must be recorded separately from bootstrap provenance.");
requireValue(lifecycle.currentMainHead === manifest.runtimeRefreshSourceCommit, "Lifecycle currentMainHead must match the runtime refresh source.");
requireValue(lifecycle.localOnlyGatePackAllowed === false && lifecycle.publicGatePackAllowed === true
  && lifecycle.productCanonicalGatePackRoute === "SAME_ORIGIN_PRODUCT_CANONICAL_HOME_ONLY",
  "Only the Product canonical Home Gate Pack may expose the temporary QA slot.");
requireValue(typeof lifecycle.sourceSnapshotAssessment === "string"
  && lifecycle.sourceSnapshotAssessment.includes("BOOTSTRAPPED_FROM_FEF2")
  && lifecycle.sourceSnapshotAssessment.includes("REFRESHED_FROM_777B71E0")
  && lifecycle.sourceSnapshotAssessment.includes("NOT_PROMOTABLE"),
  "Original bootstrap and current runtime refresh provenance must both be explicit.");
requireValue(lifecycle.treeComparison?.commonPaths === lifecycle.treeComparison?.identicalBlobPaths + lifecycle.treeComparison?.differentBlobPaths,
  "Tree comparison counts are inconsistent.");
requireValue(lifecycle.treeComparison?.differentBlobPaths > 0, "Stale snapshot must retain its observed drift blocker.");

const deployment = manifest.deployment || {};
requireValue(deployment.policy === "NO_PUBLIC_DEPLOYMENT", "Deployment policy must explicitly prohibit public Emergency deployment.");
requireValue(deployment.pages === "UNAUTHORIZED-DEPLOYMENT-INCIDENT-OPEN", "Historical Pages incident must remain visible until owner action.");
requireValue(deployment.settingsObservation?.hasPages === true, "Observed Pages settings state is missing.");
requireValue(deployment.settingsObservation?.ownerActionRequired === true, "Owner/admin Pages action must remain explicit.");
requireValue(!Object.hasOwn(deployment, "url"), "Do not publish the historical Pages URL as an active URL.");
requireValue(typeof deployment.historicalIncidentUrl === "string" && deployment.historicalIncidentUrl.includes("Emergency-Live-Pack"),
  "Historical incident URL must be labelled as historical.");

requireValue(manifest.promotion?.target === "mobinabinshun-beep/Live-Pack", "Promotion target must remain the single Main Live-Pack.");
requireValue(manifest.promotion?.owner === "Line 3 automation", "Line 3 must own promotion.");
requireValue(manifest.promotion?.automaticSync === false && manifest.promotion?.mergeRequired === true,
  "Automatic sync must remain disabled and gated promotion required.");
requireValue(manifest.promotion?.eligible === false, "Promotion eligibility must remain blocked.");

requireValue(manifest.qa?.manualBrowserQa === "PENDING" && manifest.qa?.humanAcceptance === "PENDING",
  "Human QA and acceptance must not be inferred from machine checks.");

const seen = new Set();
const requiredPaths = [
  "index.html", "health.txt", "build-info.json", "nu-engine.js", "nu-games.js",
  "nu-wallet.js", "nu-health.js", "nu-controller-pointer.js", "nu-hex-gateway.js",
  "pixel-art-studio.html", "launcher.html", "casino.html", "exchange.html",
  "assets/nu-world-background.svg", "gameplay-loop.html",
  "issue-mentor-demo.html", "demos/issue-mentor/issue-mentor-demo.js"
];
let verified = 0;
let totalBytes = 0;
for (const file of manifest.files) {
  requireValue(file && safeRelativePath(file.path), `Unsafe manifest path: ${String(file?.path)}`);
  requireValue(!seen.has(file.path), `Duplicate manifest path: ${file.path}`);
  seen.add(file.path);
  requireValue(isSha1(file.gitBlobSha), `Invalid Git blob SHA-1: ${file.path}`);
  requireValue(Number.isSafeInteger(file.bytes) && file.bytes >= 0 && file.bytes <= MAX_FILE_BYTES,
    `Invalid or oversized byte count: ${file.path}`);
  requireValue(file.verify === true || file.verify === false, `Missing explicit verify flag: ${file.path}`);

  const absolute = resolve(ROOT, file.path);
  let stat;
  try { stat = lstatSync(absolute); } catch { fail(`Manifest file is missing: ${file.path}`); }
  requireValue(stat.isFile() && !stat.isSymbolicLink(), `Manifest entry is not a regular file: ${file.path}`);
  const bytes = readFileSync(absolute);
  requireValue(bytes.length === file.bytes, `Byte-size mismatch: ${file.path}`);
  requireValue(gitBlobSha(bytes) === file.gitBlobSha, `Git blob SHA-1 mismatch: ${file.path}`);
  if (file.verify === false) {
    requireValue(file.path === ".nojekyll" && bytes.length === 0, `Only empty .nojekyll may use verify=false: ${file.path}`);
  } else {
    verified += 1;
  }
  totalBytes += bytes.length;
  requireValue(totalBytes <= MAX_TOTAL_BYTES, "Total manifest payload exceeds the safe bound.");
}
for (const path of requiredPaths) requireValue(seen.has(path), `Required runtime file is absent from manifest: ${path}`);
requireValue(manifest.integrityCheckedFileCount === verified, "integrityCheckedFileCount does not match verified payload entries.");
requireValue(manifest.manifestPathComparison?.verifiedPaths === verified
  && manifest.manifestPathComparison?.missingInMain?.length === 0
  && manifest.manifestPathComparison?.differentBlobPaths > 0,
  "Runtime refresh path comparison must be complete and retain explicit Emergency differences.");

const buildInfo = JSON.parse(readFileSync(resolve(ROOT, "build-info.json"), "utf8"));
requireValue(buildInfo.packageVersion === manifest.packVersion, "build-info packageVersion must match manifest packVersion.");
requireValue(buildInfo.sourceCommit === manifest.sourceRuntimeCommit, "build-info sourceCommit must match manifest sourceRuntimeCommit.");
requireValue(typeof buildInfo.identityId === "string" && buildInfo.identityId.length > 0, "Emergency build identity is missing.");
requireValue(buildInfo.identityId === manifest.candidateIdentityId, "Manifest and build-info candidate identity must match.");
requireValue(buildInfo.runtimeRefreshSourceCommit === manifest.runtimeRefreshSourceCommit, "build-info runtime refresh SHA must match the manifest.");
requireValue(buildInfo.originalBootstrapSourceCommit === manifest.sourceRuntimeCommit, "build-info must preserve original bootstrap provenance.");
const expectedModules = manifest.files.filter(file => file.verify).map(file => file.path).sort();
const actualModules = Array.isArray(buildInfo.modules) ? [...buildInfo.modules].sort() : [];
requireValue(JSON.stringify(actualModules) === JSON.stringify(expectedModules), "build-info modules must match the verified manifest payload.");
const launcherHtml = readFileSync(resolve(ROOT, "launcher.html"), "utf8");
const launcherJs = readFileSync(resolve(ROOT, "nu-launcher.js"), "utf8");
const launcherCss = readFileSync(resolve(ROOT, "nu-launcher.css"), "utf8");
const motionJs = readFileSync(resolve(ROOT, "nu-motion.js"), "utf8");
requireValue(launcherHtml.includes('data-launcher-tab="identities"') && launcherHtml.includes('id="identity-view"'),
  "Launcher Identities tab markup is missing.");
requireValue(launcherJs.includes("loadIdentities") && launcherCss.includes(".identity-card"),
  "Launcher Identities registry UI is incomplete.");
requireValue(launcherJs.includes("nu-emergency-launcher-calibration-v1")
  && launcherJs.includes("nu-emergency-launcher-preferences-v1")
  && launcherJs.includes("nu-emergency-motion-level-v1")
  && motionJs.includes("nu-emergency-motion-level-v1"),
  "Emergency Launcher/motion storage namespaces are missing.");
const namespaceRules = [
  ["nu-engine.js", ["nu-emergency-world-save-v1", "nu-emergency-settings-v1"], ["nu-world-save-v1", "nu-settings-v1"]],
  ["index.html", ["nu-emergency-settings-v1"], ["nu-settings-v1"]],
  ["nu-games.js", ["nu-emergency-shop-guide-seen", "nu-emergency-world-save-v1"], ["nu-shop-guide-seen", "nu-world-save-v1"]],
  ["nu-exchange-engines.js", ["nu-emergency-world-save-v1"], ["nu-world-save-v1"]],
  ["nu-graphics-core.js", ["nu-emergency-settings-v1"], ["nu-settings-v1"]],
  ["nu-player-ui.js", ["nu-emergency-health-records-v1"], ["nu-health-records-v1"]],
  ["nu-health.js", ["nu-emergency-health-records-v1"], ["nu-health-records-v1"]],
  ["nu-launcher.js", ["nu-emergency-launcher-calibration-v1", "nu-emergency-launcher-preferences-v1", "nu-emergency-motion-level-v1"], ["nu-launcher-calibration-v1", "nu-launcher-preferences-v1", "nu-motion-level-v1"]],
  ["nu-motion.js", ["nu-emergency-motion-level-v1"], ["nu-motion-level-v1"]],
  ["nu-exchange.js", ["nu_emergency_exchange_cache_v3", "nu_emergency_exchange_chart_preferences_v1"], ["nu_exchange_cache_v3", "nu_exchange_chart_preferences_v1"]],
  ["nu-exchange-guard.js", ["nu_emergency_exchange_cooldown_until_v1"], ["nu_exchange_cooldown_until_v1"]],
  ["nu-exchange-lock.js", ["nu_emergency_exchange_transfer_locked_v1"], ["nu_exchange_transfer_locked_v1"]],
  ["nu-exchange-visuals.js", ["nu_emergency_exchange_chart_annotations_v1"], ["nu_exchange_chart_annotations_v1"]],
  ["nu-exchange-sw.js", ["nu-emergency-exchange-offline-v1"], ["nu-exchange-offline-v1"]],
  ["random-games.html", ["nu-emergency-random-games-v1"], ["nu-random-games-v1"]]
];
for (const [path, required, forbidden] of namespaceRules) {
  const content = readFileSync(resolve(ROOT, path), "utf8");
  for (const key of required) requireValue(content.includes(key), `Emergency namespace missing in ${path}: ${key}`);
  for (const key of forbidden) requireValue(!content.includes(key), `Main namespace leaked into ${path}: ${key}`);
}
const demoWrapper = readFileSync(resolve(ROOT, "emergency-demo.html"), "utf8");
requireValue(demoWrapper.includes("Welcome to N.U — Public Test Demo")
  && demoWrapper.includes("String(message")
  && demoWrapper.includes("missing.map"),
  "Local demo wrapper must show exact verification errors and optional-asset paths.");

const optional = manifest.missingOptionalAssets || [];
requireValue(Array.isArray(optional), "missingOptionalAssets must be an array.");
for (const item of optional) {
  requireValue(safeRelativePath(item.path), `Unsafe optional asset path: ${String(item.path)}`);
  requireValue(isSha1(item.sourceGitBlobSha), `Invalid optional asset source SHA: ${item.path}`);
  requireValue(Number.isSafeInteger(item.bytes) && item.bytes >= 0, `Invalid optional asset size: ${item.path}`);
  requireValue(typeof item.reason === "string" && item.reason.length > 0, `Optional asset reason is required: ${item.path}`);
  requireValue(!seen.has(item.path), `Optional asset must not also be listed as present: ${item.path}`);
}

const guardPath = resolve(ROOT, ".github/workflows/deploy-emergency-pages.yml");
const guard = readFileSync(guardPath, "utf8");
requireValue(/Emergency Pages deployment disabled by owner scope clarification/i.test(guard),
  "Emergency Pages safety guard identity is missing.");
requireValue(!guard.includes("pages: write"), "Emergency workflow must not have Pages write permission.");
const forbiddenDeployMarkers = [
  "actions/configure-pages@",
  "actions/upload-pages-artifact@",
  "actions/deploy-pages@",
  "peaceiris/actions-gh-pages@"
];
requireValue(!forbiddenDeployMarkers.some(marker => guard.includes(marker)),
  "Emergency workflow must not configure, upload or deploy Pages.");

console.log("PASS: Emergency candidate manifest and source-tree integrity.");
console.log(`Files checked: ${manifest.files.length} (${verified} payload entries + metadata exception)`);
console.log(`Bytes checked: ${totalBytes}`);
console.log(`Snapshot drift: ${lifecycle.treeComparison.differentBlobPaths} differing paths; promotion remains blocked.`);
console.log("Pages policy: standalone Emergency Pages blocked; Product canonical same-origin QA Gate Pack only.");
