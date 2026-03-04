import { B }                              from "@repo/shared/tokens";
import type { Upsell }                    from "@repo/shared/schemas/guest";
import { Card, GoldBtn, SectionTitle }    from "@repo/ui/components/primitives";
import { SentimentBar }                   from "@repo/ui/components/charts";
import { guestData }                      from "../data";

// ─── UpsellCard ───────────────────────────────────────────────────────────────
interface UpsellCardProps { item: Upsell; }
function UpsellCard({ item }: UpsellCardProps) {
  return (
    <div style={{ background: B.goldBg, borderRadius: 10, padding: 14, border: `1px solid ${B.goldLight}` }}>
      <p style={{ fontSize: 11, color: B.amber, marginBottom: 6 }}>💡 {item.trigger}</p>
      <p style={{ fontSize: 13, fontWeight: 600, marginBottom: 10, color: B.navy }}>{item.offer}</p>
      <GoldBtn small>{item.action}</GoldBtn>
    </div>
  );
}

// ─── GuestExperienceTab ───────────────────────────────────────────────────────
export function GuestExperienceTab() {
  return (
    <div style={{ display: "grid", gap: 14 }}>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
        <Card>
          <SectionTitle>Sentiment by Touchpoint</SectionTitle>
          {guestData.sentiment.map((s, i) => <SentimentBar key={i} label={s.label} value={s.value}/>)}
        </Card>
        <Card>
          <SectionTitle>Recent Review Themes</SectionTitle>
          {guestData.reviewThemes.map((t, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "9px 0", borderBottom: `1px solid ${B.border}` }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <span>{t.pos ? "😊" : "😟"}</span>
                <span style={{ fontSize: 13, color: B.textPrimary }}>{t.theme}</span>
              </div>
              <span style={{ fontSize: 11, color: B.textLight }}>{t.count} mentions</span>
            </div>
          ))}
        </Card>
      </div>
      <Card>
        <SectionTitle>AI-Triggered Upsell Opportunities</SectionTitle>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 10 }}>
          {guestData.upsells.map((u, i) => <UpsellCard key={i} item={u}/>)}
        </div>
      </Card>
    </div>
  );
}