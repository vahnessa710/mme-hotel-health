import { B }                         from "@repo/shared/tokens";
import type { PricingRec }           from "@repo/shared/schemas/revenue";
import { Card, GoldBtn, SectionTitle } from "@repo/ui/components/primitives";
import { MiniBarChart, DonutChart }  from "@repo/ui/components/charts";
import { revenueData }               from "../data";

// ─── PricingCard ─────────────────────────────────────────────────────────────
interface PricingCardProps { rec: PricingRec; }
function PricingCard({ rec }: PricingCardProps) {
  return (
    <div style={{ background: B.goldBg, borderRadius: 10, padding: 14, border: `1px solid ${B.goldLight}` }}>
      <p style={{ fontSize: 12, fontWeight: 700, marginBottom: 6, color: B.navy }}>{rec.room}</p>
      <div style={{ display: "flex", gap: 10, alignItems: "center", marginBottom: 4 }}>
        <span style={{ fontSize: 12, color: B.textLight, textDecoration: "line-through" }}>{rec.current}</span>
        <span style={{ fontSize: 18, fontWeight: 800, color: B.navy }}>{rec.recommended}</span>
      </div>
      <p style={{ fontSize: 11, color: B.textMuted, margin: "0 0 10px" }}>{rec.reason}</p>
      <GoldBtn small>Apply Rate</GoldBtn>
    </div>
  );
}

// ─── RevenueTab ──────────────────────────────────────────────────────────────
export function RevenueTab() {
  return (
    <div style={{ display: "grid", gap: 14 }}>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
        <Card>
          <SectionTitle>RevPAR Trend (7 days)</SectionTitle>
          <MiniBarChart data={revenueData.forecast} valueKey="rev" color={B.green} label="RevPAR $"/>
        </Card>
        <Card>
          <SectionTitle>Booking Channel Mix</SectionTitle>
          <DonutChart channels={revenueData.channels}/>
          <div style={{ marginTop: 14, padding: "10px 12px", background: B.redBg, borderRadius: 8, border: "1px solid #f5c6c6" }}>
            <p style={{ fontSize: 12, color: B.red, margin: 0 }}>⚠️ OTA commission up <strong>18%</strong> vs last month. IDeaS recommends a direct channel incentive push.</p>
          </div>
        </Card>
      </div>
      <Card>
        <SectionTitle>IDeaS Pricing Recommendations</SectionTitle>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 10 }}>
          {revenueData.pricingRecs.map((r, i) => <PricingCard key={i} rec={r}/>)}
        </div>
      </Card>
    </div>
  );
}