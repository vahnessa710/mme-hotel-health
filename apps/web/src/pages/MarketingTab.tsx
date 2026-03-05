import type { AdCampaign, ConversionFunnel, EmailCampaign, Attribution } from "@repo/shared/schemas/marketing";
import { SectionTitle } from "@repo/ui/components/primitives";
import { marketingData } from "../data";

// ─── CampaignRow ──────────────────────────────────────────────────────────────
interface CampaignRowProps { c: AdCampaign; }
function CampaignRow({ c }: CampaignRowProps) {
  const trendClass = c.trend === "up" ? "text-brand-green" : c.trend === "down" ? "text-brand-red" : "text-brand-text-muted";
  const trendIcon  = c.trend === "up" ? "▲" : c.trend === "down" ? "▼" : "—";
  return (
    <div
      className="grid items-center py-3"
      style={{ gridTemplateColumns: "2fr 80px 80px 80px 80px 40px" }}
    >
      <div>
        <p className="text-sm font-semibold text-brand-navy m-0">{c.name}</p>
        <span className={`text-[10px] font-bold tracking-wide uppercase ${c.channel === "Google" ? "text-brand-amber" : "text-brand-red"}`}>
          {c.channel}
        </span>
      </div>
      <p className="text-sm text-brand-text-muted m-0">${c.spend.toLocaleString()}</p>
      <p className="text-sm text-brand-text-muted m-0">${c.revenue.toLocaleString()}</p>
      <p className="text-sm font-extrabold text-brand-green m-0">{c.roas}x</p>
      <p className="text-sm text-brand-text-muted m-0">{c.conversions}</p>
      <p className={`text-sm font-bold m-0 ${trendClass}`}>{trendIcon}</p>
    </div>
  );
}

// ─── FunnelChart ──────────────────────────────────────────────────────────────
interface FunnelChartProps { funnel: ConversionFunnel[]; }
function FunnelChart({ funnel }: FunnelChartProps) {
  return (
    <div className="flex flex-col gap-3">
      {funnel.map((f, i) => (
        <div key={i}>
          <div className="flex justify-between mb-1.5">
            <span className="text-xs text-brand-text-muted">{f.stage}</span>
            <span className="text-xs font-bold text-brand-navy">
              {f.count.toLocaleString()}{" "}
              <span className="text-brand-text-light font-normal">({f.pct}%)</span>
            </span>
          </div>
          <div className="bg-gray-100 rounded-full h-1.5">
            <div
              className="h-1.5 rounded-full transition-all duration-500"
              style={{ width: `${f.pct}%`, background: i === 0 ? "#0f1f3d" : "#c9a84c", minWidth: "2%" }}
            />
          </div>
        </div>
      ))}
      <p className="text-xs text-brand-amber mt-2 m-0">
        💡 Booking started → confirmed drop-off is <strong>70%</strong>. Consider simplifying the checkout flow.
      </p>
    </div>
  );
}

// ─── EmailTable ───────────────────────────────────────────────────────────────
interface EmailTableProps { emails: EmailCampaign[]; }
function EmailTable({ emails }: EmailTableProps) {
  return (
    <div>
      <div
        className="grid pb-2 border-b border-gray-200"
        style={{ gridTemplateColumns: "2fr 70px 80px 80px 80px" }}
      >
        {["Campaign", "Sent", "Open %", "Click %", "Revenue"].map(h => (
          <p key={h} className="text-[11px] text-brand-text-light font-bold m-0 tracking-wide uppercase">{h}</p>
        ))}
      </div>
      <div className="divide-y divide-gray-200">
        {emails.map((e, i) => (
          <div
            key={i}
            className="grid py-3 items-center"
            style={{ gridTemplateColumns: "2fr 70px 80px 80px 80px" }}
          >
            <p className="text-sm font-semibold text-brand-navy m-0">{e.name}</p>
            <p className="text-xs text-brand-text-muted m-0">{e.sent.toLocaleString()}</p>
            <p className={`text-xs font-bold m-0 ${e.openRate >= 40 ? "text-brand-green" : "text-brand-text-muted"}`}>{e.openRate}%</p>
            <p className={`text-xs font-bold m-0 ${e.clickRate >= 18 ? "text-brand-green" : "text-brand-text-muted"}`}>{e.clickRate}%</p>
            <p className="text-xs font-bold text-brand-navy m-0">${e.revenue.toLocaleString()}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── AttributionChart ─────────────────────────────────────────────────────────
interface AttributionChartProps { attribution: Attribution[]; }
function AttributionChart({ attribution }: AttributionChartProps) {
  return (
    <div className="flex flex-col gap-3">
      {attribution.map((a, i) => (
        <div key={i}>
          <div className="flex justify-between mb-1.5">
            <div className="flex items-center gap-1.5">
              <div className="w-2 h-2 rounded-sm" style={{ background: a.color }}/>
              <span className="text-xs text-brand-text-muted">{a.channel}</span>
            </div>
            <div className="flex gap-4">
              <span className="text-[11px] text-brand-text-light">First: <strong className="text-brand-navy">{a.firstTouch}%</strong></span>
              <span className="text-[11px] text-brand-text-light">Last: <strong className="text-brand-navy">{a.lastTouch}%</strong></span>
            </div>
          </div>
          <div className="flex gap-0.5 h-1.5">
            <div className="rounded-l-full opacity-90" style={{ width: `${a.firstTouch}%`, background: a.color }}/>
            <div className="rounded-r-full opacity-40" style={{ width: `${a.lastTouch}%`, background: a.color }}/>
          </div>
        </div>
      ))}
      <div className="flex gap-4 mt-1">
        {[["First touch", 0.9], ["Last touch", 0.4]].map(([lbl, op]) => (
          <div key={String(lbl)} className="flex items-center gap-1.5">
            <div className="w-5 h-1.5 bg-brand-text-muted rounded-full" style={{ opacity: Number(op) }}/>
            <span className="text-[11px] text-brand-text-muted">{String(lbl)}</span>
          </div>
        ))}
      </div>
      <p className="text-xs text-brand-amber mt-1 m-0">
        💡 Google Ads drives <strong>38%</strong> of first touches but only <strong>29%</strong> of last — Email is closing more bookings than it gets credit for.
      </p>
    </div>
  );
}

// ─── KPI Bar ──────────────────────────────────────────────────────────────────
const KPI_COLS = "grid-cols-4";

// ─── MarketingTab ─────────────────────────────────────────────────────────────
export function MarketingTab() {
  const totalSpend   = marketingData.campaigns.reduce((s, c) => s + c.spend, 0);
  const totalRevenue = marketingData.campaigns.reduce((s, c) => s + c.revenue, 0);
  const blendedRoas  = (totalRevenue / totalSpend).toFixed(1);

  const kpis = [
    { label: "Total Ad Spend",     value: `$${totalSpend.toLocaleString()}`,   sub: "This month",           up: true  },
    { label: "Revenue Attributed", value: `$${totalRevenue.toLocaleString()}`, sub: "From paid channels",   up: true  },
    { label: "Blended ROAS",       value: `${blendedRoas}x`,                  sub: "▲ 1.2x vs last month", up: true  },
    { label: "Direct Bookings",    value: "31%",                              sub: "▼ 2% vs target",       up: false },
  ];

  return (
    <div className="flex flex-col gap-0">

      {/* ── KPI row ─────────────────────────────────────────────────────────── */}
      <div className={`grid ${KPI_COLS} `}>
        {kpis.map((k, i) => (
          <div key={i} className={`py-8 ${i === 0 ? "" : "px-8"}`}>
            <p className="text-[11px] text-brand-text-muted mb-2 tracking-wide uppercase m-0">{k.label}</p>
            <p className="text-3xl font-extrabold text-brand-navy mb-1 m-0">{k.value}</p>
            <p className={`text-xs m-0 ${k.up ? "text-brand-green" : "text-brand-red"}`}>{k.sub}</p>
          </div>
        ))}
      </div>

      {/* ── Campaigns + Funnel ──────────────────────────────────────────────── */}
      <div className="grid grid-cols-2 gap-0 border-t border-gray-200 pt-10">

        <div className="pr-10 border-r border-gray-200">
          <SectionTitle>Ad Campaign Performance</SectionTitle>
          <div
            className="grid pb-2 border-b border-gray-200 mt-4"
            style={{ gridTemplateColumns: "2fr 80px 80px 80px 80px 40px" }}
          >
            {["Campaign", "Spend", "Revenue", "ROAS", "Conv.", ""].map((h, i) => (
              <p key={i} className="text-[11px] text-brand-text-light font-bold m-0 uppercase tracking-wide">{h}</p>
            ))}
          </div>
          <div className="divide-y divide-gray-200">
            {marketingData.campaigns.map((c, i) => <CampaignRow key={i} c={c}/>)}
          </div>
        </div>

        <div className="pl-10">
          <SectionTitle>Website Conversion Funnel</SectionTitle>
          <div className="mt-4">
            <FunnelChart funnel={marketingData.funnel}/>
          </div>
        </div>

      </div>

      {/* ── Email + Attribution ─────────────────────────────────────────────── */}
      <div className="grid grid-cols-2 gap-0 border-t border-gray-200 pt-10">

        <div className="pr-10 border-r border-gray-200">
          <SectionTitle>Email &amp; CRM Campaigns</SectionTitle>
          <div className="mt-4">
            <EmailTable emails={marketingData.emails}/>
          </div>
        </div>

        <div className="pl-10">
          <SectionTitle>Attribution — First vs Last Touch</SectionTitle>
          <div className="mt-4">
            <AttributionChart attribution={marketingData.attribution}/>
          </div>
        </div>

      </div>

    </div>
  );
}