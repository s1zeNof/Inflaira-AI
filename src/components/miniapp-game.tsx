"use client";

import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { BatteryCharging, Cpu, Gem, Pickaxe, Sparkles, Users } from "lucide-react";
import { chips, tasks } from "@/lib/game-economy";

type OwnedChip = Record<string, number>;

const storageKey = "inflaira-demo-state";

function loadInitialState() {
  if (typeof window === "undefined") {
    return {
      coins: 12500,
      energy: 860,
      owned: { "nano-core": 2, "pulse-array": 1 } as OwnedChip,
    };
  }

  const saved = window.localStorage.getItem(storageKey);
  if (!saved) {
    return {
      coins: 12500,
      energy: 860,
      owned: { "nano-core": 2, "pulse-array": 1 } as OwnedChip,
    };
  }

  try {
    return JSON.parse(saved) as { coins: number; energy: number; owned: OwnedChip };
  } catch {
    return {
      coins: 12500,
      energy: 860,
      owned: { "nano-core": 2, "pulse-array": 1 } as OwnedChip,
    };
  }
}

export function MiniAppGame() {
  const initialState = useMemo(() => loadInitialState(), []);
  const [coins, setCoins] = useState(initialState.coins);
  const [energy, setEnergy] = useState(initialState.energy);
  const [owned, setOwned] = useState<OwnedChip>(initialState.owned);
  const [combo, setCombo] = useState(1);

  const miningRate = useMemo(
    () => chips.reduce((sum, chip) => sum + (owned[chip.id] ?? 0) * chip.yieldPerHour, 0),
    [owned],
  );

  useEffect(() => {
    window.localStorage.setItem(storageKey, JSON.stringify({ coins, energy, owned }));
  }, [coins, energy, owned]);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setCoins((value) => value + Math.max(1, Math.floor(miningRate / 360)));
      setEnergy((value) => Math.min(1000, value + 3));
    }, 10000);

    return () => window.clearInterval(interval);
  }, [miningRate]);

  function tapCore() {
    if (energy <= 0) return;
    const gain = 12 * combo;
    setCoins((value) => value + gain);
    setEnergy((value) => Math.max(0, value - 8));
    setCombo((value) => Math.min(8, value + 1));
    window.setTimeout(() => setCombo(1), 900);
  }

  function buyChip(chipId: string, price: number) {
    if (coins < price) return;
    setCoins((value) => value - price);
    setOwned((value) => ({ ...value, [chipId]: (value[chipId] ?? 0) + 1 }));
  }

  return (
    <main className="min-h-screen bg-[#07090d] text-white">
      <div className="mx-auto flex min-h-screen max-w-md flex-col px-4 pb-6 pt-4">
        <header className="flex items-center justify-between border-b border-white/10 pb-4">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-slate-500">InflairaAI</p>
            <h1 className="mt-1 text-xl font-semibold">Neural Mining</h1>
          </div>
          <button className="border border-white/10 px-3 py-2 text-sm text-teal-100">Wallet</button>
        </header>

        <section className="grid grid-cols-3 gap-2 py-4">
          <Stat icon={Gem} label="AIRA" value={coins.toLocaleString()} />
          <Stat icon={Pickaxe} label="Per hour" value={miningRate.toLocaleString()} />
          <Stat icon={BatteryCharging} label="Energy" value={energy.toString()} />
        </section>

        <section className="flex flex-1 flex-col items-center justify-center border border-white/10 bg-white/[0.025] p-5">
          <motion.button
            type="button"
            onClick={tapCore}
            whileTap={{ scale: 0.94 }}
            className="relative flex size-56 items-center justify-center rounded-full border border-teal-200/20 bg-[radial-gradient(circle,#203a37_0%,#111821_58%,#07090d_100%)] shadow-[0_0_80px_rgba(94,234,212,0.18)]"
          >
            <span className="absolute inset-8 rounded-full border border-white/10" />
            <Cpu className="size-20 text-teal-100" />
            {combo > 1 && <span className="absolute bottom-10 font-mono text-sm text-teal-100">x{combo}</span>}
          </motion.button>
          <p className="mt-5 text-sm text-slate-400">Tap the core. Upgrade chips. Claim at snapshot.</p>
        </section>

        <section className="mt-4 grid gap-3">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-medium">Chip market</h2>
            <span className="text-xs text-slate-500">Demo economy</span>
          </div>
          {chips.map((chip) => {
            const count = owned[chip.id] ?? 0;
            const price = Math.round(chip.price * Math.pow(1.35, count));

            return (
              <button
                key={chip.id}
                type="button"
                onClick={() => buyChip(chip.id, price)}
                className="grid grid-cols-[auto_1fr_auto] items-center gap-3 border border-white/10 bg-white/[0.025] p-3 text-left disabled:opacity-40"
                disabled={coins < price}
              >
                <span className="flex size-10 items-center justify-center border border-white/10" style={{ color: chip.accent }}>
                  <Cpu className="size-5" />
                </span>
                <span>
                  <span className="block text-sm text-white">{chip.name} · Lv {count}</span>
                  <span className="text-xs text-slate-500">+{chip.yieldPerHour}/h</span>
                </span>
                <span className="font-mono text-sm text-teal-100">{price.toLocaleString()}</span>
              </button>
            );
          })}
        </section>

        <section className="mt-4 grid grid-cols-3 gap-2">
          {tasks.map((task) => (
            <div key={task.label} className="border border-white/10 bg-white/[0.025] p-3">
              <Users className="size-4 text-teal-100" />
              <p className="mt-2 line-clamp-2 min-h-8 text-xs text-slate-300">{task.label}</p>
              <p className="mt-2 font-mono text-xs text-teal-100">+{task.reward}</p>
            </div>
          ))}
        </section>
      </div>
    </main>
  );
}

function Stat({ icon: Icon, label, value }: { icon: typeof Sparkles; label: string; value: string }) {
  return (
    <div className="border border-white/10 bg-white/[0.025] p-3">
      <Icon className="size-4 text-teal-100" />
      <p className="mt-2 text-xs text-slate-500">{label}</p>
      <p className="mt-1 truncate font-mono text-sm text-white">{value}</p>
    </div>
  );
}
