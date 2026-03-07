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
  { room: "Deluxe King",  current: "$289", recommended: "$339", reason: "Grand Prix — 96% occ forecast Fri" },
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

// ─── Shared primitives ────────────────────────────────────────────────────────
const SectionLabel = ({ children }: { children: React.ReactNode }) => (
  <h2 className="text-lg font-bold text-gray-900 mb-6">{children}</h2>
);

const Delta = ({ actual, budget, prefix = "" }: { actual: number; budget: number; prefix?: string }) => {
  const diff = actual - budget;
  const pct  = ((diff / budget) * 100).toFixed(1);
  const pos  = diff >= 0;
  return (
    <span className={`text-sm font-bold ${pos ? "text-emerald-600" : "text-red-500"}`}>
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
      <div className="flex justify-between items-baseline mb-2 flex-wrap gap-2">
        <SectionLabel>Channel Mix</SectionLabel>
        <p className="text-sm text-red-500 font-bold mb-4">
          ${Math.round(totalComm).toLocaleString()} OTA commission ({((totalComm / totalRev) * 100).toFixed(1)}%)
        </p>
      </div>

      {/* Desktop */}
      <div className="hidden sm:block divide-y divide-gray-100">
        {lastNight.channelMix.map((c, i) => (
          <div key={i} className="py-4 flex items-center gap-6">
            <div className="w-32 shrink-0">
              <p className="text-base font-bold text-gray-900">{c.channel}</p>
              <p className="text-sm font-medium text-gray-500">{c.pct}% of mix</p>
            </div>
            <div className="flex-1">
              <div className="h-2.5 bg-gray-100 rounded-full overflow-hidden">
                <div className="h-full rounded-full transition-all duration-500" style={{
                  width: `${c.pct}%`,
                  background: c.channel === "Direct" ? "#059669" : c.commission ? "#d97706" : "#1f2937",
                }}/>
              </div>
            </div>
            <div className="text-right w-48 shrink-0">
              <p className="text-base font-bold text-gray-900">${c.rev.toLocaleString()}</p>
              <p className={`text-sm font-semibold ${c.commission ? "text-red-500" : "text-emerald-600"}`}>
                {c.commission
                  ? `${c.commission}% = $${Math.round(c.rev * c.commission / 100).toLocaleString()} lost`
                  : "No commission"}
              </p>
            </div>
            <p className={`text-sm font-bold w-12 text-right shrink-0 ${c.trend > 0 ? "text-emerald-600" : c.trend < 0 ? "text-red-500" : "text-gray-400"}`}>
              {c.trend > 0 ? `+${c.trend}%` : c.trend < 0 ? `${c.trend}%` : "—"}
            </p>
          </div>
        ))}
      </div>

      {/* Mobile */}
      <div className="sm:hidden flex flex-col gap-2">
        {lastNight.channelMix.map((c, i) => (
          <div key={i} className="py-4 border-b border-gray-100 last:border-0">
            <div className="flex justify-between items-baseline mb-3">
              <div>
                <p className="text-base font-bold text-gray-900">{c.channel}</p>
                <p className="text-sm font-medium text-gray-500">{c.pct}% of mix</p>
              </div>
              <div className="text-right">
                <p className="text-base font-bold text-gray-900">${c.rev.toLocaleString()}</p>
                <p className={`text-sm font-bold ${c.trend > 0 ? "text-emerald-600" : c.trend < 0 ? "text-red-500" : "text-gray-400"}`}>
                  {c.trend > 0 ? `+${c.trend}%` : c.trend < 0 ? `${c.trend}%` : "—"} trend
                </p>
              </div>
            </div>
            <div className="h-2.5 bg-gray-100 rounded-full overflow-hidden mb-2">
              <div className="h-full rounded-full transition-all" style={{
                width: `${c.pct}%`,
                background: c.channel === "Direct" ? "#059669" : c.commission ? "#d97706" : "#1f2937",
              }}/>
            </div>
            <p className={`text-sm font-semibold ${c.commission ? "text-red-500" : "text-emerald-600"}`}>
              {c.commission
                ? `${c.commission}% commission = $${Math.round(c.rev * c.commission / 100).toLocaleString()} lost`
                : "No commission"}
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
    <div className="flex flex-col h-full">
      <div className="flex justify-between items-baseline mb-2 flex-wrap gap-2">
        <SectionLabel>Ancillary Revenue</SectionLabel>
        <div className="text-right mb-4">
          <p className="text-3xl sm:text-4xl font-extrabold text-gray-900 leading-none mb-1">${total.toLocaleString()}</p>
          <Delta actual={total} budget={totalBudget} prefix="$" />
        </div>
      </div>

      {/* Desktop */}
      <div className="hidden sm:block divide-y divide-gray-100 flex-1">
        {lastNight.pos.map((p, i) => {
          const over = p.rev >= p.budget;
          return (
            <div key={i} className="py-4 flex items-center gap-4">
              <span className="text-2xl w-8 shrink-0 text-center">{p.icon}</span>
              <p className="text-base font-bold text-gray-900 w-36 shrink-0">{p.outlet}</p>
              <div className="flex-1">
                <div className="h-2.5 bg-gray-100 rounded-full overflow-hidden">
                  <div className="h-full rounded-full transition-all duration-500" style={{
                    width: `${Math.min((p.rev / p.budget) * 100, 100)}%`,
                    background: over ? "#059669" : "#d97706",
                  }}/>
                </div>
              </div>
              <div className="text-right w-36 shrink-0">
                <p className="text-base font-bold text-gray-900">${p.rev.toLocaleString()}</p>
                <Delta actual={p.rev} budget={p.budget} prefix="$" />
              </div>
            </div>
          );
        })}
      </div>

      {/* Mobile */}
      <div className="sm:hidden flex flex-col gap-2">
        {lastNight.pos.map((p, i) => {
          const over = p.rev >= p.budget;
          return (
            <div key={i} className="py-4 border-b border-gray-100 last:border-0">
              <div className="flex justify-between items-baseline mb-3">
                <div className="flex items-center gap-3">
                  <span className="text-xl">{p.icon}</span>
                  <p className="text-base font-bold text-gray-900">{p.outlet}</p>
                </div>
                <div className="text-right">
                  <p className="text-base font-bold text-gray-900">${p.rev.toLocaleString()}</p>
                  <Delta actual={p.rev} budget={p.budget} prefix="$" />
                </div>
              </div>
              <div className="h-2.5 bg-gray-100 rounded-full overflow-hidden">
                <div className="h-full rounded-full transition-all" style={{
                  width: `${Math.min((p.rev / p.budget) * 100, 100)}%`,
                  background: over ? "#059669" : "#d97706",
                }}/>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-6 bg-amber-50 rounded-lg p-4 border border-amber-100">
        <p className="text-sm text-amber-800 font-bold">
          💆 Spa $360 below budget — rain + late flights tonight. Pre-arrival offer via Duve recommended.
        </p>
      </div>
    </div>
  );
}

// ─── Zone 2a: Today's Drivers ─────────────────────────────────────────────────
function TodayDrivers() {
  const today = forecast.find(d => d.day === "Wed");
  
  // MOCK LOGIC: We assume Wednesday is a great day (Aus Tech Expo = High RevPAR)
  const isUp = true; 
  const trendColor = isUp ? "text-emerald-500" : "text-rose-500";

  return (
    <div className="flex flex-col h-full">
      <div className="flex justify-between items-start mb-6 gap-4">
        <div className="flex-1">
          <SectionLabel>Today's Drivers</SectionLabel>
        </div>
        <div className="text-right shrink-0">
          {/* Main number reverted to high-contrast slate for maximum readability */}
          <p className="text-3xl sm:text-4xl font-extrabold text-slate-900 leading-none mb-1.5">
            ${today?.rev}
          </p>
          {/* Trend indicator provides the color and context */}
          <p className={`text-xs font-bold mb-1 ${trendColor}`}>
            {isUp ? "▲" : "▼"} 12% vs target
          </p>
          <p className="text-xs sm:text-sm font-medium text-slate-500">RevPAR · Wed 5 Mar</p>
        </div>
      </div>
      
      <div className="divide-y divide-gray-100 mt-2">
        {today?.events.map((e, i) => (
          <div key={i} className="py-4 flex items-center gap-4">
            <span className="text-2xl">{e.icon}</span>
            <p className="text-base font-medium text-slate-800">{e.label}</p>
          </div>
        ))}
        <div className="py-4 flex items-center gap-4 flex-wrap">
          <span className="text-2xl">✈️</span>
          <p className="text-base font-medium text-slate-800">340 late-flight arrivals</p>
          <p className="text-sm font-bold text-emerald-600 sm:ml-auto bg-emerald-50 px-3 py-1 rounded-md border border-emerald-100">
            +22% room service
          </p>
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
      <p className="text-sm font-medium text-gray-500 mb-8 -mt-4">
        Overview shows occupancy %; this shows revenue per available room
      </p>
      
      <div className="flex gap-3 items-end h-48">
        {forecast.map((d, i) => {
          const hasEvents = d.events.length > 0;
          const isHigh    = d.occ >= 90;
          const heightPct = max > 0 ? (d.rev / max) * 100 : 0;
          
          return (
            <div key={i} className="flex-1 flex flex-col items-center gap-2 h-full justify-end min-w-0">
              {isHigh && <span className="text-xs font-bold text-emerald-600">{d.occ}%</span>}
              
              <div className="w-full rounded-t-md transition-all duration-500" style={{
                height: `${heightPct}%`,
                background: hasEvents ? "#d97706" : "#1f2937",
                opacity: hasEvents ? 1 : 0.3,
                minHeight: "4px"
              }}/>
              
              <span className="text-xs font-bold text-gray-600 mt-1">{d.day}</span>
              <div className="flex flex-wrap justify-center gap-1 mt-1">
                {d.events.map((e, j) => (
                  <span key={j} title={e.label} className="text-sm">{e.icon}</span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
      
      <div className="flex gap-8 mt-6">
        <div className="flex items-center gap-3">
          <div className="w-3.5 h-3.5 rounded bg-amber-600"/>
          <span className="text-sm font-medium text-gray-600">Event-driven</span>
        </div>
        <div className="flex items-center gap-3">
          <div className="w-3.5 h-3.5 rounded bg-gray-800 opacity-30"/>
          <span className="text-sm font-medium text-gray-600">Standard demand</span>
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
      <div className="flex justify-between items-baseline mb-4 flex-wrap gap-2">
        <SectionLabel>MICE Pipeline — This Week</SectionLabel>
        <p className="text-sm text-gray-600 font-bold mb-4">
          {confRooms} rooms · ${confFb.toLocaleString()} F&B confirmed
        </p>
      </div>

      <div className="hidden sm:block divide-y divide-gray-100">
        {mice.map((m, i) => (
          <div key={i} className="py-4 flex items-center justify-between">
            <div>
              <div className="flex items-center gap-3 mb-1 flex-wrap">
                <p className="text-base font-bold text-gray-900">{m.name}</p>
                <span className={`text-xs font-extrabold px-2.5 py-1 rounded-md uppercase tracking-wider ${
                  m.status === "confirmed" ? "text-emerald-800 bg-emerald-100" : "text-amber-800 bg-amber-100"
                }`}>
                  {m.status}
                </span>
              </div>
              <p className="text-sm font-medium text-gray-500">{m.date}</p>
            </div>
            <div className="text-right shrink-0 ml-4 flex gap-8 items-center">
              <p className="text-base font-bold text-gray-900">🛏 {m.rooms} rooms</p>
              <p className="text-base text-emerald-600 font-bold bg-emerald-50 px-3 py-1.5 rounded-lg">
                🍽 ${m.fbRev.toLocaleString()} F&B
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="sm:hidden flex flex-col gap-2">
        {mice.map((m, i) => (
          <div key={i} className="py-4 border-b border-gray-100 last:border-0">
            <div className="flex justify-between items-start mb-2">
              <p className="text-base font-bold text-gray-900 pr-2">{m.name}</p>
              <span className={`text-xs font-extrabold px-2.5 py-1 rounded-md shrink-0 uppercase tracking-wider ${
                m.status === "confirmed" ? "text-emerald-800 bg-emerald-100" : "text-amber-800 bg-amber-100"
              }`}>
                {m.status}
              </span>
            </div>
            <p className="text-sm font-medium text-gray-500 mb-4">{m.date}</p>
            <div className="flex gap-4">
              <p className="text-base font-bold text-gray-900">🛏 {m.rooms} rooms</p>
              <p className="text-base text-emerald-600 font-bold">🍽 ${m.fbRev.toLocaleString()} F&B</p>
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
      <div className="flex justify-between items-baseline mb-4 flex-wrap gap-2">
        <SectionLabel>IDeaS Pricing Recommendations</SectionLabel>
        <p className="text-sm font-medium text-gray-500 mb-4">Action these directly in IDeaS</p>
      </div>

      <div className="hidden sm:block divide-y divide-gray-100">
        {pricingRecs.map((r, i) => (
          <div key={i} className="py-4 flex items-center justify-between">
            <div>
              <p className="text-base font-bold text-gray-900 mb-1">{r.room}</p>
              <p className="text-sm font-medium text-gray-500">{r.reason}</p>
            </div>
            <div className="flex items-baseline gap-4 shrink-0 ml-8 bg-gray-50 px-6 py-3 rounded-xl border border-gray-100">
              <span className="text-sm font-bold text-gray-400 line-through">{r.current}</span>
              <span className="text-3xl font-extrabold text-gray-900 leading-none">{r.recommended}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="sm:hidden flex flex-col gap-2">
        {pricingRecs.map((r, i) => (
          <div key={i} className="py-5 border-b border-gray-100 last:border-0">
            <div className="flex justify-between items-start mb-2">
              <p className="text-base font-bold text-gray-900">{r.room}</p>
              <div className="flex items-baseline gap-3 shrink-0 ml-4">
                <span className="text-sm font-bold text-gray-400 line-through">{r.current}</span>
                <span className="text-3xl font-extrabold text-gray-900 leading-none">{r.recommended}</span>
              </div>
            </div>
            <p className="text-sm font-medium text-gray-500">{r.reason}</p>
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
  const inputRef                = useRef<HTMLInputElement>(null);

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
      <div className="flex items-baseline justify-between mb-1">
        <SectionLabel>Revenue Intelligence</SectionLabel>
      </div>
      <p className="text-sm font-medium text-gray-500 -mt-5 mb-6">
        Ask anything about the data on this tab
      </p>

      {messages.length === 0 && (
        <div className="flex flex-wrap gap-3 mb-8">
          {SUGGESTED.map((s, i) => (
            <button
              key={i}
              onClick={() => { send(s); inputRef.current?.focus(); }}
              className="text-sm font-medium text-gray-700 border border-gray-300 rounded-full px-5 py-2.5 hover:border-gray-500 hover:bg-gray-50 hover:text-gray-900 transition-colors bg-white cursor-pointer shadow-sm"
            >
              {s}
            </button>
          ))}
        </div>
      )}

      {messages.length > 0 && (
        <div className="mb-6 max-h-[400px] overflow-y-auto divide-y divide-gray-100 pr-4">
          {messages.map((m, i) => (
            <div key={i} className={`py-5 flex gap-4 ${m.role === "user" ? "flex-row-reverse" : "flex-row"}`}>
              <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 font-bold text-sm ${
                m.role === "user" ? "bg-gray-900 text-white" : "bg-blue-100 text-blue-700"
              }`}>
                {m.role === "user" ? "You" : "AI"}
              </div>
              <p className={`text-base leading-relaxed pt-2 ${m.role === "user" ? "text-gray-900 font-bold text-right" : "text-gray-700"}`}>
                {m.text}
              </p>
            </div>
          ))}
          {loading && (
            <div className="py-5 flex gap-4">
              <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center shrink-0 font-bold text-sm">
                AI
              </div>
              <p className="text-base text-gray-500 pt-2 animate-pulse font-medium">Thinking…</p>
            </div>
          )}
          <div ref={bottomRef} />
        </div>
      )}

      <div className="flex items-center gap-4 rounded-xl border border-gray-300 bg-white shadow-sm px-5 py-4 focus-within:border-blue-500 focus-within:ring-1 focus-within:ring-blue-500 transition-all">
        <svg
          className="w-5 h-5 text-gray-400 shrink-0"
          fill="none" stroke="currentColor" strokeWidth={2}
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round"
            d="M16.862 3.487a2.25 2.25 0 1 1 3.182 3.182L7.5 19.213l-4 1 1-4 12.362-12.726z"/>
        </svg>
        <input
          ref={inputRef}
          type="text"
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === "Enter" && send(input)}
          placeholder="Ask a question about revenue…"
          className="flex-1 text-base font-medium text-gray-900 placeholder-gray-400 bg-transparent outline-none min-w-0"
        />
        <button
          onClick={() => send(input)}
          disabled={!input.trim() || loading}
          className={`shrink-0 flex items-center gap-2 text-sm font-bold uppercase tracking-wider px-5 py-2.5 rounded-lg transition-colors cursor-pointer border-none
            ${input.trim() && !loading
              ? "bg-gray-900 text-white hover:bg-gray-700"
              : "bg-gray-100 text-gray-400 cursor-not-allowed"
            }`}
        >
          {loading ? (
            <span className="animate-pulse">…</span>
          ) : (
            <>
              Send
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={3} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12h15m0 0-6-6m6 6-6 6"/>
              </svg>
            </>
          )}
        </button>
      </div>
    </div>
  );
}

// ─── RevenueTab ───────────────────────────────────────────────────────────────
export default function RevenueTab() {
  return (
    <div className="flex flex-col gap-6">

      {/* Row 1: Today Drivers & Forecast enclosed in a card */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-8">
        <div className="flex flex-col lg:grid lg:grid-cols-2 gap-0">
          <div className="pb-8 lg:pb-0 lg:pr-12">
            <TodayDrivers />
          </div>
          <div className="border-t lg:border-t-0 lg:border-l border-gray-100 pt-8 lg:pt-0 lg:pl-12">
            <RevParForecast />
          </div>
        </div>
      </div>

      {/* Row 2: Last Night enclosed in a card */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-8">
        <div className="flex flex-col lg:grid lg:grid-cols-2 gap-0">
          <div className="pb-8 lg:pb-0 lg:pr-12">
            <ChannelMixSection />
          </div>
          <div className="border-t lg:border-t-0 lg:border-l border-gray-100 pt-8 lg:pt-0 lg:pl-12">
            <AncillarySection />
          </div>
        </div>
      </div>

      {/* Row 3: Pipeline & Pricing enclosed in a card */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-8">
        <div className="flex flex-col lg:grid lg:grid-cols-2 gap-0">
          <div className="pb-8 lg:pb-0 lg:pr-12">
            <MicePipeline />
          </div>
          <div className="border-t lg:border-t-0 lg:border-l border-gray-100 pt-8 lg:pt-0 lg:pl-12">
            <PricingRecs />
          </div>
        </div>
      </div>

      {/* Row 4: AI Chat enclosed in a standalone card */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-8 mb-10">
        <AiChat />
      </div>

    </div>
  );
}