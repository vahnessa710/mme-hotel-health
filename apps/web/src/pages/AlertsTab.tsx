import { useState }       from "react";
import type { Alert }     from "@repo/shared/schemas/hotel";
import { Badge, GoldBtn } from "@repo/ui/components/primitives";

// ─── AIChat ───────────────────────────────────────────────────────────────────
// No Card wrapper — lives directly on the page surface.
// The gold border-t acts as a zone separator, not a framing device.
function AIChat() {
  const [query,    setQuery]    = useState<string>("");
  const [response, setResponse] = useState<string>("");
  const [loading,  setLoading]  = useState<boolean>(false);

  const ask = async (): Promise<void> => {
    if (!query.trim()) return;
    setLoading(true); setResponse("");
    try {
      const res = await fetch("/api/anthropic/v1/messages", {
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
    <div className="border-t border-gray-200 pt-8">
      <div className="flex items-center gap-2 mb-4">
        <span className="text-base" aria-hidden>🤖</span>
        <p className="text-sm font-semibold text-gray-900">Ask the Hotel AI</p>
      </div>

      <div className="flex gap-2">
        <input
          value={query}
          onChange={e => setQuery(e.target.value)}
          onKeyDown={e => e.key === "Enter" && ask()}
          placeholder='e.g. "Why is front desk score low?" or "What should I prioritise today?"'
          className="flex-1 px-3 py-2 border border-gray-200 rounded-md text-sm text-gray-900 placeholder:text-gray-400 outline-none focus:border-gray-400 bg-white font-sans"
        />
        <GoldBtn onClick={ask} disabled={loading}>{loading ? "…" : "Ask"}</GoldBtn>
      </div>

      {/* Response sits in the flow — no coloured background fill, typography carries the weight */}
      {response && (
        <p className="mt-4 text-sm text-gray-700 leading-relaxed">
          {response}
        </p>
      )}
    </div>
  );
}

// ─── AlertsTab ────────────────────────────────────────────────────────────────
interface AlertsTabProps { alerts: Alert[]; onDismiss: (id: number) => void; }

export function AlertsTab({ alerts, onDismiss }: AlertsTabProps) {
  const activeCount = alerts.filter(a => !a.dismissed).length;

  return (
    <div>
      {/* Section header — typography only, no container */}
      <div className="flex justify-between items-baseline mb-6">
        <h2 className="text-base font-bold text-gray-900">All Alerts & AI Insights</h2>
        <span className="text-xs text-gray-400">{activeCount} active</span>
      </div>

      {/* Alert list — divide-y is a meaningful row separator, not decoration */}
      <div className="divide-y divide-gray-200">
        {alerts.map(a => (
          <div
            key={a.id}
            className={`flex gap-4 items-start py-4 ${a.dismissed ? "opacity-40" : ""}`}
          >
            <span className="text-xl mt-0.5" aria-hidden>{a.icon}</span>

            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-900 mb-1">{a.msg}</p>
              <div className="flex gap-2 items-center">
                <Badge type={a.type} />
                <span className="text-xs text-gray-400">{a.dept} · {a.time}</span>
              </div>
            </div>

            <div className="flex gap-2 shrink-0">
              <GoldBtn small>Action</GoldBtn>
              <button
                onClick={() => onDismiss(a.id)}
                className="text-xs px-3 py-1 text-gray-400 hover:text-gray-600 font-sans transition-colors"
              >
                Dismiss
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* AIChat zone — separated by border-t, not wrapped in a card */}
      <AIChat />
    </div>
  );
}