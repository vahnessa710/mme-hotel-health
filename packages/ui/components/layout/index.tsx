import { B }       from "@repo/shared/tokens";
import { GoldBtn } from "../primitives";

// ─── Header ──────────────────────────────────────────────────────────────────
interface HeaderProps {
  alertCount:    number;
  onAlertsClick: () => void;
}
export function Header({ alertCount, onAlertsClick }: HeaderProps) {
  return (
    <div style={{ background: B.navy, padding: "0 24px", display: "flex", alignItems: "center", justifyContent: "space-between", height: 58, borderBottom: `3px solid ${B.gold}` }}>
      <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
        <div style={{ borderRight: `1px solid ${B.navyMid}`, paddingRight: 14, display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 30, height: 30, borderRadius: 6, background: B.gold, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 15 }}>🏨</div>
          <div>
            <p style={{ color: B.gold, fontWeight: 800, fontSize: 13, margin: 0, letterSpacing: "0.5px" }}>MANTRA</p>
            <p style={{ color: "#8899bb", fontSize: 10, margin: 0 }}>Melbourne Epping</p>
          </div>
        </div>
        <p style={{ color: "#8899bb", fontSize: 12, margin: 0 }}>Hotel Health Dashboard</p>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <div style={{ background: B.green, color: "#fff", fontSize: 10, padding: "3px 10px", borderRadius: 99, fontWeight: 700 }}>● LIVE</div>
        <div onClick={onAlertsClick} style={{ background: B.red, color: "#fff", fontSize: 10, padding: "3px 10px", borderRadius: 99, fontWeight: 700, cursor: "pointer" }}>
          {alertCount} ALERTS
        </div>
        <div style={{ width: 30, height: 30, borderRadius: 99, background: B.navyMid, display: "flex", alignItems: "center", justifyContent: "center", color: B.gold, fontSize: 11, fontWeight: 700 }}>GM</div>
      </div>
    </div>
  );
}

// ─── NavBar ──────────────────────────────────────────────────────────────────
export type TabName = "Overview" | "Revenue" | "Guest Experience" | "Operations" | "Alerts";
export const NAV_TABS: TabName[] = ["Overview", "Revenue", "Guest Experience", "Operations", "Alerts"];

interface NavBarProps {
  tab:        TabName;
  setTab:     (t: TabName) => void;
  onScenario: () => void;
}
export function NavBar({ tab, setTab, onScenario }: NavBarProps) {
  return (
    <div style={{ background: B.surface, borderBottom: `1px solid ${B.border}`, padding: "0 24px", display: "flex", alignItems: "center" }}>
      {NAV_TABS.map(n => (
        <button key={n} onClick={() => setTab(n)} style={{
          padding: "14px 16px", border: "none", background: "none", cursor: "pointer",
          fontSize: 13, fontWeight: tab === n ? 700 : 400,
          color: tab === n ? B.navy : B.textMuted,
          borderBottom: tab === n ? `2px solid ${B.gold}` : "2px solid transparent",
          fontFamily: "inherit",
        }}>{n}</button>
      ))}
      <div style={{ marginLeft: "auto" }}>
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
    <div style={{ background: B.goldBg, borderBottom: `1px solid ${B.goldLight}`, padding: "6px 24px", display: "flex", gap: 24 }}>
      {items.map(([k, v]) => (
        <span key={k} style={{ fontSize: 11, color: B.textMuted }}>
          <strong style={{ color: B.navy }}>{k}:</strong> {v}
        </span>
      ))}
    </div>
  );
}