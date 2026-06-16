# Design QA

- Source: `https://immersive-g.com/`
- Implementation: `http://127.0.0.1:4817/`
- Viewport: `1440x900`
- Interaction sequence: wait, wheel `420`, then pointer at `(260,280)`, `(720,450)`, `(1180,620)`

## Verified

- The desktop relief uses the source high-detail GLB, plaster texture, fonts, and flow noise.
- The relief shader reconstructs the six baked depth levels used by the source.
- The flowmap uses a 256px half-float ping-pong target, frame-time dissipation, source falloff, source noise scales, and the source `flow * 2` extrusion.
- The primary pointer field covers the entire viewport. Captures:
  - `qa/local-primary-left.png`
  - `qa/local-primary-center.png`
  - `qa/local-primary-right.png`
- The autonomous secondary field is enabled on the normal URL and follows the source dual-brush behavior.
- The relief scroll uses the source virtual-wheel multiplier (`0.3 * 0.95`) rather than native `window.scrollY`.
- Production build passes.
- Browser console has zero errors and zero warnings.

## Remaining Differences

- [P1] The projects index, About page, and later home-page sections have not yet received the same source-versus-local Playwright comparison as the hero relief.
- [P2] The source autonomous brush uses GSAP RoughEase. The reconstruction uses an equivalent randomized segmented path, so individual reload screenshots are intentionally stochastic rather than pixel-identical.
- [P3] The main JavaScript bundle is about 816 kB and produces Vite's chunk-size warning.

## Result

The interactive desktop relief system passes multi-position functional and visual QA.

The request for a complete whole-site replica remains blocked on unverified downstream pages and sections.

final result: blocked
