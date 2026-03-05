import type { LocalEvent, FlightArrival, WeatherDay } from "@repo/shared/schemas/external";
import type { CompetitorRate }                        from "@repo/shared/schemas/revenue";
import { externalData, revenueData }                  from "../data";

// ─── Shared ───────────────────────────────────────────────────────────────────
const IMPACT_PILL: Record<LocalEvent["impact"], string> = {
  high:   "bg-red-50   text-red-600",
  medium: "bg-amber-50 text-amber-600",
  low:    "bg-green-50 text-green-600",
};
const EVENT_ICON: Record<LocalEvent["type"], string> = {
  sports:          "🏎️",
  concert:         "🎵",
  expo:            "🏢",
  "public-holiday":"🎉",
};
const WEATHER_ICON: Record<WeatherDay["condition"], string> = {
  sunny:  "☀️",
  cloudy: "⛅",
  rainy:  "🌧️",
};

// ─── SectionHeading ───────────────────────────────────────────────────────────
function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="text-xs font-semibold tracking-widest uppercase text-gray-400 mb-5">
      {children}
    </h2>
  );
}

// ─── Insight callout (replaces coloured panel fills) ─────────────────────────
// A single left-accent line communicates status without a filled box.
function Insight({ intent = "amber", children }: {
  intent?: "amber" | "green" | "red";
  children: React.ReactNode;
}) {
  const accent = { amber: "border-amber-400", green: "border-green-500", red: "border-red-500" }[intent];
  const text   = { amber: "text-amber-700",   green: "text-green-700",   red: "text-red-700"   }[intent];
  return (
    <p className={`border-l-2 ${accent} pl-3 text-xs ${text} mt-4`}>
      {children}
    </p>
  );
}

// ─── WeatherStrip ─────────────────────────────────────────────────────────────
function WeatherStrip({ weather }: { weather: WeatherDay[] }) {
  return (
    <>
      <div className="grid grid-cols-7 gap-3">
        {weather.map((w, i) => (
          <div key={i} className="text-center">
            <p className="text-[11px] text-gray-400 mb-1">{w.day}</p>
            <span className="text-xl">{WEATHER_ICON[w.condition]}</span>
            <p className="text-sm font-bold text-gray-900 mt-1">{w.high}°</p>
            <p className="text-[11px] text-gray-400">{w.low}°</p>
            {w.spaLift && (
              <p className="text-[9px] font-bold text-amber-500 mt-0.5">SPA ↑</p>
            )}
          </div>
        ))}
      </div>
      <Insight intent="amber">
        Rain forecast Wed–Thu — <strong>Spa package push recommended.</strong> Doohly signage auto-triggered for lobby screens.
      </Insight>
    </>
  );
}

// ─── EventRow ─────────────────────────────────────────────────────────────────
function EventRow({ event }: { event: LocalEvent }) {
  return (
    <div className="flex items-center gap-3 py-3">
      <span className="text-lg w-6 text-center">{EVENT_ICON[event.type]}</span>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-semibold text-gray-900 truncate">{event.name}</p>
        <p className="text-[11px] text-gray-400 mt-0.5">{event.date} · {event.venue}</p>
      </div>
      <div className="text-right shrink-0">
        <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${IMPACT_PILL[event.impact]}`}>
          {event.impact.toUpperCase()}
        </span>
        <p className="text-xs font-bold text-green-600 mt-1">+{event.occLift}% occ</p>
      </div>
    </div>
  );
}

// ─── FlightList ───────────────────────────────────────────────────────────────
function FlightList({ flights }: { flights: FlightArrival[] }) {
  const total = flights.reduce((s, f) => s + f.count, 0);
  return (
    <>
      <div className="flex justify-between items-baseline mb-4">
        <p className="text-xs text-gray-400">Tonight's late arrivals</p>
        <span className="text-2xl font-extrabold text-gray-900">{total} pax</span>
      </div>
      <div className="divide-y divide-gray-200">
        {flights.map((f, i) => (
          <div key={i} className="flex justify-between items-center py-3">
            <div className="flex items-center gap-2.5">
              <span className="text-base">✈️</span>
              <div>
                <p className="text-sm font-semibold text-gray-900">{f.origin}</p>
                <p className="text-[11px] text-gray-400 mt-0.5">{f.terminal} · arrives {f.time}</p>
              </div>
            </div>
            <p className="text-sm font-bold text-gray-900">{f.count} pax</p>
          </div>
        ))}
      </div>
      <Insight intent="amber">
        <strong>{total} late arrivals</strong> tonight — room service bundle pre-sent via Duve. Expected uplift +22%.
      </Insight>
    </>
  );
}

// ─── CompetitorTable ──────────────────────────────────────────────────────────
function CompetitorTable({ rates }: { rates: CompetitorRate[] }) {
  return (
    <>
      <div className="divide-y divide-gray-200">
        {rates.map((r, i) => {
          const isUs = r.hotel.includes("Us");
          return (
            <div key={i} className="flex items-center justify-between py-3">
              <div>
                <p className={`text-sm text-gray-900 ${isUs ? "font-extrabold" : "font-medium"}`}>
                  {r.hotel}
                  {isUs && <span className="ml-2 text-[10px] font-bold text-amber-500">◆ OUR RATE</span>}
                </p>
                <p className="text-[10px] text-gray-400 mt-0.5">{"★".repeat(r.stars)}</p>
              </div>
              <div className="text-right">
                <p className={`text-base font-extrabold ${isUs ? "text-gray-900" : "text-gray-700"}`}>
                  ${r.rate}
                </p>
                {!isUs && (
                  <p className={`text-[11px] font-bold mt-0.5 ${r.position === "above" ? "text-green-600" : "text-red-500"}`}>
                    {r.position === "above" ? `▲ $${r.diff} cheaper` : `▼ $${Math.abs(r.diff)} pricier`}
                  </p>
                )}
              </div>
            </div>
          );
        })}
      </div>
      <Insight intent="green">
        Competitive position is strong — <strong>$27 below Pullman</strong> while matching 5-star quality.
      </Insight>
    </>
  );
}

// ─── ExternalTab ──────────────────────────────────────────────────────────────
export function ExternalTab() {
  return (
    <div className="bg-white px-10 py-10">

      {/* Zone 1 — Weather */}
      <SectionHeading>7-Day Weather Forecast</SectionHeading>
      <WeatherStrip weather={externalData.weather} />

      {/* Zone 2 — Events + Flights (two columns, hairline divider) */}
      <div className="border-t border-gray-200 pt-10 mt-10 grid grid-cols-2 gap-0">

        <div className="pr-10">
          <SectionHeading>Upcoming Local Events</SectionHeading>
          <div className="divide-y divide-gray-200">
            {externalData.events.map((e, i) => <EventRow key={i} event={e} />)}
          </div>
        </div>

        <div className="border-l border-gray-200 pl-10">
          <SectionHeading>Tonight's Flight Arrivals</SectionHeading>
          <FlightList flights={externalData.flights} />
        </div>

      </div>

      {/* Zone 3 — Competitor rates */}
      <div className="border-t border-gray-200 pt-10 mt-10">
        <SectionHeading>Competitor Rate Comparison — Tonight</SectionHeading>
        <CompetitorTable rates={revenueData.competitorRates} />
      </div>

    </div>
  );
}