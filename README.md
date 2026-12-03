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

Local source created and automated engine tests included. Human play/visual verification, public hosting, Lobby registration and contest submission are not claimed. Tari Lobby's public write and game-publishing endpoints are disabled; maintainer review/registration is required for a Lobby listing.

[executed on device: localhost (f7b66533-5ca1-446b-85d6-162bf7b58293)]