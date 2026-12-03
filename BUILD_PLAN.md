# BUILD PLAN — Shard Shift

## Observable result
A responsive, original browser puzzle game that runs offline after download, accepts touch and keyboard input, has a complete collect-then-exit loop, clear failure/retry states, and can be tested with Node's built-in test runner.

## Acceptance checks
- `npm test` passes engine tests for movement, walls, shard collection, locked exit, hazards, lives, and level completion.
- `npm run check` validates JavaScript syntax and the local HTTP response.
- Game source has no runtime CDN, external account, wallet, token, or paid dependency.
- Mobile layout targets 390px width and provides touch targets >=44px.
- Human visual/play test remains explicitly unverified until opened in a real Android browser.

## Resource selection receipt
- Reuse: Tari Lobby's official `agent-start.md`, `GAME_PUBLICATION.md`, and `resource-first-workflow` guidance.
- Why: Lobby public writes and game hosting are disabled; project must be built in the creator's own authorized workspace. A self-contained browser game is reversible and needs no wallet or paid hosting.
- Availability check: Termux on the connected Android device is online; Node v26.3.1, npm 11.17.0, Python 3.13.13, and Git are present. No Chromium/Godot command was found. A Firefox binary exists under `~/linux-firefox`, but its runtime compatibility is not yet verified.
- Trial: Use a dependency-free HTML/CSS/ES-module build and Node's built-in test runner before attempting browser rendering.
- Remaining gap: no public Lobby create/save/publish endpoint; maintainer registration is required. No public deployment or contest submission will be claimed.

## Assumptions
- Genre: compact grid puzzle/arcade.
- Target: Android browser first, desktop keyboard supported.
- Cost: zero.
- Theme: fictional energy-shard relay; all score/shards are in-game only and have no monetary or XTM value.

[executed on device: localhost (f7b66533-5ca1-446b-85d6-162bf7b58293)]