# InflairaAI Codex Handoff

## Project Snapshot

InflairaAI is a Telegram tap-to-own mini app prototype on TON.

The product direction changed during exploration. The current project is no longer PayCred or AgentPay Guard. The active product is:

```txt
InflairaAI
Telegram AI chip mining game
In-game points: AIRA
Future token path: AIRA Jetton on TON
```

The current build contains:

- A public landing page at `/`
- A Telegram Mini App style game at `/app`
- A small prototype API route at `/api/game/state`
- A token/economy planning document in `inflaira-token-plan.md`
- A README with setup and production requirements

## Current Technical Stack

- Next.js App Router
- React 19
- TypeScript
- Tailwind CSS v4
- Framer Motion
- Lucide icons
- Web3-ready dependencies are still present: `wagmi`, `viem`

Package name:

```json
"name": "inflaira-ai"
```

Main scripts:

```bash
npm run dev
npm run lint
npm run build
```

## Important Routes

### `/`

Landing page for InflairaAI.

File:

```txt
src/app/page.tsx
```

Current sections:

- Hero: Telegram tap-to-own economy on TON
- Game preview panel
- Feature cards: tap loop, chip economy, TON token path
- Token mechanics section
- Launch plan section
- Footer with risk disclaimer

### `/app`

Telegram Mini App demo.

File:

```txt
src/app/app/page.tsx
```

It loads Telegram's official Mini App script:

```tsx
<Script src="https://telegram.org/js/telegram-web-app.js" strategy="beforeInteractive" />
```

Then renders:

```tsx
<MiniAppGame />
```

### `/api/game/state`

Prototype API endpoint.

File:

```txt
src/app/api/game/state/route.ts
```

It currently returns demo metadata only. Production must replace this with real server-side state.

## Key Components

### `MiniAppGame`

File:

```txt
src/components/miniapp-game.tsx
```

Current mechanics:

- AIRA point balance
- Energy
- Tap core button
- Combo multiplier
- Passive mining every 10 seconds
- Chip market
- Upgrade pricing with multiplier
- Demo tasks
- Local state persistence using `localStorage`

Important: `localStorage` is demo-only. Do not use local balances in production because users can edit them.

Production balances must live server-side and every Telegram user action should be validated.

### `game-economy`

File:

```txt
src/lib/game-economy.ts
```

Contains:

- Chip definitions
- Task definitions
- Token path explanation rows

This is currently static data. It can later become server-configured economy data.

## Product Concept

InflairaAI should feel like a fast Telegram game with a token path, similar in spirit to earlier Telegram mini app growth games.

Core loop:

```txt
Tap core -> earn AIRA points
Buy chips -> increase passive mining
Complete tasks -> get boosts
Invite squads -> grow faster
Compete in seasons -> snapshot eligibility
Claim AIRA Jetton after TGE
```

## Game Points vs Real Token

The in-game `AIRA` points are off-chain.

They should not be described as money, guaranteed profit, or a fixed claim.

Correct wording:

```txt
AIRA points may become eligible for future AIRA Jetton allocation after snapshot and anti-bot checks.
```

Incorrect wording:

```txt
Earn guaranteed crypto.
50,000 points = $200.
Every user can withdraw tokens.
```

## Token Path

For real token conversion, the project needs:

1. Server-side point balances
2. Telegram account validation
3. Anti-bot scoring
4. Snapshot
5. Public claim formula
6. TON Jetton contract
7. Reward allocation wallet
8. Claim page
9. Liquidity pool on a TON DEX such as STON.fi
10. Public tokenomics and risk disclaimers

STON.fi price behavior:

- Token price comes from the AMM liquidity pool
- Low liquidity means high volatility
- User claim value can swing heavily
- The app must never promise a fixed USD value

## Production Architecture Needed

The current prototype is frontend-first. A real launch needs backend work.

Recommended backend modules:

### Telegram Auth

- Validate Telegram `initData`
- Store Telegram user id
- Prevent spoofed users
- Track username/referrer/squad data

### Game State

Server tables:

```txt
users
balances
chip_inventory
tap_events
task_completions
referrals
seasons
snapshot_entries
anti_bot_flags
```

### Anti-Abuse

Must-have checks:

- Tap rate limits
- Energy server-side validation
- Referral fraud detection
- Device/session fingerprinting if possible
- Suspicious multi-account patterns
- Snapshot exclusions

### Economy Controls

Move these from frontend to backend:

- Chip price formula
- Yield per hour
- Task rewards
- Boost rewards
- Energy refill speed
- Daily caps

### Token Claim

Possible flow:

```txt
Snapshot eligible users
Calculate allocation
User connects TON wallet
Backend signs claim eligibility or publishes Merkle root
User claims AIRA Jetton from claim contract
```

## Current Verification

Last verified:

```bash
npm run lint
npm run build
```

Both passed.

Build routes:

```txt
/
/_not-found
/api/game/state
/app
```

## Immediate Next Tasks

Recommended order for the next Codex:

1. Add a simple server database layer.
   - For quick local dev: SQLite/Prisma or JSON-backed prototype.
   - For production: Supabase/Postgres.

2. Add Telegram initData validation.
   - Do not trust frontend user ids.
   - Do not trust localStorage balances.

3. Replace localStorage balance with server state.

4. Add referral links and squad creation.

5. Add daily rewards and quest completion.

6. Add admin economy config.

7. Add TON wallet connect.

8. Add tokenomics page:
   - supply
   - season allocation
   - team/marketing/liquidity pools
   - vesting
   - no profit guarantee

9. Add public leaderboard.

10. Add deploy instructions and BotFather setup guide.

## Design Direction

IMPORTANT: The current landing design is not approved by the user.

The user explicitly disliked the landing design and wants another Codex to redesign it. Treat the current `/` page as a temporary placeholder, not the desired visual direction.

The next Codex should redesign the landing from scratch while keeping the InflairaAI product direction and `/app` mini app logic.

Avoid reusing the previous dark Web3 dashboard style and avoid simply tweaking colors. The user wants a clearly different design system, composition, colors, typography, and visual identity.

Design constraints for the next pass:

- Avoid pill-badge overload
- Avoid fake partner logos
- Avoid guaranteed-profit language
- Prefer dashboard/game surfaces over decorative marketing sections
- Use compact mobile-first UI for the mini app
- Make `/app` feel native inside Telegram
- Make the landing feel like a consumer Telegram game launch, not a B2B SaaS or protocol page
- It is acceptable to fully replace `src/app/page.tsx` and most landing CSS
- Keep clear token disclaimers, but make them feel natural and not fear-driven

Suggested redesign directions:

1. Bright mobile-game launch page with a large phone mockup and animated AIRA core.
2. More playful Telegram-native style inspired by game launch/event pages.
3. Premium arcade/anime-inspired identity with custom chip cards and leaderboard visuals.
4. Avoid the current blocky yellow/orange version if it still feels too rough.

Do not spend time preserving the current landing layout. Replace it if needed.

## Important Files

```txt
README.md
inflaira-token-plan.md
src/app/page.tsx
src/app/app/page.tsx
src/app/api/game/state/route.ts
src/components/miniapp-game.tsx
src/lib/game-economy.ts
src/app/globals.css
src/app/layout.tsx
```

## Notes For GitHub

This directory was not a git repository when this handoff was created. If pushing manually:

```bash
git init
git add .
git commit -m "Initial InflairaAI prototype"
git branch -M main
git remote add origin <repo-url>
git push -u origin main
```

Do not commit `.next` or `node_modules`. Add `.gitignore` before the first commit.
