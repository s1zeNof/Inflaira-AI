import { ArrowRight, ChartNoAxesColumnIncreasing, Coins, Cpu, Gem, Pickaxe, ShieldCheck, Trophy, Users } from "lucide-react";
import { tokenPlan } from "@/lib/game-economy";

const chipCards = [
  ["Nano Core", "+18/h", "bg-[#ffef7a]"],
  ["Pulse Array", "+145/h", "bg-[#9effc9]"],
  ["Neural Rig", "+820/h", "bg-[#ff9ecb]"],
];

const features = [
  {
    icon: Pickaxe,
    title: "Tap, mine, upgrade",
    text: "A fast Telegram loop with energy, combos, chip upgrades, and passive AIRA production.",
  },
  {
    icon: Users,
    title: "Squads drive growth",
    text: "Invite friends, build mining squads, unlock shared boosts, and push leaderboards every season.",
  },
  {
    icon: Coins,
    title: "Token path on TON",
    text: "Points stay off-chain until snapshot. Eligible users later claim AIRA Jetton from a reward pool.",
  },
];

const launchPlan = [
  ["01", "Launch Telegram beta", "Tap loop, chips, squads, referral links, and leaderboards."],
  ["02", "Run season snapshot", "Server balances, bot filters, wallet connection, and eligibility rules."],
  ["03", "Open token claim", "Deploy TON Jetton, publish allocation, add DEX liquidity, and launch claim page."],
];

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#fff7df] text-[#15100a]">
      <div className="grain-field pointer-events-none fixed inset-0 opacity-80" />

      <header className="relative z-10 mx-auto flex max-w-7xl items-center justify-between px-5 py-5 sm:px-8">
        <a href="#" className="flex items-center gap-3">
          <span className="flex size-10 rotate-[-5deg] items-center justify-center border-2 border-[#15100a] bg-[#ff7a45] text-sm font-black">
            IA
          </span>
          <span className="text-lg font-black tracking-tight">InflairaAI</span>
        </a>
        <nav className="hidden items-center gap-7 text-sm font-semibold md:flex">
          <a className="hover:underline" href="#play">Play</a>
          <a className="hover:underline" href="#token">Token</a>
          <a className="hover:underline" href="#launch">Launch</a>
        </nav>
        <a href="/app" className="mini-shadow inline-flex h-11 items-center gap-2 border-2 border-[#15100a] bg-white px-4 text-sm font-black transition hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none">
          Open App <ArrowRight className="size-4" />
        </a>
      </header>

      <section className="relative z-10 mx-auto grid max-w-7xl gap-10 px-5 pb-16 pt-8 sm:px-8 lg:grid-cols-[1fr_0.92fr] lg:items-center lg:pb-24 lg:pt-16">
        <div>
          <p className="mb-5 w-fit border-2 border-[#15100a] bg-[#9effc9] px-3 py-2 text-xs font-black uppercase tracking-[0.18em]">
            Telegram mining game on TON
          </p>
          <h1 className="max-w-4xl text-6xl font-black leading-[0.9] tracking-tight sm:text-7xl lg:text-8xl">
            Build chips. Mine AIRA. Rule the squad board.
          </h1>
          <p className="mt-7 max-w-2xl text-xl font-medium leading-8 text-[#4f4436]">
            InflairaAI is a Telegram mini app where players tap the core, buy AI chips, grow passive production, invite squads, and compete for future AIRA token allocation.
          </p>
          <div className="mt-9 flex flex-col gap-4 sm:flex-row">
            <a href="/app" className="soft-shadow inline-flex h-14 items-center justify-center gap-2 border-2 border-[#15100a] bg-[#ff7a45] px-6 text-base font-black transition hover:translate-x-1 hover:translate-y-1 hover:shadow-none">
              Play demo <ArrowRight className="size-5" />
            </a>
            <a href="#token" className="inline-flex h-14 items-center justify-center border-2 border-[#15100a] bg-[#fff7df] px-6 text-base font-black transition hover:bg-white">
              How token works
            </a>
          </div>
          <div className="mt-10 grid max-w-2xl grid-cols-3 border-2 border-[#15100a] bg-white">
            {[
              ["Season pool", "120M"],
              ["Chips sold", "48K"],
              ["Squads", "7.8K"],
            ].map(([label, value]) => (
              <div key={label} className="border-r-2 border-[#15100a] p-4 last:border-r-0">
                <p className="text-xs font-black uppercase text-[#7a6b5a]">{label}</p>
                <p className="mt-2 font-mono text-3xl font-black">{value}</p>
              </div>
            ))}
          </div>
        </div>

        <div id="play" className="relative">
          <div className="absolute -right-6 -top-7 hidden rotate-6 border-2 border-[#15100a] bg-[#ffef7a] px-4 py-3 font-black lg:block">
            +963 AIRA/h
          </div>
          <div className="soft-shadow border-2 border-[#15100a] bg-white p-4">
            <div className="border-2 border-[#15100a] bg-[#15100a] p-3 text-white">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-[#ffef7a]">Neural Mining</p>
                  <h2 className="mt-1 text-2xl font-black">AIRA Core</h2>
                </div>
                <Gem className="size-8 text-[#9effc9]" />
              </div>
              <div className="mt-5 flex justify-center">
                <div className="flex size-56 items-center justify-center rounded-full border-4 border-[#ffef7a] bg-[#ff7a45]">
                  <div className="flex size-40 items-center justify-center rounded-full border-4 border-[#15100a] bg-[#9effc9]">
                    <Cpu className="size-20 text-[#15100a]" />
                  </div>
                </div>
              </div>
              <div className="mt-5 grid grid-cols-3 gap-2">
                {["AIRA 12,500", "Energy 860", "Rank #18K"].map((item) => (
                  <div key={item} className="border border-white/25 bg-white/10 p-2 text-center font-mono text-xs">
                    {item}
                  </div>
                ))}
              </div>
            </div>
            <div className="mt-4 grid gap-3">
              {chipCards.map(([name, rate, color]) => (
                <div key={name} className="grid grid-cols-[auto_1fr_auto] items-center gap-3 border-2 border-[#15100a] bg-[#fff7df] p-3">
                  <span className={`flex size-10 items-center justify-center border-2 border-[#15100a] ${color}`}>
                    <Cpu className="size-5" />
                  </span>
                  <span className="font-black">{name}</span>
                  <span className="font-mono text-sm">{rate}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="relative z-10 border-y-2 border-[#15100a] bg-[#15100a] text-white">
        <div className="mx-auto grid max-w-7xl gap-4 px-5 py-12 sm:px-8 lg:grid-cols-3">
          {features.map((feature) => (
            <article key={feature.title} className="border-2 border-white/20 bg-white/[0.06] p-5">
              <feature.icon className="size-6 text-[#ffef7a]" />
              <h2 className="mt-6 text-2xl font-black">{feature.title}</h2>
              <p className="mt-3 leading-7 text-white/70">{feature.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="token" className="relative z-10 mx-auto grid max-w-7xl gap-8 px-5 py-16 sm:px-8 lg:grid-cols-[0.75fr_1.25fr] lg:py-24">
        <div>
          <ChartNoAxesColumnIncreasing className="size-8" />
          <h2 className="mt-5 text-5xl font-black leading-none tracking-tight">Points first. Token after proof.</h2>
          <p className="mt-5 text-lg leading-8 text-[#4f4436]">
            AIRA in the game is not money. Real token access starts after snapshot, anti-bot filters, Jetton deployment, and liquidity on a TON DEX.
          </p>
        </div>
        <div className="grid gap-3">
          {tokenPlan.map(([title, text], index) => (
            <div key={title} className="grid grid-cols-[auto_1fr] gap-4 border-2 border-[#15100a] bg-white p-4">
              <span className="font-mono text-lg font-black text-[#ff7a45]">{String(index + 1).padStart(2, "0")}</span>
              <div>
                <h3 className="text-xl font-black">{title}</h3>
                <p className="mt-1 leading-6 text-[#6f6558]">{text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="launch" className="relative z-10 bg-[#ffef7a]">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 py-16 sm:px-8 lg:grid-cols-[0.75fr_1.25fr] lg:py-24">
          <div>
            <Trophy className="size-8" />
            <h2 className="mt-5 text-5xl font-black leading-none tracking-tight">Ship the game fast. Keep the token honest.</h2>
            <p className="mt-5 text-lg leading-8 text-[#4f4436]">
              The viral Telegram loop can launch quickly. The claim must be transparent: public allocation, anti-bot rules, liquidity budget, and no fixed-profit promises.
            </p>
          </div>
          <div className="grid gap-3">
            {launchPlan.map(([step, title, text]) => (
              <div key={step} className="grid grid-cols-[auto_1fr] gap-4 border-2 border-[#15100a] bg-[#fff7df] p-4">
                <span className="font-mono text-lg font-black">{step}</span>
                <div>
                  <h3 className="text-xl font-black">{title}</h3>
                  <p className="mt-1 leading-6 text-[#6f6558]">{text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="relative z-10 border-t-2 border-[#15100a] bg-[#fff7df] px-5 py-8 sm:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 text-sm font-semibold text-[#6f6558] md:flex-row md:items-center md:justify-between">
          <p>InflairaAI is a prototype. It does not promise profit, token price, listing, or guaranteed exchange value.</p>
          <div className="flex items-center gap-2 text-[#15100a]">
            <ShieldCheck className="size-4" />
            TON Jetton path
          </div>
        </div>
      </footer>
    </main>
  );
}
