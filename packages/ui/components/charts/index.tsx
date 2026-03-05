import { scoreColor }   from "@repo/shared/utils/scoreHelpers";
import type { Channel } from "@repo/shared/schemas/revenue";

// ─── GaugeArc ────────────────────────────────────────────────────────────────
interface GaugeArcProps { score: number; }
export function GaugeArc({ score }: GaugeArcProps) {
  const r = 44, cx = 60, cy = 60, circ = Math.PI * r;
  const dash = (score / 100) * circ;
  const col  = scoreColor(score);
  return (
    <svg width={130} height={94} viewBox="0 0 120 74">
      <path d={`M ${cx-r} ${cy} A ${r} ${r} 0 0 1 ${cx+r} ${cy}`}
        fill="none" stroke="#e8e2d6" strokeWidth="10"/>
      <path d={`M ${cx-r} ${cy} A ${r} ${r} 0 0 1 ${cx+r} ${cy}`}
        fill="none" stroke={col} strokeWidth="10"
        strokeDasharray={`${dash} ${circ}`} strokeLinecap="round"/>
      <text x={cx} y={cy-4}  textAnchor="middle" fontSize="22"  fontWeight="bold" fill={col}>{score}</text>
      <text x={cx} y={cy+13} textAnchor="middle" fontSize="8.5" fill="#7a7060" letterSpacing="0.5">HEALTH SCORE</text>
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
    <div>
      <p className="text-[11px] text-brand-text-muted mb-2">{label}</p>
      <div className="flex gap-1 items-end h-16">
        {data.map((d, i) => (
          <div key={i} className="flex-1 flex flex-col items-center gap-0.5">
            <div
              style={{
                height: `${((d[valueKey] as number) / max) * 52}px`,
                background: color,
              }}
              className="w-full rounded-t-sm"
            />
            <span className="text-[9px] text-brand-text-light">
              {String(d.day ?? d.label)}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── DonutChart ──────────────────────────────────────────────────────────────
interface DonutChartProps { channels: Channel[]; }
export function DonutChart({ channels }: DonutChartProps) {
  let cum = 0;
  const r = 36, cx = 50, cy = 50, stroke = 22, circ = 2 * Math.PI * r;
  const slices = channels.map(c => {
    const s = cum; cum += c.pct; return { ...c, start: s, end: cum };
  });
  return (
    <div className="flex items-center gap-4">
      <svg width={100} height={100} viewBox="0 0 100 100">
        {slices.map((s, i) => {
          const sa = (s.start / 100) * circ, ea = (s.end / 100) * circ;
          return (
            <circle key={i} cx={cx} cy={cy} r={r} fill="none"
              stroke={s.color} strokeWidth={stroke}
              strokeDasharray={`${ea - sa} ${circ}`}
              strokeDashoffset={circ / 4 - sa}
            />
          );
        })}
        <text x={cx} y={cy + 4} textAnchor="middle" fontSize="10" fontWeight="bold" fill="#0f1f3d">Mix</text>
      </svg>
      <div className="flex flex-col gap-1">
        {channels.map((c, i) => (
          <div key={i} className="flex items-center gap-1.5">
            <div className="w-2.5 h-2.5 rounded-sm" style={{ background: c.color }}/>
            <span className="text-[11px] text-brand-text-muted">{c.name}</span>
            <span className="text-[11px] font-bold text-brand-navy ml-auto pl-3">{c.pct}%</span>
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
    <div className="mb-3">
      <div className="flex justify-between mb-1">
        <span className="text-xs text-brand-text-muted">{label}</span>
        <span className="text-xs font-bold" style={{ color: col }}>{value}</span>
      </div>
      <div className="bg-brand-border rounded-full h-1.5">
        <div
          className="h-1.5 rounded-full transition-all duration-500"
          style={{ width: `${value}%`, background: col }}
        />
      </div>
    </div>
  );
}