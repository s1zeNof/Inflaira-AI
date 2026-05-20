import { ArrowRight, Bot, Coins, Gem, Layers3, ShieldCheck, Sparkles, Trophy } from "lucide-react";
import { tokenPlan } from "@/lib/game-economy";

const features = [
  {
    icon: Sparkles,
    title: "Tap-to-earn loop",
    text: "Fast Telegram gameplay with energy, streaks, boosts, squads, and daily upgrade decisions.",
  },
  {
    icon: Gem,
    title: "Chip economy",
    text: "Players buy neural chips with in-game AIRA to increase passive production and compete for allocation.",
  },
  {
    icon: Coins,
    title: "TON token path",
    text: "AIRA starts as game points, then eligible balances can claim a real TON Jetton from a fixed reward pool.",
  },
];

const launchPlan = [
  ["Week 1", "Mini App beta", "Tap loop, chips, referrals, squads, leaderboards, Telegram launch funnel."],
  ["Week 2", "Anti-bot + seasons", "Server balances, Telegram initData validation, rate limits, quests, snapshot rules."],
  ["TGE", "AIRA Jetton", "Deploy Jetton, open claim, add AIRA/TON liquidity, publish tokenomics and vesting."],
];

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden">
      <div className="grid-mask pointer-events-none absolute inset-0" />

      <header className="relative z-10 mx-auto flex w-full max-w-7xl items-center justify-between px-5 py-5 sm:px-8">
        <a href="#" className="flex items-center gap-3">
          <span className="flex size-9 items-center justify-center border border-white/10 bg-white/[0.035] text-sm font-semibold text-teal-100">
            IA
          </span>
          <span className="font-medium text-white">InflairaAI</span>
        </a>
        <nav className="hidden items-center gap-6 text-sm text-slate-400 md:flex">
          <a className="transition hover:text-white" href="#game">Game</a>
          <a className="transition hover:text-white" href="#token">Token path</a>
          <a className="transition hover:text-white" href="#launch">Launch</a>
        </nav>
        <a href="/app" className="inline-flex h-10 items-center gap-2 border border-white/10 px-4 text-sm text-slate-200 transition hover:border-teal-300/50 hover:text-white">
          Open Mini App <ArrowRight className="size-4" />
        </a>
      </header>

      <section className="relative z-10 mx-auto grid max-w-7xl gap-10 px-5 pb-14 pt-12 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:pb-24 lg:pt-20">
        <div className="flex flex-col justify-center">
          <p className="mb-5 text-sm uppercase tracking-[0.24em] text-slate-500">Telegram tap-to-own economy on TON</p>
          <h1 className="max-w-4xl text-5xl font-semibold leading-[1.02] text-white sm:text-6xl lg:text-7xl">
            Mine AI chips. Grow AIRA. Claim the real token.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
            InflairaAI is a Telegram mini app where players build neural mining rigs, earn AIRA points, upgrade chips, invite squads, and compete for a future TON Jetton allocation.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href="/app" className="inline-flex h-12 items-center justify-center gap-2 bg-teal-300 px-5 text-sm font-semibold text-slate-950 transition hover:bg-teal-200">
              Launch demo <ArrowRight className="size-4" />
            </a>
            <a href="#token" className="inline-flex h-12 items-center justify-center border border-white/10 px-5 text-sm font-medium text-slate-200 transition hover:border-white/25 hover:text-white">
              Token mechanics
            </a>
          </div>
          <p className="mt-8 max-w-xl border-l border-white/15 pl-4 text-sm leading-6 text-slate-500">
            Game points are not money. A real token launch requires a TON Jetton contract, reward pool, liquidity, anti-bot rules, and clear public tokenomics.
          </p>
        </div>

        <div id="game" className="grid gap-4">
          <div className="border border-white/10 bg-white/[0.025] p-5">
            <div className="grid grid-cols-3 gap-3">
              {[
                ["Season pool", "120M AIRA"],
                ["Chips sold", "48,210"],
                ["Squads", "7,804"],
              ].map(([label, value]) => (
                <div key={label} className="border border-white/10 bg-black/15 p-4">
                  <p className="text-xs uppercase tracking-[0.14em] text-slate-500">{label}</p>
                  <p className="mt-3 font-mono text-xl text-white">{value}</p>
                </div>
              ))}
            </div>

            <div className="mt-5 border border-white/10 bg-black/20 p-5">
              <div className="flex items-center justify-between gap-5">
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-slate-500">Core rig</p>
                  <h2 className="mt-2 text-2xl font-semibold text-white">Neural Array Mk I</h2>
                </div>
                <Bot className="size-9 text-teal-100" />
              </div>
              <div className="mt-6 h-2 bg-white/10">
                <div className="h-full w-[68%] bg-teal-300" />
              </div>
              <div className="mt-5 grid grid-cols-3 gap-3 text-sm">
                <div>
                  <p className="text-slate-500">Tap power</p>
                  <p className="mt-1 font-mono text-white">x12</p>
                </div>
                <div>
                  <p className="text-slate-500">Mining</p>
                  <p className="mt-1 font-mono text-white">963/h</p>
                </div>
                <div>
                  <p className="text-slate-500">Rank</p>
                  <p className="mt-1 font-mono text-white">#18,420</p>
                </div>
              </div>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            {features.map((feature) => (
              <article key={feature.title} className="border border-white/10 bg-white/[0.025] p-4">
                <feature.icon className="size-5 text-teal-200" />
                <h3 className="mt-5 font-medium text-white">{feature.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-400">{feature.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="token" className="relative z-10 border-y border-white/10 bg-white/[0.025]">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 py-16 sm:px-8 lg:grid-cols-[0.72fr_1.28fr]">
          <div>
            <Layers3 className="size-7 text-teal-200" />
            <h2 className="mt-5 text-3xl font-semibold text-white sm:text-4xl">How game AIRA becomes a real token</h2>
            <p className="mt-5 leading-7 text-slate-300">
              The game balance is off-chain for speed. The real token path starts only after snapshot, anti-bot filtering, Jetton deployment, and liquidity creation on a TON DEX.
            </p>
          </div>
          <div className="grid gap-3">
            {tokenPlan.map(([title, text], index) => (
              <div key={title} className="grid grid-cols-[auto_1fr] gap-4 border border-white/10 bg-black/10 p-4">
                <span className="font-mono text-sm text-teal-200">{String(index + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="font-medium text-white">{title}</h3>
                  <p className="mt-1 text-sm leading-6 text-slate-400">{text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="launch" className="relative z-10 mx-auto grid max-w-7xl gap-8 px-5 py-16 sm:px-8 lg:grid-cols-[0.72fr_1.28fr] lg:py-24">
        <div>
          <Trophy className="size-7 text-teal-200" />
          <h2 className="mt-5 text-3xl font-semibold text-white sm:text-4xl">Launch fast, but do not fake the token.</h2>
          <p className="mt-5 leading-7 text-slate-300">
            The viral part can launch quickly. The token part must be transparent: fixed allocation, published conversion rules, liquidity budget, vesting, and anti-bot enforcement.
          </p>
        </div>
        <div className="grid gap-3">
          {launchPlan.map(([step, title, text]) => (
            <div key={step} className="grid grid-cols-[auto_1fr] gap-4 border border-white/10 bg-white/[0.025] p-4">
              <span className="font-mono text-sm text-teal-200">{step}</span>
              <div>
                <h3 className="font-medium text-white">{title}</h3>
                <p className="mt-1 text-sm leading-6 text-slate-400">{text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <footer className="relative z-10 border-t border-white/10 px-5 py-8 sm:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 text-sm text-slate-500 md:flex-row md:items-center md:justify-between">
          <p>InflairaAI is a prototype. It does not promise profit, token price, listing, or guaranteed exchange value.</p>
          <div className="flex items-center gap-2 text-slate-400">
            <ShieldCheck className="size-4 text-teal-200" />
            TON Jetton path
          </div>
        </div>
      </footer>
    </main>
  );
}
