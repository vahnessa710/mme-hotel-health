import { scoreColor }                        from "@repo/shared/utils/scoreHelpers";
import type { KPI, Alert, Department }       from "@repo/shared/schemas/hotel";
import { GaugeArc, MiniBarChart, DonutChart } from "@repo/ui/components/charts";
import { hotelData, revenueData }            from "../data";

// ─── KPIGrid ──────────────────────────────────────────────────────────────────
interface KPIGridProps { kpis: KPI[]; }
function KPIGrid({ kpis }: KPIGridProps) {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
      {kpis.map((k, i) => (
        <div key={i} className="bg-white rounded-xl border border-gray-200 p-4 md:p-6 shadow-sm">
          <p className="text-xs md:text-sm font-bold text-slate-500 mb-1 md:mb-2 uppercase tracking-wider">{k.label}</p>
          <p className="text-2xl md:text-4xl font-extrabold text-slate-900 leading-none mb-2 md:mb-3">{k.value}</p>
          {/* Peg matching: emerald-500 and rose-500 for trends */}
          <p className={`text-xs md:text-sm font-bold ${k.up ? "text-emerald-500" : "text-rose-500"}`}>
            {k.up ? "▲" : "▼"} {k.sub}
          </p>
        </div>
      ))}
    </div>
  );
}

// ─── DeptHealthGrid ───────────────────────────────────────────────────────────
interface DeptGridProps { depts: Department[]; }
function DeptHealthGrid({ depts }: DeptGridProps) {
  return (
    <div className="divide-y divide-gray-100">
      {depts.map((d, i) => (
        <div key={i} className="flex items-center justify-between py-3 md:py-4">
          <p className="text-sm md:text-base font-bold text-slate-700">{d.name}</p>
          <div className="flex items-center gap-4 md:gap-6">
            <span
              className="text-xl md:text-2xl font-extrabold leading-none"
              style={{ color: scoreColor(d.score) }}
            >
              {d.score}
            </span>
            <span className={`text-xs md:text-sm font-bold w-8 text-right ${
              +d.trend > 0 ? "text-emerald-500"
              : +d.trend < 0 ? "text-rose-500"
              : "text-slate-400"
            }`}>
              {d.trend !== "0" ? d.trend : "—"}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}

// ─── AlertFeed (Native App Style) ─────────────────────────────────────────────
interface AlertFeedProps { alerts: Alert[]; onDismiss: (id: number) => void; }
function AlertFeed({ alerts, onDismiss }: AlertFeedProps) {
  if (alerts.length === 0)
    return <p className="text-slate-500 text-sm md:text-base font-medium">All clear — no active alerts.</p>;

  // Peg matching: specific hex/tailwind colors for the side strips based on the images provided
  const edgeColor = {
    warning:  "bg-amber-500",
    critical: "bg-rose-500",
    insight:  "bg-teal-600",
    positive: "bg-emerald-500"
  };

  const textColor = {
    warning:  "text-amber-500",
    critical: "text-rose-600",
    insight:  "text-teal-700",
    positive: "text-emerald-500"
  };

  return (
    <div className="divide-y divide-gray-100 max-h-[350px] overflow-y-auto pr-2 -mx-2 md:mx-0">
      {alerts.map(a => (
        <div
          key={a.id}
          className="flex justify-between items-center py-4 relative px-4 md:px-4 hover:bg-slate-50 transition-colors rounded-xl group"
        >
          {/* Native App Left-Edge Color Strip */}
          <div className={`absolute left-0 top-4 bottom-4 w-1.5 rounded-r-md ${edgeColor[a.type as keyof typeof edgeColor] || "bg-slate-400"}`}></div>

          <div className="flex-1 min-w-0 pl-2">
            <p className="text-sm md:text-base font-bold text-slate-900 mb-1.5">{a.msg}</p>
            <div className="flex flex-wrap gap-2 items-center">
              <p className={`text-[10px] font-extrabold uppercase tracking-wide m-0 ${textColor[a.type as keyof typeof textColor] || "text-slate-500"}`}>
                {a.type}
              </p>
              <span className="text-slate-300">•</span>
              <span className="text-xs md:text-sm font-medium text-slate-500">{a.dept} · {a.time}</span>
            </div>
          </div>

          <div className="flex shrink-0 items-center justify-end pl-2">
             <button
                onClick={() => onDismiss(a.id)}
                className="text-xs px-3 py-1.5 text-slate-400 hover:text-slate-800 bg-transparent hover:bg-slate-200 rounded-md font-bold transition-colors border-none cursor-pointer md:opacity-0 md:group-hover:opacity-100"
              >
                ✕
              </button>
          </div>
        </div>
      ))}
    </div>
  );
}

// ─── SectionLabel ─────────────────────────────────────────────────────────────
function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="text-base md:text-lg font-extrabold text-slate-900 mb-4 md:mb-6">{children}</h2>
  );
}

// ─── OverviewTab ──────────────────────────────────────────────────────────────
interface OverviewTabProps { alerts: Alert[]; onDismiss: (id: number) => void; }
export function OverviewTab({ alerts, onDismiss }: OverviewTabProps) {
  return (
    <div className="flex flex-col gap-4 md:gap-6">

      <KPIGrid kpis={hotelData.kpis} />

      <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 md:p-8">
        <div className="flex flex-col lg:grid lg:grid-cols-3 gap-8 lg:gap-10">
          
          <div className="flex flex-col items-center lg:items-start lg:pr-6 text-center lg:text-left">
            <SectionLabel>Hotel Health</SectionLabel>
            <GaugeArc score={hotelData.healthScore} />
            <p className="text-xs md:text-sm font-medium text-slate-500 mt-4 leading-relaxed max-w-[250px]">
              Good overall health.<br className="hidden lg:block"/>Front Desk needs attention.
            </p>
          </div>

          <div className="border-t lg:border-t-0 lg:border-l border-gray-100 pt-8 lg:pt-0 lg:pl-10 flex flex-col items-center lg:items-start">
            <SectionLabel>7-Day Forecast</SectionLabel>
            <div className="w-full max-w-[300px] lg:max-w-none">
              <MiniBarChart data={revenueData.forecast} valueKey="occ" color="#115e59" label="Occupancy %" />
            </div>
          </div>

          <div className="border-t lg:border-t-0 lg:border-l border-gray-100 pt-8 lg:pt-0 lg:pl-10 flex flex-col items-center lg:items-start">
            <SectionLabel>Channel Mix</SectionLabel>
            <DonutChart channels={revenueData.channels} />
          </div>

        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 md:p-8 mb-10 md:mb-0">
        <div className="flex flex-col lg:grid lg:grid-cols-2 gap-10 lg:gap-16">
          
          <div>
            <SectionLabel>Department Health</SectionLabel>
            <DeptHealthGrid depts={hotelData.depts} />
          </div>

          <div className="border-t lg:border-t-0 lg:border-l border-gray-100 pt-10 lg:pt-0 lg:pl-16">
            <div className="flex justify-between items-baseline mb-2">
              <SectionLabel>Live Alerts Feed</SectionLabel>
              <span className="text-[10px] font-bold text-teal-800 bg-teal-50 px-2 py-1 rounded uppercase tracking-wide border border-teal-100">Live</span>
            </div>
            <AlertFeed alerts={alerts} onDismiss={onDismiss} />
          </div>

        </div>
      </div>

    </div>
  );
}