import type { LocalEvent, FlightArrival, WeatherDay } from "@repo/shared/schemas/external";
import type { CompetitorRate }                        from "@repo/shared/schemas/revenue";
import { SectionTitle }                               from "@repo/ui/components/primitives";
import { externalData, revenueData }                  from "../data";

// ─── Shared ───────────────────────────────────────────────────────────────────
const IMPACT_PILL: Record<LocalEvent["impact"], string> = {
  high:   "bg-red-50 text-red-700 border border-red-100",
  medium: "bg-amber-50 text-amber-700 border border-amber-100",
  low:    "bg-emerald-50 text-emerald-700 border border-emerald-100",
};
const EVENT_ICON: Record<LocalEvent["type"], string> = {
  sports:           "🏎️",
  concert:          "🎵",
  expo:             "🏢",
  "public-holiday": "🎉",
};
const WEATHER_ICON: Record<WeatherDay["condition"], string> = {
  sunny:  "☀️",
  cloudy: "⛅",
  rainy:  "🌧️",
};

// ─── Insight callout ─────────────────────────────────────────────────────────
function Insight({ intent = "amber", children }: {
  intent?: "amber" | "green" | "red";
  children: React.ReactNode;
}) {
  const styles = {
    amber: "bg-amber-50 border-amber-100 text-amber-800",
    green: "bg-emerald-50 border-emerald-100 text-emerald-800",
    red:   "bg-red-50 border-red-100 text-red-800",
  }[intent];

  return (
    <div className={`border rounded-lg p-4 mt-6 ${styles}`}>
      <p className="text-sm font-medium m-0 leading-relaxed">
        {children}
      </p>
    </div>
  );
}

// ─── WeatherStrip ─────────────────────────────────────────────────────────────
function WeatherStrip({ weather }: { weather: WeatherDay[] }) {
  return (
    <>
      <div className="grid grid-cols-4 sm:grid-cols-7 gap-6">
        {weather.map((w, i) => (
          <div key={i} className="text-center bg-gray-50 rounded-xl p-4 border border-gray-100 transition-colors hover:border-gray-200">
            <p className="text-sm font-bold text-gray-500 mb-2 m-0 uppercase tracking-wider">{w.day}</p>
            <span className="text-3xl block my-2">{WEATHER_ICON[w.condition]}</span>
            <p className="text-lg font-extrabold text-gray-900 m-0">{w.high}°</p>
            <p className="text-sm font-bold text-gray-400 m-0">{w.low}°</p>
            {w.spaLift && (
              <span className="text-[10px] font-extrabold text-amber-700 bg-amber-100 px-2 py-0.5 rounded uppercase tracking-wider mt-3 inline-block">
                SPA ↑
              </span>
            )}
          </div>
        ))}
      </div>
      <Insight intent="amber">
        <span className="font-bold">💡 Weather Trigger:</span> Rain forecast Wed–Thu — <strong>Spa package push recommended.</strong> Doohly signage auto-triggered for lobby screens.
      </Insight>
    </>
  );
}

// ─── EventRow ─────────────────────────────────────────────────────────────────
function EventRow({ event }: { event: LocalEvent }) {
  return (
    <div className="flex items-center gap-4 py-4">
      <span className="text-2xl w-8 text-center shrink-0">{EVENT_ICON[event.type]}</span>
      <div className="flex-1 min-w-0">
        <p className="text-base font-bold text-gray-900 truncate m-0">{event.name}</p>
        <p className="text-sm font-medium text-gray-500 mt-1 m-0">{event.date} · {event.venue}</p>
      </div>
      <div className="text-right shrink-0">
        <span className={`text-[11px] px-2.5 py-1 rounded-md font-extrabold tracking-wider ${IMPACT_PILL[event.impact]}`}>
          {event.impact.toUpperCase()}
        </span>
        <p className="text-sm font-bold text-emerald-600 mt-2 m-0">+{event.occLift}% occ</p>
      </div>
    </div>
  );
}

// ─── FlightList ───────────────────────────────────────────────────────────────
function FlightList({ flights }: { flights: FlightArrival[] }) {
  const total = flights.reduce((s, f) => s + f.count, 0);
  return (
    <>
      <div className="flex justify-between items-baseline mb-6">
        <p className="text-sm font-bold text-gray-500 uppercase tracking-wider m-0">Tonight's late arrivals</p>
        <span className="text-3xl font-extrabold text-gray-900">{total} pax</span>
      </div>
      <div className="divide-y divide-gray-100">
        {flights.map((f, i) => (
          <div key={i} className="flex justify-between items-center py-4">
            <div className="flex items-center gap-4">
              <span className="text-2xl shrink-0">✈️</span>
              <div>
                <p className="text-base font-bold text-gray-900 m-0">{f.origin}</p>
                <p className="text-sm font-medium text-gray-500 mt-1 m-0">{f.terminal} · arrives {f.time}</p>
              </div>
            </div>
            <p className="text-base font-extrabold text-gray-900 shrink-0 ml-4 m-0 bg-gray-100 px-3 py-1 rounded-lg">{f.count} pax</p>
          </div>
        ))}
      </div>
      <Insight intent="amber">
        <span className="font-bold">💡 F&B Opportunity:</span> <strong>{total} late arrivals</strong> tonight — room service bundle pre-sent via Duve. Expected uplift +22%.
      </Insight>
    </>
  );
}

// ─── CompetitorTable ──────────────────────────────────────────────────────────
function CompetitorTable({ rates }: { rates: CompetitorRate[] }) {
  return (
    <>
      {/* Desktop: inline rows */}
      <div className="hidden sm:block divide-y divide-gray-100">
        {rates.map((r, i) => {
          const isUs = r.hotel.includes("Us");
          return (
            <div key={i} className="flex items-center justify-between py-4">
              <div>
                <p className={`text-base m-0 ${isUs ? "font-extrabold text-gray-900" : "font-bold text-gray-700"}`}>
                  {r.hotel}
                  {isUs && <span className="ml-3 text-[11px] font-extrabold text-amber-700 bg-amber-50 border border-amber-100 px-2 py-0.5 rounded-md tracking-wider">◆ OUR RATE</span>}
                </p>
                <p className="text-xs text-amber-400 mt-1 m-0 tracking-widest">{"★".repeat(r.stars)}</p>
              </div>
              <div className="text-right flex items-center gap-6">
                {!isUs && (
                  <p className={`text-sm font-bold m-0 bg-gray-50 px-3 py-1.5 rounded-lg ${r.position === "above" ? "text-emerald-600" : "text-red-500"}`}>
                    {r.position === "above" ? `▲ $${r.diff} cheaper` : `▼ $${Math.abs(r.diff)} pricier`}
                  </p>
                )}
                <p className={`text-xl font-extrabold m-0 w-16 ${isUs ? "text-gray-900" : "text-gray-700"}`}>
                  ${r.rate}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Mobile: stacked cards */}
      <div className="sm:hidden flex flex-col gap-2">
        {rates.map((r, i) => {
          const isUs = r.hotel.includes("Us");
          return (
            <div key={i} className="py-5 border-b border-gray-100 last:border-0">
              <div className="flex justify-between items-start">
                <div>
                  <p className={`text-base m-0 ${isUs ? "font-extrabold text-gray-900" : "font-bold text-gray-700"}`}>
                    {r.hotel}
                  </p>
                  <p className="text-xs text-amber-400 mt-1 mb-2 m-0 tracking-widest">{"★".repeat(r.stars)}</p>
                  {isUs && (
                    <span className="text-[11px] font-extrabold text-amber-700 bg-amber-50 border border-amber-100 px-2 py-0.5 rounded-md tracking-wider inline-block">◆ OUR RATE</span>
                  )}
                </div>
                <div className="text-right shrink-0 ml-4">
                  <p className={`text-2xl font-extrabold m-0 ${isUs ? "text-gray-900" : "text-gray-700"}`}>
                    ${r.rate}
                  </p>
                  {!isUs && (
                    <p className={`text-sm font-bold mt-2 m-0 ${r.position === "above" ? "text-emerald-600" : "text-red-500"}`}>
                      {r.position === "above" ? `▲ $${r.diff} cheaper` : `▼ $${Math.abs(r.diff)} pricier`}
                    </p>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <Insight intent="green">
        <span className="font-bold">💡 Market Positioning:</span> Competitive position is strong — <strong>$27 below Pullman</strong> while matching 5-star quality.
      </Insight>
    </>
  );
}

// ─── ExternalTab ──────────────────────────────────────────────────────────────
export function ExternalTab() {
  return (
    <div className="flex flex-col gap-6">

      {/* Zone 1 — Weather wrapped in Card */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-8">
        <SectionTitle>7-Day Weather Forecast</SectionTitle>
        <div className="mt-2">
          <WeatherStrip weather={externalData.weather} />
        </div>
      </div>

      {/* Zone 2 — Events + Flights wrapped in Card */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-8">
        <div className="flex flex-col lg:grid lg:grid-cols-2 gap-0">
          
          <div className="pb-10 lg:pb-0 lg:pr-12 lg:border-r border-gray-100">
            <SectionTitle>Upcoming Local Events</SectionTitle>
            <div className="divide-y divide-gray-100 mt-2">
              {externalData.events.map((e, i) => <EventRow key={i} event={e} />)}
            </div>
          </div>

          <div className="border-t lg:border-t-0 pt-10 lg:pt-0 lg:pl-12">
            <SectionTitle>Tonight's Flight Arrivals</SectionTitle>
            <div className="mt-2">
              <FlightList flights={externalData.flights} />
            </div>
          </div>

        </div>
      </div>

      {/* Zone 3 — Competitor rates wrapped in Card */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-8 mb-10">
        <SectionTitle>Competitor Rate Comparison — Tonight</SectionTitle>
        <div className="mt-2">
          <CompetitorTable rates={revenueData.competitorRates} />
        </div>
      </div>

    </div>
  );
}