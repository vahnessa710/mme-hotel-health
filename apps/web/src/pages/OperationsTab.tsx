import { B }                              from "@repo/shared/tokens";
import type { MaintenanceItem,
              LabourData, EnergyOccDay }  from "@repo/shared/schemas/operations";
import { Card, GoldBtn, SectionTitle }    from "@repo/ui/components/primitives";
import { operationsData }                 from "../data";

// ─── EnergyChart ──────────────────────────────────────────────────────────────
interface EnergyChartProps { data: EnergyOccDay[]; }
function EnergyChart({ data }: EnergyChartProps) {
  return (
    <div>
      <div style={{ display: "flex", gap: 4, alignItems: "flex-end", height: 80 }}>
        {data.map((d, i) => (
          <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 2 }}>
            <div style={{ width: "100%", display: "flex", gap: 1, alignItems: "flex-end", height: 64 }}>
              <div style={{ flex: 1, background: B.navy, borderRadius: "2px 2px 0 0", height: `${(d.energy/100)*60}px`, opacity: 0.7 }}/>
              <div style={{ flex: 1, background: B.gold,  borderRadius: "2px 2px 0 0", height: `${(d.occ/100)*60}px`    }}/>
            </div>
            <span style={{ fontSize: 9, color: B.textLight }}>{d.label}</span>
          </div>
        ))}
      </div>
      <div style={{ display: "flex", gap: 16, marginTop: 10 }}>
        {([["Energy", B.navy, 0.7], ["Occupancy", B.gold, 1]] as [string, string, number][]).map(([lbl, col, op]) => (
          <div key={lbl} style={{ display: "flex", alignItems: "center", gap: 5 }}>
            <div style={{ width: 10, height: 10, background: col, borderRadius: 2, opacity: op }}/>
            <span style={{ fontSize: 11, color: B.textMuted }}>{lbl}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── MaintenanceList ──────────────────────────────────────────────────────────
interface MaintenanceListProps { items: MaintenanceItem[]; }
function MaintenanceList({ items }: MaintenanceListProps) {
  const priorityStyle = (p: MaintenanceItem["priority"]) => ({
    bg:    p === "high" ? B.redBg   : p === "medium" ? B.amberBg : B.cream,
    color: p === "high" ? B.red     : p === "medium" ? B.amber   : B.textMuted,
  });
  return (
    <div>
      {items.map((m, i) => {
        const ps = priorityStyle(m.priority);
        return (
          <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "9px 0", borderBottom: `1px solid ${B.border}` }}>
            <div>
              <span style={{ fontWeight: 700, fontSize: 13, color: B.navy }}>Room {m.room}</span>
              <span style={{ fontSize: 12, color: B.textMuted, marginLeft: 8 }}>{m.issue}</span>
            </div>
            <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
              <span style={{ fontSize: 10, padding: "2px 8px", borderRadius: 99, fontWeight: 700, background: ps.bg, color: ps.color }}>{m.priority.toUpperCase()}</span>
              <GoldBtn small>Assign</GoldBtn>
            </div>
          </div>
        );
      })}
    </div>
  );
}

// ─── LabourForecast ───────────────────────────────────────────────────────────
interface LabourForecastProps { labour: LabourData; }
function LabourForecast({ labour }: LabourForecastProps) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(7,1fr)", gap: 8 }}>
      {labour.days.map((day, i) => {
        const gap = labour.rostered[i] - labour.needed[i];
        return (
          <div key={day} style={{ background: gap < 0 ? B.redBg : B.greenBg, borderRadius: 10, padding: 10, textAlign: "center", border: `1px solid ${gap < 0 ? "#f5c6c6" : "#b7e4cf"}` }}>
            <p style={{ fontSize: 11, color: B.textMuted, marginBottom: 4 }}>{day}</p>
            <p style={{ fontSize: 18, fontWeight: 800, color: gap < 0 ? B.red : B.green, margin: 0 }}>{labour.rostered[i]}</p>
            <p style={{ fontSize: 10, color: B.textLight, margin: "2px 0" }}>need {labour.needed[i]}</p>
            {gap < 0 && <p style={{ fontSize: 10, color: B.red, fontWeight: 700, margin: 0 }}>{gap} FTE</p>}
          </div>
        );
      })}
    </div>
  );
}

// ─── OperationsTab ────────────────────────────────────────────────────────────
export function OperationsTab() {
  return (
    <div style={{ display: "grid", gap: 14 }}>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
        <Card>
          <SectionTitle>Energy vs Occupancy</SectionTitle>
          <EnergyChart data={operationsData.energyVsOcc}/>
        </Card>
        <Card>
          <SectionTitle>Maintenance Flags</SectionTitle>
          <MaintenanceList items={operationsData.maintenance}/>
        </Card>
      </div>
      <Card>
        <SectionTitle>Labour Forecast vs Roster — This Week</SectionTitle>
        <LabourForecast labour={operationsData.labour}/>
      </Card>
    </div>
  );
}