import { B }                              from "@repo/shared/tokens";
import { scoreColor, scoreBg }            from "@repo/shared/utils/scoreHelpers";
import type { KPI, Alert, Department }    from "@repo/shared/schemas/hotel";
import { Card, Badge, SectionTitle }      from "@repo/ui/components/primitives";
import { GaugeArc, MiniBarChart,
         DonutChart }                     from "@repo/ui/components/charts";
import { hotelData, revenueData }         from "../data";

// ─── KPIGrid ─────────────────────────────────────────────────────────────────
interface KPIGridProps { kpis: KPI[]; }
function KPIGrid({ kpis }: KPIGridProps) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 14 }}>
      {kpis.map((k, i) => (
        <Card key={i} style={{ borderTop: `3px solid ${k.up ? B.gold : B.red}` }}>
          <p style={{ fontSize: 11, color: B.textMuted, marginBottom: 4, letterSpacing: "0.3px" }}>{k.label.toUpperCase()}</p>
          <p style={{ fontSize: 26, fontWeight: 800, margin: "0 0 4px", color: B.navy }}>{k.value}</p>
          <p style={{ fontSize: 11, color: k.up ? B.green : B.red, margin: 0 }}>{k.sub}</p>
        </Card>
      ))}
    </div>
  );
}

// ─── DeptHealthGrid ───────────────────────────────────────────────────────────
interface DeptGridProps { depts: Department[]; }
function DeptHealthGrid({ depts }: DeptGridProps) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
      {depts.map((d, i) => (
        <div key={i} style={{ background: scoreBg(d.score), borderRadius: 9, padding: "10px 12px", border: `1px solid ${B.border}` }}>
          <p style={{ fontSize: 11, color: B.textMuted, margin: "0 0 3px" }}>{d.name}</p>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <span style={{ fontSize: 22, fontWeight: 800, color: scoreColor(d.score) }}>{d.score}</span>
            <span style={{ fontSize: 11, color: +d.trend > 0 ? B.green : +d.trend < 0 ? B.red : B.textLight }}>
              {d.trend !== "0" ? d.trend : "—"}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}

// ─── AlertFeed ────────────────────────────────────────────────────────────────
interface AlertFeedProps { alerts: Alert[]; onDismiss: (id: number) => void; }
function AlertFeed({ alerts, onDismiss }: AlertFeedProps) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 8, maxHeight: 230, overflowY: "auto" }}>
      {alerts.length === 0
        ? <p style={{ color: B.textLight, fontSize: 13 }}>All clear — no active alerts.</p>
        : alerts.map(a => (
          <div key={a.id} style={{ display: "flex", gap: 10, padding: 10, background: B.cream, borderRadius: 8, border: `1px solid ${B.border}`, alignItems: "flex-start" }}>
            <span style={{ fontSize: 15 }}>{a.icon}</span>
            <div style={{ flex: 1 }}>
              <p style={{ fontSize: 12, margin: "0 0 5px", color: B.textPrimary, lineHeight: 1.4 }}>{a.msg}</p>
              <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
                <Badge type={a.type}/>
                <span style={{ fontSize: 10, color: B.textLight }}>{a.dept} · {a.time}</span>
              </div>
            </div>
            <button onClick={() => onDismiss(a.id)} style={{ fontSize: 13, color: B.textLight, background: "none", border: "none", cursor: "pointer", padding: 2 }}>✕</button>
          </div>
        ))
      }
    </div>
  );
}

// ─── OverviewTab ──────────────────────────────────────────────────────────────
interface OverviewTabProps { alerts: Alert[]; onDismiss: (id: number) => void; }
export function OverviewTab({ alerts, onDismiss }: OverviewTabProps) {
  return (
    <div style={{ display: "grid", gap: 14 }}>
      <KPIGrid kpis={hotelData.kpis}/>
      <div style={{ display: "grid", gridTemplateColumns: "200px 1fr 1fr", gap: 14 }}>
        <Card style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", borderTop: `3px solid ${B.gold}` }}>
          <GaugeArc score={hotelData.healthScore}/>
          <p style={{ fontSize: 11, color: B.textMuted, marginTop: 8, textAlign: "center", lineHeight: 1.5 }}>Good overall health<br/>Front Desk needs attention</p>
        </Card>
        <Card>
          <SectionTitle>7-Day Occupancy Forecast</SectionTitle>
          <MiniBarChart data={revenueData.forecast} valueKey="occ" color={B.gold} label="Occupancy %"/>
        </Card>
        <Card>
          <SectionTitle>Booking Channel Mix</SectionTitle>
          <DonutChart channels={revenueData.channels}/>
        </Card>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
        <Card>
          <SectionTitle>Department Health</SectionTitle>
          <DeptHealthGrid depts={hotelData.depts}/>
        </Card>
        <Card>
          <SectionTitle>Live Alerts & Insights</SectionTitle>
          <AlertFeed alerts={alerts} onDismiss={onDismiss}/>
        </Card>
      </div>
    </div>
  );
}