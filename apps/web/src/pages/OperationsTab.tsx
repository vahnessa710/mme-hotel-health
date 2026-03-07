import type { MaintenanceItem,
              LabourData, EnergyOccDay }  from "@repo/shared/schemas/operations";
// Importing PrimaryBtn to fix the crash
import { PrimaryBtn }                     from "@repo/ui/components/primitives";
import { operationsData }                 from "../data";

// ─── Shared Header ────────────────────────────────────────────────────────────
const SectionLabel = ({ children }: { children: React.ReactNode }) => (
  <h2 className="text-lg font-bold text-gray-900 mb-6">{children}</h2>
);

// ─── EnergyChart ──────────────────────────────────────────────────────────────
interface EnergyChartProps { data: EnergyOccDay[]; }
function EnergyChart({ data }: EnergyChartProps) {
  return (
    <div>
      {/* Increased height heavily for readability (h-48) and removed hardcoded px limits */}
      <div className="flex gap-2 items-end h-48">
        {data.map((d, i) => (
          <div key={i} className="flex-1 flex flex-col items-center gap-2 min-w-0 h-full justify-end">
            <div className="w-full flex gap-1 items-end h-full">
              {/* Using percentages for responsive height */}
              <div className="flex-1 rounded-t-md bg-gray-800 transition-all duration-500 min-h-[4px]"
                style={{ height: `${d.energy}%` }}/>
              <div className="flex-1 rounded-t-md bg-emerald-500 transition-all duration-500 min-h-[4px]"
                style={{ height: `${d.occ}%` }}/>
            </div>
            <span className="text-xs font-bold text-gray-500 truncate w-full text-center mt-1">{d.label}</span>
          </div>
        ))}
      </div>
      <div className="flex gap-6 mt-6">
        {[["Energy", "bg-gray-800"], ["Occupancy", "bg-emerald-500"]].map(([lbl, cls]) => (
          <div key={lbl} className="flex items-center gap-2">
            <div className={`w-3.5 h-3.5 rounded-sm ${cls}`}/>
            <span className="text-sm font-medium text-gray-600">{lbl}</span>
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
    p === "high"   ? "text-red-700 bg-red-50 border border-red-100" :
    p === "medium" ? "text-amber-700 bg-amber-50 border border-amber-100" :
                     "text-gray-600 bg-gray-100 border border-gray-200";

  return (
    <>
      {/* Desktop */}
      <ul className="hidden sm:block divide-y divide-gray-100 m-0 p-0">
        {items.map((m, i) => (
          <li key={i} className="flex justify-between items-center py-4">
            <div>
              <span className="font-extrabold text-base text-gray-900">Room {m.room}</span>
              <span className="text-sm font-medium text-gray-500 ml-3">{m.issue}</span>
            </div>
            <div className="flex gap-4 items-center shrink-0 ml-4">
              <span className={`text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md ${priorityBadge(m.priority)}`}>
                {m.priority}
              </span>
              <PrimaryBtn small outline>Assign</PrimaryBtn>
            </div>
          </li>
        ))}
      </ul>

      {/* Mobile */}
      <ul className="sm:hidden flex flex-col gap-2 m-0 p-0">
        {items.map((m, i) => (
          <li key={i} className="py-4 border-b border-gray-100 last:border-0">
            <div className="flex justify-between items-start mb-3">
              <div>
                <p className="font-extrabold text-base text-gray-900 m-0">Room {m.room}</p>
                <p className="text-sm font-medium text-gray-500 mt-1 m-0">{m.issue}</p>
              </div>
              <span className={`text-[11px] font-bold uppercase tracking-wider shrink-0 ml-3 px-2.5 py-1 rounded-md ${priorityBadge(m.priority)}`}>
                {m.priority}
              </span>
            </div>
            <PrimaryBtn small outline>Assign</PrimaryBtn>
          </li>
        ))}
      </ul>
    </>
  );
}

// ─── LabourForecast ───────────────────────────────────────────────────────────
interface LabourForecastProps { labour: LabourData; }
function LabourForecast({ labour }: LabourForecastProps) {
  return (
    <>
      {/* Desktop: Grid scaled up for legibility */}
      <div className="hidden sm:grid grid-cols-7 divide-x divide-gray-100">
        {labour.days.map((day, i) => {
          const gap = labour.rostered[i] - labour.needed[i];
          return (
            <div key={day} className="px-6 text-center first:pl-0 last:pr-0">
              <p className="text-sm font-bold text-gray-500 mb-2 m-0">{day}</p>
              <p className={`text-4xl font-extrabold m-0 mb-1 ${gap < 0 ? "text-red-500" : "text-emerald-600"}`}>
                {labour.rostered[i]}
              </p>
              <p className="text-sm font-semibold text-gray-400 m-0">need {labour.needed[i]}</p>
              {gap < 0 && (
                <p className="text-sm text-red-600 font-bold mt-2 m-0 bg-red-50 py-1 rounded-md">{gap} FTE</p>
              )}
            </div>
          );
        })}
      </div>

      {/* Mobile */}
      <div className="sm:hidden flex flex-col gap-2">
        {labour.days.map((day, i) => {
          const gap = labour.rostered[i] - labour.needed[i];
          return (
            <div key={day} className="flex items-center justify-between py-4 border-b border-gray-100 last:border-0">
              <p className="text-base font-bold text-gray-500 w-12 shrink-0 m-0">{day}</p>
              <div className="flex items-baseline gap-2">
                <span className={`text-3xl font-extrabold leading-none ${gap < 0 ? "text-red-500" : "text-emerald-600"}`}>
                  {labour.rostered[i]}
                </span>
                <span className="text-sm font-semibold text-gray-400">rostered</span>
              </div>
              <div className="text-right">
                <p className="text-sm font-semibold text-gray-400 m-0 mb-1">need {labour.needed[i]}</p>
                {gap < 0 && (
                  <p className="text-sm text-red-600 font-bold m-0">{gap} FTE</p>
                )}
                {gap >= 0 && (
                  <p className="text-sm text-emerald-600 font-bold m-0">+{gap} surplus</p>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}

// ─── OperationsTab ────────────────────────────────────────────────────────────
export function OperationsTab() {
  return (
    <div className="flex flex-col gap-6">

      {/* Row 1 — Energy + Maintenance wrapped in a Card */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-8">
        <div className="flex flex-col lg:flex-row lg:divide-x lg:divide-gray-100">
          <div className="flex-1 pb-10 lg:pb-0 lg:pr-12">
            <SectionLabel>Energy vs Occupancy</SectionLabel>
            <EnergyChart data={operationsData.energyVsOcc}/>
          </div>
          <div className="flex-1 border-t lg:border-t-0 pt-10 lg:pt-0 lg:pl-12">
            <SectionLabel>Maintenance Flags</SectionLabel>
            <MaintenanceList items={operationsData.maintenance}/>
          </div>
        </div>
      </div>

      {/* Row 2 — Labour Forecast wrapped in a Card */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-8 mb-10">
        <SectionLabel>Labour Forecast vs Roster — This Week</SectionLabel>
        <LabourForecast labour={operationsData.labour}/>
      </div>

    </div>
  );
}