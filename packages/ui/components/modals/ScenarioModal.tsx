import { useState }  from "react";
import { B }         from "@repo/shared/tokens";
import { GoldBtn }   from "../primitives";

interface ScenarioModalProps { onClose: () => void; }

export function ScenarioModal({ onClose }: ScenarioModalProps) {
  const [occ, setOcc] = useState<number>(76);
  const projected     = Math.round((occ / 76) * 216);
  const diff          = projected - 216;
  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(15,31,61,0.5)", zIndex: 100, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ background: B.surface, borderRadius: 16, padding: 28, width: 390, boxShadow: "0 24px 64px rgba(15,31,61,0.25)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 6 }}>
          <span style={{ fontSize: 20 }}>🔮</span>
          <h3 style={{ fontWeight: 800, fontSize: 17, color: B.navy, margin: 0 }}>Scenario Planner</h3>
        </div>
        <p style={{ fontSize: 13, color: B.textMuted, marginBottom: 20 }}>What if occupancy changes next month?</p>
        <label style={{ fontSize: 13, color: B.textMuted }}>
          Occupancy: <strong style={{ color: B.navy }}>{occ}%</strong>
        </label>
        <input type="range" min={30} max={100} value={occ}
          onChange={e => setOcc(Number(e.target.value))}
          style={{ width: "100%", margin: "8px 0 20px", accentColor: B.gold }}/>
        <div style={{ background: B.goldBg, border: `1px solid ${B.goldLight}`, borderRadius: 10, padding: 16, marginBottom: 20 }}>
          <p style={{ fontSize: 11, color: B.textMuted, marginBottom: 4 }}>Projected RevPAR</p>
          <p style={{ fontSize: 30, fontWeight: 800, color: occ >= 76 ? B.green : B.red, margin: 0 }}>${projected}</p>
          <p style={{ fontSize: 12, color: B.textMuted, marginTop: 2 }}>{diff >= 0 ? "▲" : "▼"} ${Math.abs(diff)} vs current $216</p>
        </div>
        <div style={{ display: "flex", gap: 10 }}>
          <button onClick={onClose} style={{ flex: 1, padding: 10, background: B.cream, border: `1px solid ${B.border}`, borderRadius: 8, cursor: "pointer", fontWeight: 600, color: B.textMuted, fontFamily: "inherit" }}>Close</button>
          <GoldBtn>Save Scenario</GoldBtn>
        </div>
      </div>
    </div>
  );
}