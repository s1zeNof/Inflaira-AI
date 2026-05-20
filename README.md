# InflairaAI

Telegram tap-to-own mini app prototype on TON.

## Current prototype

- Landing page at `/`
- Telegram Mini App game at `/app`
- Tap-to-earn loop with energy
- Chip upgrades and passive mining
- Demo tasks and squad hooks
- Local demo balance storage
- Prototype state endpoint at `/api/game/state`

## Run locally

```bash
npm run dev
```

Open:

```txt
http://127.0.0.1:3000
http://127.0.0.1:3000/app
```

## Production requirements

1. Telegram bot via BotFather.
2. HTTPS deployment URL for the Mini App.
3. Server-side balances and Telegram `initData` validation.
4. Anti-bot and anti-multi-account rules.
5. TON wallet connect.
6. Jetton contract deployment for the real AIRA token.
7. AIRA/TON or AIRA/USDt liquidity pool on a TON DEX such as STON.fi.
8. Public tokenomics, claim formula, vesting, and risk disclaimers.
