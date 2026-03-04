import { B }                    from "@repo/shared/tokens";
import { scoreColor }           from "@repo/shared/utils/scoreHelpers";
import type { Channel }         from "@repo/shared/schemas/revenue";

// ─── GaugeArc ────────────────────────────────────────────────────────────────
interface GaugeArcProps { score: number; }
export function GaugeArc({ score }: GaugeArcProps) {
  const r = 44, cx = 60, cy = 60, circ = Math.PI * r;
  const dash = (score / 100) * circ;
  const col  = scoreColor(score);
  return (
    <svg width={130} height={94} viewBox="0 0 120 74">
      <path d={`M ${cx-r} ${cy} A ${r} ${r} 0 0 1 ${cx+r} ${cy}`} fill="none" stroke={B.border} strokeWidth="10"/>
      <path d={`M ${cx-r} ${cy} A ${r} ${r} 0 0 1 ${cx+r} ${cy}`} fill="none" stroke={col} strokeWidth="10"
        strokeDasharray={`${dash} ${circ}`} strokeLinecap="round"/>
      <text x={cx} y={cy-4}  textAnchor="middle" fontSize="22"  fontWeight="bold" fill={col}>{score}</text>
      <text x={cx} y={cy+13} textAnchor="middle" fontSize="8.5" fill={B.textMuted} letterSpacing="0.5">HEALTH SCORE</text>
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
export function MiniBarChart<T extends Record<string, string | number>>({ data, valueKey, color, label }: MiniBarChartProps<T>) {
  const max = Math.max(...data.map(d => d[valueKey] as number));
  return (
    <div>
      <p style={{ fontSize: 11, color: B.textMuted, marginBottom: 8 }}>{label}</p>
      <div style={{ display: "flex", gap: 4, alignItems: "flex-end", height: 64 }}>
        {data.map((d, i) => (
          <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 3 }}>
            <div style={{ width: "100%", background: color, borderRadius: "3px 3px 0 0", height: `${((d[valueKey] as number) / max) * 52}px` }}/>
            <span style={{ fontSize: 9, color: B.textLight }}>{String(d.day ?? d.label)}</span>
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
  const slices = channels.map(c => { const s = cum; cum += c.pct; return { ...c, start: s, end: cum }; });
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
      <svg width={100} height={100} viewBox="0 0 100 100">
        {slices.map((s, i) => {
          const sa = (s.start / 100) * circ, ea = (s.end / 100) * circ;
          return <circle key={i} cx={cx} cy={cy} r={r} fill="none" stroke={s.color}
            strokeWidth={stroke} strokeDasharray={`${ea - sa} ${circ}`} strokeDashoffset={circ / 4 - sa}/>;
        })}
        <text x={cx} y={cy + 4} textAnchor="middle" fontSize="10" fontWeight="bold" fill={B.navy}>Mix</text>
      </svg>
      <div style={{ display: "flex", flexDirection: "column", gap: 5 }}>
        {channels.map((c, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 7 }}>
            <div style={{ width: 9, height: 9, borderRadius: 2, background: c.color }}/>
            <span style={{ fontSize: 11, color: B.textMuted }}>{c.name}</span>
            <span style={{ fontSize: 11, fontWeight: 700, color: B.textPrimary, marginLeft: "auto", paddingLeft: 12 }}>{c.pct}%</span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── SentimentBar ─────────────────────────────────────────────────────────────
interface SentimentBarProps { label: string; value: number; }
export function SentimentBar({ label, value }: SentimentBarProps) {
  const col = scoreColor(value);
  return (
    <div style={{ marginBottom: 12 }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 5 }}>
        <span style={{ fontSize: 12, color: B.textMuted }}>{label}</span>
        <span style={{ fontSize: 12, fontWeight: 700, color: col }}>{value}</span>
      </div>
      <div style={{ background: B.border, borderRadius: 99, height: 5 }}>
        <div style={{ background: col, width: `${value}%`, height: 5, borderRadius: 99, transition: "width 0.6s" }}/>
      </div>
    </div>
  );
}