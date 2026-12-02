# N.U Emergency Live-Pack

**Temporary Line-2 candidate workspace.** This repository is not a live pack, not a second deployment, and not a parallel production source of truth.

- Main Live-Pack: https://github.com/mobinabinshun-beep/Live-Pack
- Emergency Live-Pack: https://github.com/mobinabinshun-beep/Emergency-Live-Pack
- Local preview entry: `http://localhost:8000/emergency-demo.html` after starting a local static server.
- Source snapshot: `fef2eccca1cb0cb39b1e8a26040326f5b3f17f43` from `mobinabinshun-beep/Live-Pack`
- State: manual browser demo candidate; Pages deployment and human QA must be verified separately.

The Emergency demo reads `emergency-pack-manifest.json`, probes `health.txt`, verifies tracked runtime files by Git blob SHA-1, and only then loads `index.html` in an iframe from this same origin. The game runtime and its data files are therefore served from this Emergency-Live-Pack snapshot, not fetched live from Main Live-Pack.

The game save, Wallet, health history, launcher preferences, Exchange preferences and offline cache use an Emergency-specific namespace (`nu-emergency-*` / `nu.emergency.*`). This prevents key collisions with Main Live-Pack even though GitHub Pages project sites share the same browser origin. Data is still browser-local; there is no server-authoritative wallet or cross-device synchronization.

The optional `assets/nu-celestial-city.png` binary was not copied in this bootstrap because the available GitHub file connector did not return binary bytes. The runtime has a procedural-renderer fallback; this omission is explicitly listed in the manifest and surfaced by the demo page.

## Manual deployment

GitHub Pages is not enabled yet. The first deployment attempt failed because the GitHub App cannot create a Pages site. The owner must open Settings → Pages and set Build and deployment → Source to **GitHub Actions**. Then use Actions → **Deploy Emergency Live-Pack Pages** → Run workflow. This workflow only publishes this repository's current contents to its own Pages site; it does not run CI tests, alter Main Live-Pack, or merge/promote anything.

## Temporary lifecycle

Line 2 maintains this repository only as a temporary candidate workspace and performs local/manual checks. Line 3 audits provenance, dependencies, security and quality before deciding whether to promote accepted changes into the single Main Live-Pack slot. No second live pack or public deployment is created.

## Canonical product identity

The official native product name is **N.U-G.S (Andreas)**. This repository follows the binding [Product Naming Authority](./PRODUCT-NAMING-AUTHORITY.md).


## Owner clarification — 2026-12-02

Emergency is only the temporary Line-2 candidate workspace. `Live-Pack` remains the single live pack and sole Pages destination. No parallel live pack or public deployment is authorized. Line 3 owns the later audit and any promotion into the single Main slot.


The repository workflow is a no-op safety guard. Pushes to this candidate workspace must not create Pages deployments; the workflow reuses the former deployment concurrency group to supersede stale queued deployment attempts.
