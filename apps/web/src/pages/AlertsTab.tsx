import { useState }                    from "react";
import { B }                           from "@repo/shared/tokens";
import type { Alert }                  from "@repo/shared/schemas/hotel";
import { Card, Badge, GoldBtn }        from "@repo/ui/components/primitives";

// ─── AIChat ───────────────────────────────────────────────────────────────────
function AIChat() {
  const [query,    setQuery]    = useState<string>("");
  const [response, setResponse] = useState<string>("");
  const [loading,  setLoading]  = useState<boolean>(false);

  const ask = async (): Promise<void> => {
    if (!query.trim()) return;
    setLoading(true); setResponse("");
    try {
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514", max_tokens: 1000,
          system: `You are a hotel management AI for Mantra Melbourne Epping. Data: Health 82, Occ 76%, ADR $285, RevPAR $216. Sentiment: Rooms 87, F&B 74, Spa 91, Check-in 68. Issues: HVAC room 412, OTA commission +18%, F&B gap Friday. Top: Spa 94, Housekeeping 88. Weak: Front Desk 68. Reply in 2–4 concise actionable sentences.`,
          messages: [{ role: "user", content: query }],
        }),
      });
      const data = await res.json();
      setResponse(data.content?.[0]?.text ?? "Unable to get a response.");
    } catch {
      setResponse("AI service unavailable. Please try again.");
    }
    setLoading(false);
  };

  return (
    <Card style={{ border: `2px solid ${B.goldLight}` }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12 }}>
        <span style={{ fontSize: 16 }}>🤖</span>
        <p style={{ fontWeight: 700, fontSize: 13, color: B.navy, margin: 0 }}>Ask the Hotel AI</p>
      </div>
      <div style={{ display: "flex", gap: 10 }}>
        <input value={query} onChange={e => setQuery(e.target.value)}
          onKeyDown={e => e.key === "Enter" && ask()}
          placeholder='e.g. "Why is front desk score low?" or "What should I prioritise today?"'
          style={{ flex: 1, padding: "10px 12px", border: `1px solid ${B.border}`, borderRadius: 8, fontSize: 13, outline: "none", fontFamily: "inherit", background: B.cream, color: B.navy }}/>
        <GoldBtn onClick={ask} disabled={loading}>{loading ? "..." : "Ask"}</GoldBtn>
      </div>
      {response && (
        <div style={{ marginTop: 12, padding: "12px 14px", background: B.goldBg, borderRadius: 8, fontSize: 13, color: B.navy, lineHeight: 1.7, border: `1px solid ${B.goldLight}` }}>
          {response}
        </div>
      )}
    </Card>
  );
}

// ─── AlertsTab ────────────────────────────────────────────────────────────────
interface AlertsTabProps { alerts: Alert[]; onDismiss: (id: number) => void; }
export function AlertsTab({ alerts, onDismiss }: AlertsTabProps) {
  const activeCount = alerts.filter(a => !a.dismissed).length;
  return (
    <div style={{ display: "grid", gap: 10 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 4 }}>
        <p style={{ fontWeight: 800, fontSize: 16, color: B.navy }}>All Alerts & AI Insights</p>
        <span style={{ fontSize: 12, color: B.textLight }}>{activeCount} active</span>
      </div>
      {alerts.map(a => (
        <Card key={a.id} style={{ opacity: a.dismissed ? 0.4 : 1 }}>
          <div style={{ display: "flex", gap: 14, alignItems: "flex-start" }}>
            <span style={{ fontSize: 22 }}>{a.icon}</span>
            <div style={{ flex: 1 }}>
              <p style={{ fontWeight: 600, fontSize: 14, marginBottom: 6, color: B.navy }}>{a.msg}</p>
              <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                <Badge type={a.type}/>
                <span style={{ fontSize: 11, color: B.textLight }}>{a.dept} · {a.time}</span>
              </div>
            </div>
            <div style={{ display: "flex", gap: 8 }}>
              <GoldBtn small>Action</GoldBtn>
              <button onClick={() => onDismiss(a.id)} style={{ fontSize: 11, padding: "5px 12px", background: B.cream, border: `1px solid ${B.border}`, borderRadius: 7, cursor: "pointer", color: B.textMuted, fontFamily: "inherit" }}>Dismiss</button>
            </div>
          </div>
        </Card>
      ))}
      <AIChat/>
    </div>
  );
}