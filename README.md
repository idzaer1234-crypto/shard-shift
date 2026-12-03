# Shard Shift

A small, original, mobile-first grid puzzle game. Collect all three energy shards in each sector, avoid static hazards, then reach the beacon. Supports touch swipe, on-screen controls, and keyboard arrows/WASD.

**Important:** Shards and score are fictional in-game values. They are not XTM, cryptocurrency, cash, or redeemable rewards.

## Run locally

Requirements: Node.js 20+ (for tests) and Python 3 (for a local static server). There are no runtime package dependencies.

```sh
npm test
npm run check
python3 -m http.server 8765
```

Open `http://127.0.0.1:8765` in a browser on the same device. To open from another device on the same Wi-Fi, use the Android device's LAN IP and port 8765.

## Controls

- Swipe the board or tap the directional pad.
- Desktop: arrow keys or WASD.
- `R` restarts the current sector.
- Sound is off by default and can be enabled.

## Project status

- Public GitHub Pages game URL: https://idzaer1234-crypto.github.io/shard-shift/ (HTTP 200 verified on 3 December 2026).
- Public source repository: https://github.com/idzaer1234-crypto/shard-shift
- Automated engine tests: 10 passed, 0 failed; JavaScript syntax checks passed.
- Ootle Lobby listing and contest submission are **not yet confirmed**. See `LOBBY_SUBMISSION.md` for the maintainer review request and accurate scope disclosure. This is currently a standalone browser game, not an Ootle-native app.
