import { scoreColor }                        from "@repo/shared/utils/scoreHelpers";
import type { KPI, Alert, Department }        from "@repo/shared/schemas/hotel";
import { Badge }                              from "@repo/ui/components/primitives";
import { GaugeArc, MiniBarChart, DonutChart } from "@repo/ui/components/charts";
import { hotelData, revenueData }             from "../data";

// ─── KPIGrid ──────────────────────────────────────────────────────────────────
interface KPIGridProps { kpis: KPI[]; }
function KPIGrid({ kpis }: KPIGridProps) {
  return (
    <div className="grid grid-cols-4 gap-x-8 border-b border-gray-200 pb-8">
      {kpis.map((k, i) => (
        <div key={i}>
          <p className="text-[11px] text-gray-400 uppercase tracking-widest mb-1">{k.label}</p>
          <p className="text-[32px] font-extrabold text-gray-900 leading-none mb-1">{k.value}</p>
          <p className={`text-[12px] font-medium ${k.up ? "text-emerald-600" : "text-red-500"}`}>
            {k.sub}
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
    <div className="divide-y divide-gray-200">
      {depts.map((d, i) => (
        <div key={i} className="flex items-center justify-between py-2.5">
          <p className="text-sm text-gray-600">{d.name}</p>
          <div className="flex items-center gap-4">
            <span
              className="text-[22px] font-extrabold leading-none"
              style={{ color: scoreColor(d.score) }}
            >
              {d.score}
            </span>
            <span className={`text-[12px] font-semibold w-8 text-right ${
              +d.trend > 0 ? "text-emerald-600"
              : +d.trend < 0 ? "text-red-500"
              : "text-gray-400"
            }`}>
              {d.trend !== "0" ? d.trend : "—"}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}

// ─── AlertFeed ────────────────────────────────────────────────────────────────
interface AlertFeedProps { alerts: Alert[]; onDismiss: (id: number) => void; }
function AlertFeed({ alerts, onDismiss }: AlertFeedProps) {
  if (alerts.length === 0)
    return <p className="text-gray-400 text-sm">All clear — no active alerts.</p>;

  return (
    <div className="divide-y divide-gray-200 max-h-[260px] overflow-y-auto">
      {alerts.map(a => (
        <div key={a.id} className="flex gap-3 py-3 items-start">
          <span className="text-base mt-0.5 shrink-0">{a.icon}</span>
          <div className="flex-1 min-w-0">
            <p className="text-sm text-gray-800 leading-snug mb-1.5">{a.msg}</p>
            <div className="flex gap-2 items-center">
              <Badge type={a.type} />
              <span className="text-[11px] text-gray-400">{a.dept} · {a.time}</span>
            </div>
          </div>
          <button
            onClick={() => onDismiss(a.id)}
            className="text-gray-300 hover:text-gray-500 bg-transparent border-none cursor-pointer text-sm shrink-0 pt-0.5"
            aria-label="Dismiss alert"
          >
            ✕
          </button>
        </div>
      ))}
    </div>
  );
}

// ─── SectionLabel ─────────────────────────────────────────────────────────────
function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-[11px] text-gray-400 uppercase tracking-widest mb-4">{children}</p>
  );
}

// ─── OverviewTab ──────────────────────────────────────────────────────────────
interface OverviewTabProps { alerts: Alert[]; onDismiss: (id: number) => void; }
export function OverviewTab({ alerts, onDismiss }: OverviewTabProps) {
  return (
    <div className="flex flex-col gap-10">

      {/* KPIs — hairline below zones it off from charts */}
      <KPIGrid kpis={hotelData.kpis} />

      {/* Health score + charts — hairline above, vertical hairlines between columns */}
      <div
        className="grid "
        style={{ gridTemplateColumns: "180px 1fr 1fr", gap: "0" }}
      >
        <div className="pr-10">
          <SectionLabel>Hotel Health Score</SectionLabel>
          <GaugeArc score={hotelData.healthScore} />
          <p className="text-[12px] text-gray-400 mt-3 leading-relaxed">
            Good overall health<br />Front Desk needs attention
          </p>
        </div>

        <div className="border-l border-gray-200 px-10">
          <SectionLabel>7-Day Occupancy Forecast</SectionLabel>
          <MiniBarChart data={revenueData.forecast} valueKey="occ" color="#c9a84c" label="Occupancy %" />
        </div>

        <div className="border-l border-gray-200 pl-10">
          <SectionLabel>Booking Channel Mix</SectionLabel>
          <DonutChart channels={revenueData.channels} />
        </div>
      </div>

      {/* Dept health + alerts — hairline above, vertical hairline between columns */}
      <div
        className="grid grid-cols-2 border-t border-gray-200 pt-10"
        style={{ gap: "0" }}
      >
        <div className="pr-16">
          <SectionLabel>Department Health</SectionLabel>
          <DeptHealthGrid depts={hotelData.depts} />
        </div>

        <div className="border-l border-gray-200 pl-16">
          <SectionLabel>Live Alerts & Insights</SectionLabel>
          <AlertFeed alerts={alerts} onDismiss={onDismiss} />
        </div>
      </div>

    </div>
  );
}