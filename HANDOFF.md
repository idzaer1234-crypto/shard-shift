# Handoff

## Run on the Android device

From Termux:

```sh
cd ~/tari-lobby-project/shard-shift
python3 -m http.server 8765 --bind 127.0.0.1
```

Open `http://127.0.0.1:8765` in the phone browser. Stop the server with Ctrl+C in the Termux session.

## Validation

```sh
npm test
npm run check
```

## Submission boundary

This is a local browser-game prototype, not an on-chain Tari app. It does not mine XTM, connect a wallet, or issue rewards. The public Tari Lobby endpoints inspected during this run did not expose a create/publish action, so the project remains local until an authorized creator publishing path is available.

[executed on device: localhost (f7b66533-5ca1-446b-85d6-162bf7b58293)]