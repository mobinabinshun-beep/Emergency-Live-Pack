# Emergency L2 Candidate Alignment — 2026-12-07

- Operation: `NUGS-L2-EMERGENCY-ALIGNMENT-20261207-001`
- Line 1: ChatGPT — requirements, governance, evidence reconciliation and acceptance criteria.
- Line 2: Emergency — manual candidate implementation and preview.
- Target repository: `mobinabinshun-beep/Emergency-Live-Pack`
- Working branch: `l2/emergency-demo-alignment-2026-12-07`
- Baseline: `main` (pre-change candidate snapshot; branch created before writes).
- First implementation commit: `733508c7acab09874f340ce075a041ed976891d2`
- Status: `PARTIAL-CANDIDATE / STATIC-CHANGE-ONLY / HUMAN-QA-PENDING`

## Governing interpretation

1. `NUGS-3LINE-ARCH-001` defines Line 1 as ChatGPT project governance/design and Line 2 as manual Emergency demo production. Line 3 is the audited main-production line; this task does not activate or bypass it.
2. `REL-SINGLEPACK-001` (RATIFIED / ACTIVE), including the 2026-12-02 owner addendum, keeps `Live-Pack` as the sole live runtime and Pages destination. `Emergency-Live-Pack` is only a temporary Line-2 candidate workspace. No second public runtime, Pages activation, or direct Main promotion is authorized.
3. `NU-ENG-REV-001` requires evidence-backed claims, preservation of history, explicit coverage gaps, reversible changes and read-back.
4. `NUGS-PROJECT-BOUNDARIES-001` governs project identity. Do not attribute N.U.G.S work to the separate `N.U-G.S (Andreas)` project.

## Confirmed defects and inconsistencies

| Area | Evidence | Finding | Required disposition |
|---|---|---|---|
| Demo presentation | Previous `emergency-demo.html` | Exposed Emergency pack name, temporary environment label, version/source identifiers and infrastructure-oriented status copy. It did not follow the canonical N.U demo presentation. | Candidate shell updated to N.U public-demo styling and welcome copy; verify visually on desktop/mobile. |
| Source provenance | `emergency-pack-manifest.json` | Manifest still points to Live-Pack source `fef2eccca1cb0cb39b1e8a26040326f5b3f17f43`, pack version `EMERGENCY-SNAPSHOT-2026-12-02.2`, and 63 source files. | Reconcile against current Live-Pack exact HEAD and regenerate the entire dependency-closed candidate; do not relabel old bytes as current. |
| Build identity | `build-info.json` | Its source repository is the product repo and source commit is `2b80544b35e2be4145c6b696521859fcc46399d6`; this does not match the Emergency manifest source ref. | Regenerate build-info from verified candidate provenance; preserve old evidence as historical. |
| Binary asset | Manifest `missingOptionalAssets` | `assets/nu-celestial-city.png` (2,467,298 bytes) was not transferred; fallback is declared but visual parity is incomplete. | Obtain/transfer from an authorized source, or record owner-approved omission and verify fallback. |
| Integrity coverage | Current manifest read-back | 63 entries: 62 marked verify=true and `.nojekyll` verify=false. The historical 2026-12-01 audit recorded 61/61 under the then-current manifest; current manifest count differs. | Rebuild path-by-path with byte count, Git blob SHA, dependency closure and read-back. |
| Historical code deviation | L1/L2 static audit 2026-12-01 | `pixel-art-studio.html` had an undeclared removal of the GAME LIBRARY header link. | Re-check current source/candidate and restore or document only after exact comparison. |
| Deployment governance | README + manifest | Historical Emergency Pages deployments occurred without owner release approval; no-op guard prevents new workflow deploys but does not disable the Pages site or erase past deployments. | Keep the guard; owner/admin must independently disable candidate Pages in Settings. No deployment from this branch. |
| QA and acceptance | Manifest, README, QA ledger | Browser QA, independent Human QA and owner acceptance remain pending. | Run local browser/device matrix, record evidence, then independent tester and owner decisions separately. |
| Feedback intake | QA report 2026-12-03 | Initial high-volume complaint estimates are not independently verified; raw messages/evidence were not supplied to the QA process. | Do not invent defect counts or causes. Import authorized, privacy-filtered evidence and deduplicate by source. |

## Implemented in this branch

- Updated `emergency-demo.html` presentation shell to use the N.U dark visual language, responsive layout and public-demo welcome copy.
- Removed visible pack-version and source-commit fields.
- Removed visible Emergency/infrastructure-specific status text.
- Kept the manifest, health probe and Git blob integrity checks before runtime load.
- Kept a user-facing generic failure message so unverified runtime is not opened.
- Kept a generic optional-asset fallback notice.
- No game runtime module, wallet/save data, manifest source identity, workflow, Pages setting, secret, permission or Main Live-Pack file was changed.

## Validation performed

- GitHub read-back of the original candidate page and manifest.
- Static transformation checks: welcome copy present; visible version/source fields absent.
- Update written only to the L2 feature branch.
- No browser execution, HTTP deployment verification, mobile visual QA or full runtime integrity run was performed in this operation.

## Required L2 build sequence

1. Pin and read the current Live-Pack HEAD and all applicable project instructions.
2. Produce a complete source-to-candidate file inventory; compare every runtime file and dependency, not a sample.
3. Resolve the 63-file manifest, missing binary, build-info provenance and all undeclared deviations.
4. Preserve Emergency-specific storage/cache namespace. Do not migrate or merge browser-local saves into Main.
5. Align all routes and shared UI with the canonical N.U demo design; ensure no infrastructure/CI/commit/QA metadata is exposed in the public-facing surface.
6. Run static integrity, dependency closure, route/link checks, local browser desktop/mobile smoke and storage-isolation tests against the exact candidate SHA.
7. Record every failure and correction with evidence; do not convert pending gates to pass.
8. Hand off the exact candidate SHA, manifest, diff, test evidence, rollback and unresolved blockers to Line 3 for independent audit.

## Release / rollback

- Candidate only; not a live pack and not approved for deployment.
- Rollback: discard this feature branch or revert commit `733508c7acab09874f340ce075a041ed976891d2`; `main` was not modified.
- Pages remains prohibited for this candidate. The owner/admin Pages setting is a separate unresolved action.
- Human QA: PENDING. Owner acceptance: PENDING. Line 3 reconciliation: NOT STARTED.


## Additional public-demo integration conflict

The current public product entry `mobinabinshun-beep/mobinabinshun-beep/index.html` contains a two-choice Main/Emergency picker and loads `https://mobinabinshun-beep.github.io/Emergency-Live-Pack/emergency-demo.html?embedded=1` in an iframe. This is directly relevant to the requested demo-page parity, but it conflicts with the active Single-Pack rule and the owner clarification that Emergency is a candidate workspace only. The current operation did not modify the public product repository or the public entry page. Before any public-facing Emergency selector is retained, the owner must resolve this conflict explicitly under the active protocol; absent such an approved exception, the Emergency candidate must remain a local/offline preview and the public demo must use only the canonical Live-Pack runtime.


## Full manifest-path pairwise blob comparison — 2026-12-07

Compared every manifest path marked `verify=true` (62 paths) between Emergency-Live-Pack default branch and Live-Pack/main. Live-Pack main was independently pinned to `907ed843bdd00f9237afcc0ba74a0543f58d076c`.

- 45 paths: Emergency and Main Git blob SHA identical.
- 16 paths: both repositories contain the file, but Git blob SHA differs.
- 1 path: `random-games.html` exists in Emergency but could not be fetched from Live-Pack/main (source-path absence at the current ref; no inference about older refs).
- `.nojekyll`: excluded from integrity verification by the manifest.
- No file contents were overwritten as part of this comparison. Blob inequality is a change signal, not proof that the change is defective; semantic diffs still need review.

### Differing paths (16)

```text
build-info.json
index.html
launcher.html
nu-engine.js
nu-exchange-engines.js
nu-exchange-guard.js
nu-exchange-lock.js
nu-exchange-sw.js
nu-exchange-visuals.js
nu-exchange.js
nu-games.js
nu-health.js
nu-launcher.css
nu-launcher.js
nu-motion.js
pixel-art-studio.html
```

The eleven runtime files listed under `emergencyOnlyChanges` are present among these differences. Five additional paths are not listed as emergency-only changes: `build-info.json`, `index.html`, `launcher.html`, `nu-launcher.css`, and `pixel-art-studio.html`. The unlisted differences require explicit disposition. `random-games.html` requires a decision on whether it is an Emergency-only route or an obsolete/orphaned file.

### Consequence

The current Emergency candidate is not a clean, current snapshot of Live-Pack/main. Do not refresh the source commit field alone, and do not bulk-copy the 16 differing files: the eleven emergency-specific files carry namespace/cache isolation changes that must be preserved or deliberately redesigned. Line 2 must inspect semantic diffs, dependency closure and route references, then regenerate the manifest/build identity from the final exact candidate tree. Line 3 must independently reconcile the handoff before any promotion.


## Semantic review of differing blobs — 2026-12-07

Line-level review of the differing paths establishes that the drift is not exclusively storage namespacing:

- **Emergency-specific storage/cache adaptations (expected and must be retained unless a tested replacement is approved):** `nu-engine.js`, `nu-exchange-engines.js`, `nu-exchange-guard.js`, `nu-exchange-lock.js`, `nu-exchange-sw.js`, `nu-exchange-visuals.js`, `nu-exchange.js`, and `nu-health.js` differ in Emergency-prefixed localStorage/cache identifiers. These prevent collisions on the shared GitHub Pages origin.
- **Gameplay behavior drift:** `nu-games.js` differs beyond storage keys. Emergency exposes a separate `random-games.html` route and links Random Game to that route; current Main instead wires an inline random-game action and describes a different selection pool. Emergency also retains the old shop-guide storage key. This is a functional/version difference, not merely namespace isolation.
- **Launcher feature drift:** At baseline, Emergency lacked the Identities tab and current identity registry presentation. This gap has now been ported in the working branch: `launcher.html` and `nu-launcher.css` match the current Main presentation; `nu-launcher.js` includes identity loading/copy actions while retaining Emergency-specific calibration, preferences and motion storage keys. Browser and behavior tests are still required.
- **Main entry divergence:** current Main `index.html` includes the Main/Emergency picker and iframe integration. Emergency `index.html` is the older runtime entry loaded by the Emergency integrity wrapper. This dependency must be treated as an explicit integration decision, not blindly synchronized.
- **Pixel Art Studio:** current Main and Emergency differ only by a visible test-candidate banner in the fetched line diff; the historical GAME LIBRARY-link issue from the older 2026-12-01 audit is not present as a difference between these two current file blobs.
- **Build metadata:** Emergency build-info has older source/QA references and a much smaller schema than current Main build-info; it must be regenerated for the actual Emergency candidate rather than copied as-is.

### Required corrections before the candidate can be called aligned

1. Preserve and test Emergency storage/cache isolation across all shared-origin modules.
2. Port the current Launcher Identities capability while retaining Emergency-specific key namespaces and adding the identity data contract to the manifest — IMPLEMENTED IN BRANCH; browser/behavior QA PENDING.
3. Resolve the Random Game route/model difference; either port the current Main behavior or document an approved Emergency-only route with dependency closure.
4. Decide whether the Main/Emergency picker belongs only in the canonical public shell; do not make Emergency runtime recursively or independently public.
5. Build-info and manifest have been regenerated for this partial candidate (`EMERGENCY-L2-CANDIDATE-2026-12-07.1`), with exact SHA/byte entries for the four updated runtime files. Rebuild them again after any further runtime changes and after the full source reconciliation.
6. Re-run the full static, route, dependency, storage-isolation and browser/device test matrix — NOT YET RUN.


## L2 functional implementation update — 2026-12-07

In addition to the demo-shell alignment, the branch now ports the current Main Launcher Identities capability:

- `launcher.html` and `nu-launcher.css` are synchronized to the current Live-Pack versions containing the CALIBRATION / IDENTITIES tabs and identity cards.
- `nu-launcher.js` is ported from current Main and explicitly adapted to preserve `nu-emergency-launcher-calibration-v1`, `nu-emergency-launcher-preferences-v1`, and `nu-emergency-motion-level-v1`.
- `build-info.json` now identifies the Emergency candidate source as Live-Pack commit `fef2eccca1cb0cb39b1e8a26040326f5b3f17f43`, removes unrelated historical machine-run claims, and reports exact-candidate machine QA as NOT-RUN.
- `emergency-pack-manifest.json` is refreshed to `EMERGENCY-L2-CANDIDATE-2026-12-07.1`; SHA-1 Git blob and byte-count entries were recomputed for `launcher.html`, `nu-launcher.js`, `nu-launcher.css`, and `build-info.json`.

Read-back verified: all four changed manifest-listed runtime files match the refreshed Git blob SHA-1 and byte counts; Emergency Launcher storage keys match the Emergency motion runtime key. The demo wrapper and README were also read back. No browser test or full candidate gate is claimed.


## Current handoff identity

- Initial implementation snapshot: `17a771cf194e9e7dd56d518637d4dce9162dada7`. Subsequent audit/change-record commits are included in PR #6; use the PR's current head SHA as the final handoff identity.
- Draft PR: [Emergency-Live-Pack #6](https://github.com/mobinabinshun-beep/Emergency-Live-Pack/pull/6).
- Exact-head Actions lookup: no `pull_request` or `push` workflow runs were returned. No automated CI result is claimed.
- PR remains Draft / unmerged; no deployment or owner acceptance.
