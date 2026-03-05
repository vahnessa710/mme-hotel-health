import { GoldBtn } from "../primitives";

// ─── Header ──────────────────────────────────────────────────────────────────
interface HeaderProps {
  alertCount:    number;
  onAlertsClick: () => void;
}
export function Header({ alertCount, onAlertsClick }: HeaderProps) {
  return (
    <div className="bg-brand-navy px-6 flex items-center justify-between h-[58px] border-b-[3px] border-brand-gold">
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-3 pr-4 border-r border-brand-navy-mid">
          <div className="w-8 h-8 rounded-lg bg-brand-gold flex items-center justify-center text-base">
            🏨
          </div>
          <div>
            <p className="text-brand-gold font-extrabold text-sm m-0 tracking-wide">MANTRA</p>
            <p className="text-[#8899bb] text-[10px] m-0">Melbourne Epping</p>
          </div>
        </div>
        <p className="text-[#8899bb] text-xs m-0">Hotel Health Dashboard</p>
      </div>
      <div className="flex items-center gap-3">
        <span className="bg-brand-green text-white text-[10px] px-3 py-0.5 rounded-full font-bold">
          ● LIVE
        </span>
        <span
          onClick={onAlertsClick}
          className="bg-brand-red text-white text-[10px] px-3 py-0.5 rounded-full font-bold cursor-pointer"
        >
          {alertCount} ALERTS
        </span>
        <div className="w-8 h-8 rounded-full bg-brand-navy-mid flex items-center justify-center text-brand-gold text-xs font-bold">
          GM
        </div>
      </div>
    </div>
  );
}

// ─── NavBar ──────────────────────────────────────────────────────────────────
export type TabName =
  | "Overview"
  | "Revenue"
  | "Guest Experience"
  | "Operations"
  | "Marketing"
  | "External Intel"
  | "Alerts";

export const NAV_TABS: TabName[] = [
  "Overview",
  "Revenue",
  "Guest Experience",
  "Operations",
  "Marketing",
  "External Intel",
  "Alerts",
];

interface NavBarProps {
  tab:        TabName;
  setTab:     (t: TabName) => void;
  onScenario: () => void;
}
export function NavBar({ tab, setTab, onScenario }: NavBarProps) {
  return (
    <div className="bg-white border-b border-brand-border px-6 flex items-center">
      {NAV_TABS.map(n => (
        <button
          key={n}
          onClick={() => setTab(n)}
          className={`px-4 py-3.5 border-none bg-transparent cursor-pointer text-sm font-normal border-b-2 transition-colors
            ${tab === n
              ? "font-bold text-brand-navy border-brand-gold"
              : "text-brand-text-muted border-transparent hover:text-brand-navy"
            }`}
        >
          {n}
        </button>
      ))}
      <div className="ml-auto">
        <GoldBtn outline small onClick={onScenario}>🔮 Scenario Planner</GoldBtn>
      </div>
    </div>
  );
}

// ─── DateStrip ───────────────────────────────────────────────────────────────
export function DateStrip() {
  const items: [string, string][] = [
    ["Today",     "Wednesday 4 March 2026"],
    ["Occupancy", "76%  ▲4% WoW"],
    ["ADR",       "$285  ▲$12 WoW"],
    ["RevPAR",    "$216  ▲6% WoW"],
  ];
  return (
    <div className="bg-brand-gold-bg border-b border-brand-gold-light px-6 py-1.5 flex gap-6">
      {items.map(([k, v]) => (
        <span key={k} className="text-[11px] text-brand-text-muted">
          <strong className="text-brand-navy">{k}:</strong> {v}
        </span>
      ))}
    </div>
  );
}