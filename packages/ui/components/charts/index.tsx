import { scoreColor }   from "@repo/shared/utils/scoreHelpers";
import type { Channel } from "@repo/shared/schemas/revenue";

// ─── GaugeArc ────────────────────────────────────────────────────────────────
interface GaugeArcProps { score: number; }
export function GaugeArc({ score }: GaugeArcProps) {
  // Scaled up for visibility: radius from 44 to 64, stroke from 10 to 14
  const r = 64, cx = 90, cy = 90, circ = Math.PI * r;
  const dash = (score / 100) * circ;
  const col  = scoreColor(score);
  
  return (
    <svg width={180} height={110} viewBox="0 0 180 110">
      {/* Background Track (Slightly darker gray for better contrast) */}
      <path d={`M ${cx-r} ${cy} A ${r} ${r} 0 0 1 ${cx+r} ${cy}`}
        fill="none" stroke="#f3f4f6" strokeWidth="14" strokeLinecap="round" />
      
      {/* Foreground Track */}
      <path d={`M ${cx-r} ${cy} A ${r} ${r} 0 0 1 ${cx+r} ${cy}`}
        fill="none" stroke={col} strokeWidth="14"
        strokeDasharray={`${dash} ${circ}`} strokeLinecap="round" />
      
      {/* Bolder, larger score text */}
      <text x={cx} y={cy - 12} textAnchor="middle" fontSize="36" fontWeight="800" fill="#111827">
        {score}
      </text>
      {/* More readable label with widened tracking (letter spacing) */}
      <text x={cx} y={cy + 16} textAnchor="middle" fontSize="12" fontWeight="600" fill="#6b7280" letterSpacing="1.5">
        HEALTH SCORE
      </text>
    </svg>
  );
}

// ─── MiniBarChart ────────────────────────────────────────────────────────────
interface MiniBarChartProps<T extends Record<string, string | number>> {
  data:     T[];
  valueKey: keyof T;
  color:    string;
  label:    string;
}
export function MiniBarChart<T extends Record<string, string | number>>({
  data, valueKey, color, label,
}: MiniBarChartProps<T>) {
  const max = Math.max(...data.map(d => d[valueKey] as number));
  
  return (
    <div className="flex flex-col h-full">
      {/* Text bumped from 11px to 14px (text-sm) */}
      <p className="text-sm font-bold text-gray-700 mb-4">{label}</p>
      
      {/* Container height doubled (from h-16 to h-32) so bars are distinct */}
      <div className="flex gap-2 items-end h-32">
        {data.map((d, i) => {
          const val = d[valueKey] as number;
          // Use percentage height instead of hardcoded pixels for better scaling
          const heightPct = max > 0 ? (val / max) * 100 : 0;
          
          return (
            <div key={i} className="flex-1 flex flex-col items-center gap-2 h-full justify-end">
              <div 
                style={{ height: `${heightPct}%`, background: color }}
                className="w-full rounded-t-md transition-all duration-500 min-h-[4px]"
              />
              {/* x-axis labels bumped from 9px to 12px (text-xs) */}
              <span className="text-xs font-semibold text-gray-500">
                {String(d.day ?? d.label)}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ─── DonutChart ──────────────────────────────────────────────────────────────
interface DonutChartProps { channels: Channel[]; }
export function DonutChart({ channels }: DonutChartProps) {
  let cum = 0;
  // Scaled up SVG: radius from 36 to 50, stroke from 22 to 26
  const r = 50, cx = 70, cy = 70, stroke = 26, circ = 2 * Math.PI * r;
  const slices = channels.map(c => {
    const s = cum; cum += c.pct; return { ...c, start: s, end: cum };
  });
  
  return (
    // Gap increased from 4 to 8 to give the chart and legend breathing room
    <div className="flex items-center gap-8">
      <svg width={140} height={140} viewBox="0 0 140 140" className="shrink-0">
        {slices.map((s, i) => {
          const sa = (s.start / 100) * circ, ea = (s.end / 100) * circ;
          return (
            <circle key={i} cx={cx} cy={cy} r={r} fill="none"
              stroke={s.color} strokeWidth={stroke}
              strokeDasharray={`${ea - sa} ${circ}`}
              strokeDashoffset={circ / 4 - sa}
              className="transition-all duration-500"
            />
          );
        })}
        {/* Center text bumped to 16px */}
        <text x={cx} y={cy + 6} textAnchor="middle" fontSize="16" fontWeight="bold" fill="#111827">Mix</text>
      </svg>
      
      <div className="flex flex-col gap-3 flex-1">
        {channels.map((c, i) => (
          <div key={i} className="flex items-center gap-3">
            <div className="w-3.5 h-3.5 rounded-sm shrink-0" style={{ background: c.color }}/>
            {/* Legend items bumped to 16px (text-base) */}
            <span className="text-base font-medium text-gray-600">{c.name}</span>
            <span className="text-base font-bold text-gray-900 ml-auto pl-3">{c.pct}%</span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── SentimentBar ────────────────────────────────────────────────────────────
interface SentimentBarProps { label: string; value: number; }
export function SentimentBar({ label, value }: SentimentBarProps) {
  const col = scoreColor(value);
  
  return (
    <div className="mb-4">
      <div className="flex justify-between mb-2">
        {/* Text bumped from xs to sm */}
        <span className="text-sm font-medium text-gray-600">{label}</span>
        <span className="text-sm font-bold" style={{ color: col }}>{value}</span>
      </div>
      {/* Bar height increased from 1.5 to 2.5 (10px) for visibility */}
      <div className="bg-gray-100 rounded-full h-2.5">
        <div
          className="h-2.5 rounded-full transition-all duration-500"
          style={{ width: `${value}%`, background: col }}
        />
      </div>
    </div>
  );
}