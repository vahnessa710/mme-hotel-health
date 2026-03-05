import { scoreColor }                     from "@repo/shared/utils/scoreHelpers";
import type { MaintenanceItem,
              LabourData, EnergyOccDay }  from "@repo/shared/schemas/operations";
import { GoldBtn }                        from "@repo/ui/components/primitives";
import { operationsData }                 from "../data";

// ─── EnergyChart ──────────────────────────────────────────────────────────────
interface EnergyChartProps { data: EnergyOccDay[]; }
function EnergyChart({ data }: EnergyChartProps) {
  return (
    <div>
      <div className="flex gap-1 items-end h-20">
        {data.map((d, i) => (
          <div key={i} className="flex-1 flex flex-col items-center gap-0.5">
            <div className="w-full flex gap-px items-end h-16">
              <div className="flex-1 rounded-t-sm bg-brand-navy/70"
                style={{ height: `${(d.energy / 100) * 60}px` }}/>
              <div className="flex-1 rounded-t-sm bg-brand-gold"
                style={{ height: `${(d.occ / 100) * 60}px` }}/>
            </div>
            <span className="text-[9px] text-brand-text-light">{d.label}</span>
          </div>
        ))}
      </div>
      <div className="flex gap-4 mt-2.5">
        {[["Energy", "bg-brand-navy/70"], ["Occupancy", "bg-brand-gold"]].map(([lbl, cls]) => (
          <div key={lbl} className="flex items-center gap-1.5">
            <div className={`w-2.5 h-2.5 rounded-sm ${cls}`}/>
            <span className="text-[11px] text-brand-text-muted">{lbl}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── MaintenanceList ──────────────────────────────────────────────────────────
interface MaintenanceListProps { items: MaintenanceItem[]; }
function MaintenanceList({ items }: MaintenanceListProps) {
  const priorityBadge = (p: MaintenanceItem["priority"]) =>
    p === "high"   ? "text-brand-red font-bold" :
    p === "medium" ? "text-brand-amber font-bold" :
                     "text-brand-text-muted";

  return (
    <ul className="divide-y divide-gray-200">
      {items.map((m, i) => (
        <li key={i} className="flex justify-between items-center py-3">
          <div>
            <span className="font-semibold text-sm text-brand-navy">Room {m.room}</span>
            <span className="text-xs text-brand-text-muted ml-2">{m.issue}</span>
          </div>
          <div className="flex gap-3 items-center">
            <span className={`text-xs uppercase tracking-wide ${priorityBadge(m.priority)}`}>
              {m.priority}
            </span>
            <GoldBtn small>Assign</GoldBtn>
          </div>
        </li>
      ))}
    </ul>
  );
}

// ─── LabourForecast ───────────────────────────────────────────────────────────
interface LabourForecastProps { labour: LabourData; }
function LabourForecast({ labour }: LabourForecastProps) {
  return (
    <div className="grid grid-cols-7 divide-x divide-gray-200">
      {labour.days.map((day, i) => {
        const gap = labour.rostered[i] - labour.needed[i];
        return (
          <div key={day} className="px-4 text-center first:pl-0 last:pr-0">
            <p className="text-xs text-brand-text-muted mb-1">{day}</p>
            <p className={`text-2xl font-extrabold ${gap < 0 ? "text-brand-red" : "text-brand-green"}`}>
              {labour.rostered[i]}
            </p>
            <p className="text-[11px] text-brand-text-light mt-0.5">need {labour.needed[i]}</p>
            {gap < 0 && (
              <p className="text-[11px] text-brand-red font-semibold mt-0.5">{gap} FTE</p>
            )}
          </div>
        );
      })}
    </div>
  );
}

// ─── OperationsTab ────────────────────────────────────────────────────────────
export function OperationsTab() {
  return (
    <div className="py-2">

      {/* Row 1 — Energy + Maintenance, side by side */}
      <div className="flex gap-0 divide-x divide-gray-200">
        <div className="flex-1 pr-10">
          <h3 className="text-xs font-semibold uppercase tracking-widest text-brand-text-muted mb-4">
            Energy vs Occupancy
          </h3>
          <EnergyChart data={operationsData.energyVsOcc}/>
        </div>
        <div className="flex-1 pl-10">
          <h3 className="text-xs font-semibold uppercase tracking-widest text-brand-text-muted mb-4">
            Maintenance Flags
          </h3>
          <MaintenanceList items={operationsData.maintenance}/>
        </div>
      </div>

      {/* Zone break */}
      <div className="border-t border-gray-200 pt-10 mt-10">
        <h3 className="text-xs font-semibold uppercase tracking-widest text-brand-text-muted mb-6">
          Labour Forecast vs Roster — This Week
        </h3>
        <LabourForecast labour={operationsData.labour}/>
      </div>

    </div>
  );
}