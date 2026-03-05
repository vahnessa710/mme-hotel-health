import { useState, useRef, useEffect } from "react";

// ─── Mock data ────────────────────────────────────────────────────────────────
const lastNight = {
  date: "Tuesday 4 Mar",
  channelMix: [
    { channel: "Direct",      pct: 38, rev: 18400, commission: null, trend: +4 },
    { channel: "Booking.com", pct: 29, rev: 14100, commission: 15,   trend: -2 },
    { channel: "Expedia",     pct: 18, rev: 8700,  commission: 18,   trend:  0 },
    { channel: "Corporate",   pct: 15, rev: 7200,  commission: null, trend: +1 },
  ],
  pos: [
    { outlet: "Republic Tavern", rev: 8400, budget: 7200, icon: "🍺" },
    { outlet: "Trader Café",     rev: 1820, budget: 1600, icon: "☕" },
    { outlet: "Room Service",    rev: 3100, budget: 2200, icon: "🛎️" },
    { outlet: "Spa",             rev: 2640, budget: 3000, icon: "💆" },
    { outlet: "Minibar",         rev: 890,  budget: 800,  icon: "🧃" },
  ],
};

const forecast = [
  { day: "Mon", occ: 72, rev: 198, events: [{ icon: "🎉", label: "Labour Day" }, { icon: "✈️", label: "500 arrivals" }] },
  { day: "Tue", occ: 68, rev: 182, events: [] },
  { day: "Wed", occ: 81, rev: 241, events: [{ icon: "🏢", label: "Aus Tech Expo" }, { icon: "🌧️", label: "Rain — spa ↑" }] },
  { day: "Thu", occ: 79, rev: 228, events: [{ icon: "🌧️", label: "Rain — spa ↑" }] },
  { day: "Fri", occ: 96, rev: 318, events: [{ icon: "🏎️", label: "Grand Prix" }, { icon: "🍷", label: "Food & Wine" }] },
  { day: "Sat", occ: 99, rev: 347, events: [{ icon: "🏎️", label: "Grand Prix" }, { icon: "🎵", label: "Coldplay MCG" }, { icon: "☀️", label: "Fine weather" }] },
  { day: "Sun", occ: 88, rev: 274, events: [{ icon: "☀️", label: "Fine weather" }] },
];

const mice = [
  { name: "Aus Tech Expo",        date: "Wed 5 Mar",  rooms: 42, fbRev: 8400,  status: "confirmed" },
  { name: "Deloitte Offsite",     date: "Thu 6 Mar",  rooms: 18, fbRev: 3200,  status: "confirmed" },
  { name: "Grand Prix Corporate", date: "Fri–Sun",    rooms: 61, fbRev: 22000, status: "confirmed" },
  { name: "Medical Conference",   date: "Tue 11 Mar", rooms: 34, fbRev: 6800,  status: "tentative" },
];

const pricingRecs = [
  { room: "Deluxe King",    current: "$289", recommended: "$339", reason: "Grand Prix — 96% occ forecast Fri" },
  { room: "Junior Suite",   current: "$420", recommended: "$495", reason: "Coldplay demand spike Sat night" },
  { room: "Standard Queen", current: "$249", recommended: "$249", reason: "Competitive — hold rate" },
];

const DATA_CONTEXT = `
You are a hotel revenue analyst assistant for Mantra Melbourne Epping, a 5-star hotel in Melbourne, Australia.
Answer questions about last night's performance and the week ahead based on this data:

LAST NIGHT (${lastNight.date}):
Channel mix:
${lastNight.channelMix.map(c => `- ${c.channel}: $${c.rev.toLocaleString()} (${c.pct}% of mix)${c.commission ? `, ${c.commission}% commission = $${Math.round(c.rev * (c.commission ?? 0) / 100).toLocaleString()} cost` : ", no commission"}, trend: ${c.trend > 0 ? "+" : ""}${c.trend}%`).join("\n")}

Ancillary revenue vs budget:
${lastNight.pos.map(p => `- ${p.outlet}: $${p.rev.toLocaleString()} vs $${p.budget.toLocaleString()} budget (${p.rev >= p.budget ? "above" : "below"} by $${Math.abs(p.rev - p.budget).toLocaleString()})`).join("\n")}

MICE PIPELINE THIS WEEK:
${mice.map(m => `- ${m.name} (${m.date}): ${m.rooms} rooms, $${m.fbRev.toLocaleString()} F&B, status: ${m.status}`).join("\n")}

7-DAY REVPAR FORECAST:
${forecast.map(d => `- ${d.day}: $${d.rev} RevPAR, ${d.occ}% occ${d.events.length ? `, events: ${d.events.map(e => e.label).join(", ")}` : ""}`).join("\n")}

IDEAS PRICING RECOMMENDATIONS:
${pricingRecs.map(r => `- ${r.room}: current ${r.current}, recommended ${r.recommended}, reason: ${r.reason}`).join("\n")}

Be concise. Answer in 2–4 sentences max. If asked about something outside this data, say you can only speak to revenue data shown on the dashboard.
`.trim();

// ─── Shared primitives (mirrors OverviewTab patterns) ─────────────────────────
const SectionLabel = ({ children }: { children: React.ReactNode }) => (
  <p className="text-[11px] text-gray-400 uppercase tracking-widest mb-4">{children}</p>
);

const Delta = ({ actual, budget, prefix = "" }: { actual: number; budget: number; prefix?: string }) => {
  const diff = actual - budget;
  const pct  = ((diff / budget) * 100).toFixed(1);
  const pos  = diff >= 0;
  return (
    <span className={`text-[12px] font-medium ${pos ? "text-emerald-600" : "text-red-500"}`}>
      {pos ? "▲" : "▼"} {prefix}{Math.abs(diff).toFixed(0)} ({pos ? "+" : ""}{pct}%)
    </span>
  );
};

// ─── Zone 1a: Channel Mix ─────────────────────────────────────────────────────
function ChannelMixSection() {
  const totalComm = lastNight.channelMix
    .filter(c => c.commission)
    .reduce((s, c) => s + (c.rev * (c.commission ?? 0) / 100), 0);
  const totalRev = lastNight.channelMix.reduce((s, c) => s + c.rev, 0);

  return (
    <div>
      <div className="flex justify-between items-baseline mb-4">
        <SectionLabel>Channel Mix</SectionLabel>
        <p className="text-[11px] text-red-500 font-semibold mb-4">
          ${Math.round(totalComm).toLocaleString()} OTA commission ({((totalComm / totalRev) * 100).toFixed(1)}%)
        </p>
      </div>
      <div className="divide-y divide-gray-200">
        {lastNight.channelMix.map((c, i) => (
          <div key={i} className="py-3 flex items-center gap-4">
            <div className="w-28 shrink-0">
              <p className="text-sm font-medium text-gray-900">{c.channel}</p>
              <p className="text-[11px] text-gray-400">{c.pct}% of mix</p>
            </div>
            <div className="flex-1">
              <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                <div className="h-full rounded-full" style={{
                  width: `${c.pct}%`,
                  background: c.channel === "Direct" ? "#059669" : c.commission ? "#d97706" : "#0f1f3d",
                }}/>
              </div>
            </div>
            <div className="text-right w-40 shrink-0">
              <p className="text-sm font-semibold text-gray-900">${c.rev.toLocaleString()}</p>
              <p className={`text-[11px] font-semibold ${c.commission ? "text-red-500" : "text-emerald-600"}`}>
                {c.commission
                  ? `${c.commission}% = $${Math.round(c.rev * c.commission / 100).toLocaleString()} lost`
                  : "No commission"}
              </p>
            </div>
            <p className={`text-[12px] font-semibold w-8 text-right shrink-0 ${c.trend > 0 ? "text-emerald-600" : c.trend < 0 ? "text-red-500" : "text-gray-400"}`}>
              {c.trend > 0 ? `+${c.trend}%` : c.trend < 0 ? `${c.trend}%` : "—"}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Zone 1b: Ancillary Revenue ───────────────────────────────────────────────
function AncillarySection() {
  const total       = lastNight.pos.reduce((s, p) => s + p.rev, 0);
  const totalBudget = lastNight.pos.reduce((s, p) => s + p.budget, 0);
  return (
    <div>
      <div className="flex justify-between items-baseline mb-4">
        <SectionLabel>Ancillary Revenue by Outlet</SectionLabel>
        <div className="text-right mb-4">
          <p className="text-[32px] font-extrabold text-gray-900 leading-none">${total.toLocaleString()}</p>
          <Delta actual={total} budget={totalBudget} prefix="$" />
        </div>
      </div>
      <div className="divide-y divide-gray-200">
        {lastNight.pos.map((p, i) => {
          const over = p.rev >= p.budget;
          return (
            <div key={i} className="py-3 flex items-center gap-4">
              <span className="text-base w-5 shrink-0">{p.icon}</span>
              <p className="text-sm font-medium text-gray-900 w-24 shrink-0">{p.outlet}</p>
              <div className="flex-1">
                <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                  <div className="h-full rounded-full" style={{
                    width: `${Math.min((p.rev / p.budget) * 100, 100)}%`,
                    background: over ? "#059669" : "#d97706",
                  }}/>
                </div>
              </div>
              <div className="text-right w-32 shrink-0">
                <p className="text-sm font-semibold text-gray-900">${p.rev.toLocaleString()}</p>
                <Delta actual={p.rev} budget={p.budget} prefix="$" />
              </div>
            </div>
          );
        })}
      </div>
      <p className="text-[12px] text-amber-600 font-medium mt-4">
        💆 Spa $360 below budget — rain + late flights tonight. Pre-arrival offer via Duve recommended.
      </p>
    </div>
  );
}

// ─── Zone 2a: Today's Drivers ─────────────────────────────────────────────────
function TodayDrivers() {
  const today = forecast.find(d => d.day === "Wed");
  return (
    <div>
      <div className="flex justify-between items-baseline mb-4">
        <SectionLabel>What's Driving Today</SectionLabel>
        <div className="text-right mb-4">
          <p className="text-[32px] font-extrabold text-gray-900 leading-none">${today?.rev}</p>
          <p className="text-[11px] text-gray-400">RevPAR forecast · Wed 5 Mar</p>
        </div>
      </div>
      <div className="divide-y divide-gray-200">
        {today?.events.map((e, i) => (
          <div key={i} className="py-3 flex items-center gap-3">
            <span className="text-base">{e.icon}</span>
            <p className="text-sm text-gray-700">{e.label}</p>
          </div>
        ))}
        <div className="py-3 flex items-center gap-3">
          <span className="text-base">✈️</span>
          <p className="text-sm text-gray-700">340 late-flight arrivals tonight</p>
          <p className="text-[12px] font-semibold text-emerald-600 ml-auto">+22% room service</p>
        </div>
      </div>
    </div>
  );
}

// ─── Zone 2b: RevPAR Forecast ─────────────────────────────────────────────────
function RevParForecast() {
  const max = Math.max(...forecast.map(d => d.rev));
  return (
    <div>
      <SectionLabel>7-Day RevPAR Forecast</SectionLabel>
      <p className="text-[11px] text-gray-400 mb-6 -mt-2">
        Overview shows occupancy %; this shows revenue per available room
      </p>
      <div className="flex gap-2 items-end" style={{ height: 96 }}>
        {forecast.map((d, i) => {
          const hasEvents = d.events.length > 0;
          const isHigh    = d.occ >= 90;
          return (
            <div key={i} className="flex-1 flex flex-col items-center gap-1">
              {isHigh && <span className="text-[8px] font-bold text-emerald-600">{d.occ}%</span>}
              <div className="w-full rounded-t-sm" style={{
                height: `${(d.rev / max) * 64}px`,
                background: hasEvents ? "#d97706" : "#0f1f3d",
                opacity: hasEvents ? 1 : 0.25,
              }}/>
              <span className="text-[9px] text-gray-400">{d.day}</span>
              <div className="flex flex-wrap justify-center gap-px">
                {d.events.map((e, j) => (
                  <span key={j} title={e.label} className="text-[9px]">{e.icon}</span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
      <div className="flex gap-6 mt-4">
        <div className="flex items-center gap-2">
          <div className="w-2.5 h-2.5 rounded-sm bg-amber-600"/>
          <span className="text-[11px] text-gray-400">Event-driven</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-2.5 h-2.5 rounded-sm bg-gray-900 opacity-25"/>
          <span className="text-[11px] text-gray-400">Standard demand</span>
        </div>
      </div>
    </div>
  );
}

// ─── Zone 2c: MICE Pipeline ───────────────────────────────────────────────────
function MicePipeline() {
  const confRooms = mice.filter(m => m.status === "confirmed").reduce((s, m) => s + m.rooms, 0);
  const confFb    = mice.filter(m => m.status === "confirmed").reduce((s, m) => s + m.fbRev, 0);
  return (
    <div>
      <div className="flex justify-between items-baseline mb-4">
        <SectionLabel>MICE Pipeline — This Week</SectionLabel>
        <p className="text-[11px] text-gray-500 font-medium mb-4">
          {confRooms} rooms · ${confFb.toLocaleString()} F&B confirmed
        </p>
      </div>
      <div className="divide-y divide-gray-200">
        {mice.map((m, i) => (
          <div key={i} className="py-3 flex items-center justify-between">
            <div>
              <div className="flex items-center gap-2 mb-0.5">
                <p className="text-sm font-medium text-gray-900">{m.name}</p>
                <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${
                  m.status === "confirmed" ? "text-emerald-700 bg-emerald-50" : "text-amber-700 bg-amber-50"
                }`}>
                  {m.status}
                </span>
              </div>
              <p className="text-[11px] text-gray-400">{m.date}</p>
            </div>
            <div className="text-right">
              <p className="text-sm font-semibold text-gray-900">🛏 {m.rooms} rooms</p>
              <p className="text-[12px] text-emerald-600 font-semibold">🍽 ${m.fbRev.toLocaleString()} F&B</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Zone 3: Pricing Recs ────────────────────────────────────────────────────
function PricingRecs() {
  return (
    <div>
      <div className="flex justify-between items-baseline mb-4">
        <SectionLabel>IDeaS Pricing Recommendations</SectionLabel>
        <p className="text-[11px] text-gray-400 mb-4">Action these directly in IDeaS</p>
      </div>
      <div className="divide-y divide-gray-200">
        {pricingRecs.map((r, i) => (
          <div key={i} className="py-3 flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-900 mb-0.5">{r.room}</p>
              <p className="text-[11px] text-gray-400">{r.reason}</p>
            </div>
            <div className="flex items-baseline gap-2 shrink-0 ml-8">
              <span className="text-[11px] text-gray-400 line-through">{r.current}</span>
              <span className="text-[22px] font-extrabold text-gray-900 leading-none">{r.recommended}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Zone 4: AI Chat ─────────────────────────────────────────────────────────
type Message = { role: "user" | "assistant"; text: string };

const SUGGESTED = [
  "Why is spa revenue down?",
  "What's driving Friday's RevPAR?",
  "How much did OTA commissions cost last night?",
  "Which outlet beat budget by most?",
];

function AiChat() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput]       = useState("");
  const [loading, setLoading]   = useState(false);
  const bottomRef               = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  async function send(text: string) {
    if (!text.trim() || loading) return;
    const userMsg: Message = { role: "user", text };
    setMessages(prev => [...prev, userMsg]);
    setInput("");
    setLoading(true);
    try {
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          system: DATA_CONTEXT,
          messages: [...messages, userMsg].map(m => ({ role: m.role, content: m.text })),
        }),
      });
      const data  = await res.json();
      const reply = data.content?.find((b: { type: string }) => b.type === "text")?.text ?? "Sorry, no response.";
      setMessages(prev => [...prev, { role: "assistant", text: reply }]);
    } catch {
      setMessages(prev => [...prev, { role: "assistant", text: "Something went wrong. Please try again." }]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <SectionLabel>Revenue Intelligence</SectionLabel>
      <p className="text-[11px] text-gray-400 -mt-2 mb-6">Answers grounded in the data shown on this tab</p>

      {messages.length === 0 && (
        <div className="flex flex-wrap gap-2 mb-6">
          {SUGGESTED.map((s, i) => (
            <button key={i} onClick={() => send(s)}
              className="text-[11px] text-gray-500 border border-gray-200 rounded-full px-3 py-1.5 hover:border-gray-400 hover:text-gray-800 transition-colors bg-transparent cursor-pointer">
              {s}
            </button>
          ))}
        </div>
      )}

      {messages.length > 0 && (
        <div className="divide-y divide-gray-200 mb-6 max-h-72 overflow-y-auto">
          {messages.map((m, i) => (
            <div key={i} className={`py-3 flex gap-3 ${m.role === "user" ? "flex-row-reverse" : "flex-row"}`}>
              <div className={`text-[11px] font-bold shrink-0 mt-0.5 ${m.role === "user" ? "text-gray-400" : "text-gray-400"}`}>
                {m.role === "user" ? "You" : "AI"}
              </div>
              <p className={`text-sm leading-relaxed ${m.role === "user" ? "text-gray-900 font-medium text-right" : "text-gray-600"}`}>
                {m.text}
              </p>
            </div>
          ))}
          {loading && (
            <div className="py-3 flex gap-3">
              <span className="text-[11px] font-bold text-gray-400 shrink-0 mt-0.5">AI</span>
              <p className="text-sm text-gray-400">Thinking…</p>
            </div>
          )}
          <div ref={bottomRef}/>
        </div>
      )}

      <div className="flex items-center gap-3 border-t border-gray-200 pt-4">
        <input
          type="text"
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === "Enter" && send(input)}
          placeholder="Ask a question about revenue…"
          className="flex-1 text-sm text-gray-900 placeholder-gray-400 bg-transparent outline-none"
        />
        <button
          onClick={() => send(input)}
          disabled={!input.trim() || loading}
          className="text-[11px] font-bold text-gray-900 disabled:text-gray-300 cursor-pointer bg-transparent border-none transition-colors uppercase tracking-wide">
          Send
        </button>
      </div>
    </div>
  );
}

// ─── RevenueTab ───────────────────────────────────────────────────────────────
export default function RevenueTab() {
  return (
    <div className="flex flex-col gap-10">

      {/* Zone 1: Today & This Week — drivers + forecast side by side */}
      <div className="grid grid-cols-2 border-b border-gray-200 pb-10" style={{ gap: 0 }}>
        <div className="pr-16">
          <TodayDrivers />
        </div>
        <div className="border-l border-gray-200 pl-16">
          <RevParForecast />
        </div>
      </div>

      {/* Zone 2: Last Night — channel mix + ancillary side by side */}
      <div className="flex flex-col gap-10 pt-6">
        <div className="grid grid-cols-2" style={{ gap: 0 }}>
          <div className="pr-16">
            <ChannelMixSection />
          </div>
          <div className="border-l border-gray-200 pl-16">
            <AncillarySection />
          </div>
        </div>
        <div className="border-t border-gray-200 pt-10">
          <MicePipeline />
        </div>
      </div>

      {/* Zone 3: Pricing Signals */}
      <div className="border-t border-gray-200 pt-10">
        <PricingRecs />
      </div>

      {/* Zone 4: AI Chat */}
      <div className="border-t border-gray-200 pt-10">
        <AiChat />
      </div>

    </div>
  );
}