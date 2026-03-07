import { useState }       from "react";
import type { Alert }     from "@repo/shared/schemas/hotel";
// We removed Badge because we are using the native-app text styling now!
import { PrimaryBtn }     from "@repo/ui/components/primitives";

// ─── AIChat ───────────────────────────────────────────────────────────────────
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
    // Responsive padding added (p-5 on mobile, p-8 on desktop)
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-5 md:p-8 mt-6">
      <div className="flex items-center gap-3 mb-6">
        <span className="text-2xl" aria-hidden>🤖</span>
        <h2 className="text-lg font-bold text-gray-900 m-0">Ask the Hotel AI</h2>
      </div>

      <div className="flex flex-col md:flex-row gap-3">
        <input
          value={query}
          onChange={e => setQuery(e.target.value)}
          onKeyDown={e => e.key === "Enter" && ask()}
          placeholder='e.g. "Why is front desk score low?"'
          className="flex-1 px-4 py-3 border border-gray-300 rounded-lg text-base font-medium text-gray-900 placeholder:text-gray-400 outline-none focus:border-gray-900 focus:ring-1 focus:ring-gray-900 bg-white transition-all shadow-sm"
        />
        <div className="shrink-0 md:w-32 [&>button]:w-full [&>button]:py-3 [&>button]:h-full">
          <PrimaryBtn onClick={ask} disabled={loading}>{loading ? "Thinking…" : "Ask AI"}</PrimaryBtn>
        </div>
      </div>

      {response && (
        <div className="mt-6 bg-gray-50 border border-gray-100 rounded-xl p-5">
          <p className="text-base text-gray-800 leading-relaxed font-medium m-0">
            {response}
          </p>
        </div>
      )}
    </div>
  );
}

// ─── AlertsTab ────────────────────────────────────────────────────────────────
interface AlertsTabProps { alerts: Alert[]; onDismiss: (id: number) => void; }

export function AlertsTab({ alerts, onDismiss }: AlertsTabProps) {
  const activeCount = alerts.filter(a => !a.dismissed).length;

  // Colors mapped specifically for the left-edge strips
  const edgeColor = {
    warning:  "bg-amber-500",
    critical: "bg-red-500",
    insight:  "bg-blue-500",
    positive: "bg-emerald-500"
  };

  const textColor = {
    warning:  "text-amber-600",
    critical: "text-red-600",
    insight:  "text-blue-600",
    positive: "text-emerald-600"
  };

  return (
    <div className="flex flex-col gap-6">
      
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-5 md:p-8">
        <div className="flex justify-between items-baseline mb-6 md:mb-8">
          <h2 className="text-lg font-extrabold text-gray-900 m-0">All Alerts & Insights</h2>
          <span className="text-xs md:text-sm font-bold text-gray-500 bg-gray-100 px-3 py-1 rounded-full">{activeCount} active</span>
        </div>

        <div className="divide-y divide-gray-100 -mx-2 md:mx-0">
          {alerts.map(a => (
            <div
              key={a.id}
              // Flex-col on mobile to give buttons room, flex-row on desktop
              className={`flex flex-col md:flex-row md:items-center justify-between gap-4 py-5 relative px-4 md:px-4 hover:bg-gray-50 transition-colors rounded-xl group ${a.dismissed ? "opacity-40 grayscale" : ""}`}
            >
              {/* Native App Left-Edge Color Strip */}
              <div className={`absolute left-0 top-4 bottom-4 w-1.5 rounded-r-md ${edgeColor[a.type as keyof typeof edgeColor] || "bg-gray-400"}`}></div>

              <div className="flex-1 min-w-0 pl-2">
                <p className="text-base font-bold text-gray-900 mb-1.5">{a.msg}</p>
                <div className="flex flex-wrap gap-2 items-center">
                  <p className={`text-[11px] font-extrabold uppercase tracking-wide m-0 ${textColor[a.type as keyof typeof textColor] || "text-gray-500"}`}>
                    {a.type}
                  </p>
                  <span className="text-gray-300">•</span>
                  <span className="text-sm font-medium text-gray-500">{a.dept} · {a.time}</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3 shrink-0 items-center justify-end pl-2 md:pl-0 mt-2 md:mt-0">
                <PrimaryBtn small outline={a.dismissed}>Action</PrimaryBtn>
                <button
                  onClick={() => onDismiss(a.id)}
                  className="text-sm px-4 py-2 text-gray-500 hover:text-gray-900 hover:bg-gray-200 bg-gray-100 rounded-md font-bold transition-colors border-none cursor-pointer"
                >
                  {a.dismissed ? "Dismissed" : "Dismiss"}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <AIChat />
    </div>
  );
}