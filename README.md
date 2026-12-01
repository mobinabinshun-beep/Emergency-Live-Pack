# N.U Emergency Live-Pack

**Temporary, separate browser QA pack.** This repository is intentionally distinct from the Main Live-Pack and is not a second production source of truth.

- Main Live-Pack: https://github.com/mobinabinshun-beep/Live-Pack
- Emergency Live-Pack: https://github.com/mobinabinshun-beep/Emergency-Live-Pack
- Browser entry: https://mobinabinshun-beep.github.io/Emergency-Live-Pack/emergency-demo.html
- Source snapshot: `fef2eccca1cb0cb39b1e8a26040326f5b3f17f43` from `mobinabinshun-beep/Live-Pack`
- State: manual browser demo candidate; Pages deployment and human QA must be verified separately.

The Emergency demo reads `emergency-pack-manifest.json`, probes `health.txt`, verifies tracked runtime files by Git blob SHA-1, and only then loads `index.html` in an iframe from this same origin. The game runtime and its data files are therefore served from this Emergency-Live-Pack snapshot, not fetched live from Main Live-Pack.

The current game save and wallet use browser `localStorage`; there is no server-authoritative wallet or cross-device synchronization.

The optional `assets/nu-celestial-city.png` binary was not copied in this bootstrap because the available GitHub file connector did not return binary bytes. The runtime has a procedural-renderer fallback; this omission is explicitly listed in the manifest and surfaced by the demo page.

## Manual deployment

Use Actions → **Deploy Emergency Live-Pack Pages** → Run workflow. This workflow only publishes this repository's current contents to its own GitHub Pages site; it does not run CI, alter Main Live-Pack, or merge/promote anything.

## Temporary lifecycle

Line 2 maintains this pack manually so emergency browser testing can continue. Line 3 automation is responsible for a gated merge/promotion into Main Live-Pack at the earliest safe opportunity. Until that occurs, keep the two repositories separate and record the exact source and destination commits.
