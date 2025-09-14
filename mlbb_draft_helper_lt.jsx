import React, { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

// --- Mock data -------------------------------------------------------------
const LANES = [
  { id: "gold", label: "Gold Lane" },
  { id: "mid", label: "Mid Lane" },
  { id: "exp", label: "EXP Lane" },
  { id: "roam", label: "Roam" },
  { id: "jungle", label: "Jungle" },
];

const HEROES = [
  "Miya","Layla","Harith","Granger","Aldous","Balmond","Lolita","Tigreal","Beatrix","Claude","Gusion","Saber","Nana","Angela","Fanny","Lancelot","Yu Zhong","Freya","Hylos","Akai","Chou","Lesley","Hanabi","Pharsa","Cecilion","Atlas","Khufra","Belerick","Grock","Martis","Melissa","Brody","Natan","Irithel","Clint","Alpha","Uranus","Esmeralda","Zhask"
].sort();

const COUNTERS = {
  Aldous: ["Miya", "Lolita", "Atlas"],
  Harith: ["Khufra", "Chou", "Lolita"],
  Granger: ["Tigreal", "Atlas", "Khufra"],
  Layla: ["Saber", "Natalia", "Lolita"],
  Balmond: ["Esmeralda", "Uranus", "Dyrroth"],
};

function classNames(...arr) {
  return arr.filter(Boolean).join(" ");
}

// helper: grąžina herojaus logotipo URL
function getHeroIcon(name) {
  // ⚠️ DEMO: dabar rodo tik sugeneruotą paveiksliuką su pirmąja herojaus raide.
  // Jei nori naudoti tikrus paveikslėlius iš nuorodų, gali pasidaryti map'ą:
  // const ICONS = { Miya: "https://.../miya.png", Aldous: "https://.../aldous.png", ... };
  // return ICONS[name] || fallbackURL;
  // Arba jei pavadinimai atitinka failų pavadinimus serverio direktorijoje:
  // return `https://tavodomenas.lt/heroes/${name.toLowerCase()}.png`;

  return `https://dummyimage.com/32x32/475569/ffffff&text=${name.charAt(0)}`;
}

// helper: grąžina linijos (lane) ikonos URL
function getLaneIcon(id, label) {
  // ⚠️ DEMO: sugeneruotas 40x40 kvadratėlis su pirmąja pavadinimo raide.
  // Pakeitimui į tikrus logotipus naudok:
  // const LANE_ICONS = {
  //   gold: "https://tavodomenas.lt/lanes/gold.png",
  //   mid: "https://tavodomenas.lt/lanes/mid.png",
  //   exp: "https://tavodomenas.lt/lanes/exp.png",
  //   roam: "https://tavodomenas.lt/lanes/roam.png",
  //   jungle: "https://tavodomenas.lt/lanes/jungle.png",
  // };
  // return LANE_ICONS[id];
  const ch = (label || id).charAt(0).toUpperCase();
  return `https://dummyimage.com/40x40/1f2937/ffffff&text=${ch}`;
}

// --- New SuggestGrid -------------------------------------------------------
function SuggestGrid({ placeholder, onPick, buttonLabel = "Pridėti", autoClear = true }) {
  const [value, setValue] = useState("");

  const suggestions = useMemo(() => {
    if (!value) return [];
    return HEROES.filter((h) => h.toLowerCase().includes(value.toLowerCase())).slice(0, 12);
  }, [value]);

  const select = (name) => {
    onPick(name);
    if (autoClear) setValue("");
  };

  return (
    <div className="space-y-2">
      <div className="relative">
        <input
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder={placeholder}
          className="w-full rounded-xl bg-slate-800/60 border border-slate-700 px-4 py-3 text-slate-100 placeholder-slate-400 outline-none focus:ring-2 focus:ring-emerald-400/50"
        />
        <button
          onClick={() => value && select(capitalizeFirst(value))}
          className="absolute right-2 top-1/2 -translate-y-1/2 rounded-lg bg-emerald-500/90 hover:bg-emerald-500 px-4 py-2 text-sm font-medium text-white shadow"
        >
          {buttonLabel}
        </button>
      </div>
      <AnimatePresence>
        {suggestions.length > 0 && (
          <motion.div
            key="grid"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-wrap gap-2"
          >
            {suggestions.map((s) => (
              <button
                key={s}
                onClick={() => select(s)}
                className="flex items-center gap-2 rounded-lg bg-slate-700 px-3 py-1 text-sm text-slate-100 hover:bg-slate-600"
              >
                {/* 🔽 Čia rodomas herojaus logotipas */}
                <img src={getHeroIcon(s)} alt="icon" className="h-5 w-5 rounded-full" />
                <span>{s}</span>
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function capitalizeFirst(str) {
  if (!str) return str;
  return str.charAt(0).toUpperCase() + str.slice(1);
}

function LanePicker({ value, onChange }) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      {LANES.map((l) => (
        <button
          key={l.id}
          onClick={() => onChange(l.id)}
          title={l.label}
          className={classNames(
            "relative grid h-12 w-12 place-items-center rounded-2xl border transition",
            value === l.id
              ? "border-emerald-400 ring-2 ring-emerald-400/40 bg-slate-800"
              : "border-slate-700 bg-slate-800/60 hover:bg-slate-800"
          )}
        >
          <img src={getLaneIcon(l.id, l.label)} alt={l.label} className="h-8 w-8 rounded-md" />
          {/* A11y label */}
          <span className="sr-only">{l.label}</span>
        </button>
      ))}
      {/* Dabartinė pasirinkta linija (tekstas) */}
      <span className="ml-2 text-sm text-slate-300">Pasirinkta: <strong className="text-slate-100">{LANES.find(x=>x.id===value)?.label}</strong></span>
    </div>
  );
}

function OpponentList({ items, onRemove, onReorder }) {
  return (
    <ul className="space-y-3">
      {items.map((name, i) => (
        <li
          key={name + i}
          className="flex items-center justify-between rounded-xl border border-slate-700 bg-slate-800/60 p-3"
        >
          <div className="flex items-center gap-3">
            <span className="grid h-7 w-7 place-items-center rounded-full bg-slate-700 text-xs font-semibold text-white">
              {i + 1}
            </span>
            <span className="text-slate-100 font-medium">{name}</span>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={() => onReorder(i, -1)} className="rounded-lg border border-slate-600 px-2 py-1 text-xs text-slate-200 hover:bg-slate-700">↑</button>
            <button onClick={() => onReorder(i, +1)} className="rounded-lg border border-slate-600 px-2 py-1 text-xs text-slate-200 hover:bg-slate-700">↓</button>
            <button onClick={() => onRemove(i)} className="rounded-lg border border-rose-500/60 text-rose-300 hover:bg-rose-600/10 px-3 py-1 text-sm">Pašalinti</button>
          </div>
        </li>
      ))}
    </ul>
  );
}

function HeroCard({ name }) {
  if (!name) return null;
  return (
    <div className="relative overflow-hidden rounded-2xl border border-slate-700 bg-slate-800/60 p-3 shadow-2xl">
      <div className="absolute right-3 top-3 rounded-md bg-slate-900/70 px-2 py-1 text-[10px] text-slate-300">Hero Info</div>
      <div className="aspect-[3/4] w-full overflow-hidden rounded-xl bg-slate-900">
        <div className="grid h-full place-items-center text-slate-600"><span className="text-sm">{name} artwork</span></div>
      </div>
      <div className="mt-3 space-y-1 text-slate-200">
        <div className="text-sm font-semibold">{name}</div>
        <div className="text-xs text-slate-400">Demo statistika šiam herojui</div>
      </div>
    </div>
  );
}

function Analysis({ opponents, myHero }) {
  const counters = useMemo(() => {
    const result = new Map();
    opponents.forEach((enemy) => {
      (COUNTERS[enemy] || []).forEach((c) => {
        result.set(c, (result.get(c) || 0) + 1);
      });
    });
    if (myHero) result.delete(myHero);
    return [...result.entries()].sort((a, b) => b[1] - a[1]).slice(0, 6);
  }, [opponents, myHero]);

  if (opponents.length === 0) return <p className="text-slate-400">Pridėkite bent vieną priešininką.</p>;

  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
      {counters.length === 0 ? (
        <p className="text-slate-400">Mūsų demo duomenyse prieš šiuos priešus neturime aiškių counterių. 🙂</p>
      ) : (
        counters.map(([h, score]) => (
          <div key={h} className="rounded-xl border border-emerald-700/40 bg-emerald-800/20 p-3">
            <div className="flex items-center gap-2">
              {/* 🔽 Čia rodomas herojaus logotipas */}
              <img src={getHeroIcon(h)} alt="icon" className="h-4 w-4 rounded-full" />
              <span className="text-sm font-semibold text-emerald-300">{h}</span>
            </div>
            <div className="text-xs text-emerald-200/90">Atitiktis: {score}× prieš surašytus priešus</div>
          </div>
        ))
      )}
    </div>
  );
}

export default function App() {
  const [lane, setLane] = useState("gold");
  const [opponents, setOpponents] = useState(["Balmond", "Harith", "Layla", "Granger", "Aldous"]);
  const [myHero, setMyHero] = useState("Miya");
  const [showAnalysis, setShowAnalysis] = useState(false);

  const addOpponent = (name) => {
    const clean = capitalizeFirst(name.trim());
    if (!clean) return;
    if (opponents.includes(clean)) return;
    setOpponents((p) => [...p, clean].slice(0, 5));
  };

  const removeOpponent = (idx) => setOpponents((p) => p.filter((_, i) => i !== idx));
  const reorderOpponent = (idx, dir) => {
    setOpponents((prev) => {
      const arr = [...prev];
      const j = idx + dir;
      if (j < 0 || j >= arr.length) return arr;
      [arr[idx], arr[j]] = [arr[j], arr[idx]];
      return arr;
    });
  };
  const clearAll = () => { setOpponents([]); setMyHero(""); setShowAnalysis(false); };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 to-slate-950 text-slate-100">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-6 py-10 md:grid-cols-[1fr_320px]">
        <div>
          <header className="mb-6"><h1 className="text-2xl font-bold">MLBB — Draft Helper</h1></header>
          <section className="mb-8">
            <div className="mb-2 text-sm text-slate-300">Kur žaisi</div>
            <LanePicker value={lane} onChange={setLane} />
          </section>
          <section className="mb-6"><div className="mb-2 text-sm font-semibold text-emerald-400 uppercase">Pasirink savo herojų</div><SuggestGrid placeholder="Įveskite savo hero vardą" onPick={setMyHero} buttonLabel="Pasirinkti" autoClear /><div className="mt-2 text-sm">Pasirinktas: {myHero || "—"}</div></section>
          <section className="mb-6"><div className="mb-2 text-sm font-semibold text-rose-400 uppercase">Pridėti priešininką</div><SuggestGrid placeholder="Įveskite hero vardą (pvz. Layla)" onPick={addOpponent} /></section>
          <section className="mb-8">{opponents.length === 0 ? <p className="text-slate-400">Tuščia.</p> : <OpponentList items={opponents} onRemove={removeOpponent} onReorder={reorderOpponent} />}</section>
          <div className="mt-6 flex gap-3"><button onClick={() => setShowAnalysis(true)} className="bg-emerald-500 px-5 py-3 rounded-xl">Analizuoti</button><button onClick={clearAll} className="border px-5 py-3 rounded-xl">Išvalyti</button></div>
          {showAnalysis && (<motion.section initial={{opacity:0}} animate={{opacity:1}} className="mt-8 p-5 border rounded-2xl"><Analysis opponents={opponents} myHero={myHero} /></motion.section>)}
        </div>
        <aside className="sticky top-6 h-fit space-y-4"><HeroCard name={myHero} /></aside>
      </div>
      <footer className="mx-auto max-w-6xl px-6 pb-10 text-center text-xs text-slate-500">Sukurta demonstracijai • Tailwind + React • LT lokalizacija</footer>
    </div>
  );
}
