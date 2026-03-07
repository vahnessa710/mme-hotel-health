import type { AdCampaign, ConversionFunnel, EmailCampaign, Attribution } from "@repo/shared/schemas/marketing";
import { SectionTitle }  from "@repo/ui/components/primitives";
import { marketingData } from "../data";

// ─── CampaignRow ──────────────────────────────────────────────────────────────
interface CampaignRowProps { c: AdCampaign; }
function CampaignRow({ c }: CampaignRowProps) {
  const trendClass = c.trend === "up" ? "text-emerald-600" : c.trend === "down" ? "text-red-500" : "text-gray-400";
  const trendIcon  = c.trend === "up" ? "▲" : c.trend === "down" ? "▼" : "—";
  
  return (
    <>
      {/* Desktop row */}
      <div
        className="hidden sm:grid items-center py-4"
        style={{ gridTemplateColumns: "2fr 100px 100px 80px 80px 40px" }}
      >
        <div>
          <p className="text-base font-bold text-gray-900 m-0">{c.name}</p>
          <span className={`text-[11px] font-extrabold tracking-wider uppercase ${c.channel === "Google" ? "text-amber-600 bg-amber-50 px-2 py-0.5 rounded-md" : "text-blue-600 bg-blue-50 px-2 py-0.5 rounded-md"}`}>
            {c.channel}
          </span>
        </div>
        <p className="text-sm font-medium text-gray-600 m-0">${c.spend.toLocaleString()}</p>
        <p className="text-sm font-bold text-gray-900 m-0">${c.revenue.toLocaleString()}</p>
        <p className="text-sm font-extrabold text-emerald-600 m-0 bg-emerald-50 px-2 py-1 rounded-md w-fit">{c.roas}x</p>
        <p className="text-sm font-medium text-gray-600 m-0">{c.conversions}</p>
        <p className={`text-sm font-bold m-0 ${trendClass}`}>{trendIcon}</p>
      </div>

      {/* Mobile card */}
      <div className="sm:hidden py-5 border-b border-gray-100 last:border-0">
        <div className="flex justify-between items-start mb-4">
          <div>
            <p className="text-base font-bold text-gray-900 m-0 mb-1">{c.name}</p>
            <span className={`text-[11px] font-extrabold tracking-wider uppercase ${c.channel === "Google" ? "text-amber-600 bg-amber-50 px-2 py-0.5 rounded-md" : "text-blue-600 bg-blue-50 px-2 py-0.5 rounded-md"}`}>
              {c.channel}
            </span>
          </div>
          <div className="flex items-center gap-2 shrink-0 ml-3">
            <span className="text-lg font-extrabold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-md">{c.roas}x</span>
            <span className={`text-sm font-bold ${trendClass}`}>{trendIcon}</span>
          </div>
        </div>
        <div className="flex gap-6">
          <div>
            <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Spend</p>
            <p className="text-sm font-bold text-gray-900 m-0">${c.spend.toLocaleString()}</p>
          </div>
          <div>
            <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Revenue</p>
            <p className="text-sm font-bold text-gray-900 m-0">${c.revenue.toLocaleString()}</p>
          </div>
          <div>
            <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Conv.</p>
            <p className="text-sm font-bold text-gray-900 m-0">{c.conversions}</p>
          </div>
        </div>
      </div>
    </>
  );
}

// ─── FunnelChart ──────────────────────────────────────────────────────────────
interface FunnelChartProps { funnel: ConversionFunnel[]; }
function FunnelChart({ funnel }: FunnelChartProps) {
  return (
    <div className="flex flex-col gap-4">
      {funnel.map((f, i) => (
        <div key={i}>
          <div className="flex justify-between mb-2">
            <span className="text-sm font-bold text-gray-600">{f.stage}</span>
            <span className="text-sm font-extrabold text-gray-900">
              {f.count.toLocaleString()}{" "}
              <span className="text-gray-400 font-medium ml-1">({f.pct}%)</span>
            </span>
          </div>
          {/* Bar thickness increased from h-1.5 to h-3 */}
          <div className="bg-gray-100 rounded-full h-3">
            <div
              className="h-3 rounded-full transition-all duration-500"
              style={{ width: `${f.pct}%`, background: i === 0 ? "#111827" : "#d97706", minWidth: "2%" }}
            />
          </div>
        </div>
      ))}
      {/* Transformed insight text into a proper alert box */}
      <div className="bg-amber-50 border border-amber-100 rounded-lg p-4 mt-4">
        <p className="text-sm font-medium text-amber-800 m-0 leading-relaxed">
          <span className="font-bold">💡 Optimization Opportunity:</span> Booking started → confirmed drop-off is <strong>70%</strong>. Consider simplifying the checkout flow.
        </p>
      </div>
    </div>
  );
}

// ─── EmailTable ───────────────────────────────────────────────────────────────
interface EmailTableProps { emails: EmailCampaign[]; }
function EmailTable({ emails }: EmailTableProps) {
  return (
    <>
      {/* Desktop table */}
      <div className="hidden sm:block">
        <div
          className="grid pb-3 border-b border-gray-200"
          style={{ gridTemplateColumns: "2fr 80px 80px 80px 80px" }}
        >
          {["Campaign", "Sent", "Open %", "Click %", "Revenue"].map(h => (
            <p key={h} className="text-xs text-gray-500 font-extrabold m-0 tracking-wider uppercase">{h}</p>
          ))}
        </div>
        <div className="divide-y divide-gray-100">
          {emails.map((e, i) => (
            <div
              key={i}
              className="grid py-4 items-center"
              style={{ gridTemplateColumns: "2fr 80px 80px 80px 80px" }}
            >
              <p className="text-base font-bold text-gray-900 m-0 pr-4">{e.name}</p>
              <p className="text-sm font-medium text-gray-600 m-0">{e.sent.toLocaleString()}</p>
              <p className={`text-sm font-bold m-0 ${e.openRate >= 40 ? "text-emerald-600" : "text-gray-500"}`}>{e.openRate}%</p>
              <p className={`text-sm font-bold m-0 ${e.clickRate >= 18 ? "text-emerald-600" : "text-gray-500"}`}>{e.clickRate}%</p>
              <p className="text-sm font-extrabold text-gray-900 m-0">${e.revenue.toLocaleString()}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Mobile: stacked cards */}
      <div className="sm:hidden flex flex-col gap-2">
        {emails.map((e, i) => (
          <div key={i} className="py-5 border-b border-gray-100 last:border-0">
            <div className="flex justify-between items-start mb-4">
              <p className="text-base font-bold text-gray-900 pr-2 m-0">{e.name}</p>
              <p className="text-base font-extrabold text-gray-900 shrink-0 m-0">${e.revenue.toLocaleString()}</p>
            </div>
            <div className="flex gap-8">
              <div>
                <p className="text-[11px] text-gray-500 font-bold uppercase tracking-wider mb-1 m-0">Sent</p>
                <p className="text-sm font-bold text-gray-900 m-0">{e.sent.toLocaleString()}</p>
              </div>
              <div>
                <p className="text-[11px] text-gray-500 font-bold uppercase tracking-wider mb-1 m-0">Open</p>
                <p className={`text-sm font-bold m-0 ${e.openRate >= 40 ? "text-emerald-600" : "text-gray-500"}`}>{e.openRate}%</p>
              </div>
              <div>
                <p className="text-[11px] text-gray-500 font-bold uppercase tracking-wider mb-1 m-0">Click</p>
                <p className={`text-sm font-bold m-0 ${e.clickRate >= 18 ? "text-emerald-600" : "text-gray-500"}`}>{e.clickRate}%</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

// ─── AttributionChart ─────────────────────────────────────────────────────────
interface AttributionChartProps { attribution: Attribution[]; }
function AttributionChart({ attribution }: AttributionChartProps) {
  return (
    <div className="flex flex-col gap-4">
      {attribution.map((a, i) => (
        <div key={i}>
          <div className="flex justify-between mb-2 flex-wrap gap-2">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-sm" style={{ background: a.color }}/>
              <span className="text-sm font-bold text-gray-900">{a.channel}</span>
            </div>
            <div className="flex gap-5">
              <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">First: <strong className="text-gray-900 text-sm ml-1">{a.firstTouch}%</strong></span>
              <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">Last: <strong className="text-gray-900 text-sm ml-1">{a.lastTouch}%</strong></span>
            </div>
          </div>
          {/* Chart thickened to h-2.5 */}
          <div className="flex gap-1 h-2.5">
            <div className="rounded-l-full opacity-100 transition-all duration-500" style={{ width: `${a.firstTouch}%`, background: a.color }}/>
            <div className="rounded-r-full opacity-30 transition-all duration-500" style={{ width: `${a.lastTouch}%`, background: a.color }}/>
          </div>
        </div>
      ))}
      <div className="flex gap-6 mt-2">
        {[["First touch", 1], ["Last touch", 0.3]].map(([lbl, op]) => (
          <div key={String(lbl)} className="flex items-center gap-2">
            <div className="w-6 h-2.5 bg-gray-500 rounded-full" style={{ opacity: Number(op) }}/>
            <span className="text-sm font-medium text-gray-600">{String(lbl)}</span>
          </div>
        ))}
      </div>
      
      {/* Insight Alert Box */}
      <div className="bg-blue-50 border border-blue-100 rounded-lg p-4 mt-4">
        <p className="text-sm font-medium text-blue-800 m-0 leading-relaxed">
           <span className="font-bold">💡 Channel Insight:</span> Google Ads drives <strong>38%</strong> of first touches but only <strong>29%</strong> of last — Email is closing more bookings than it gets credit for.
        </p>
      </div>
    </div>
  );
}

// ─── MarketingTab ─────────────────────────────────────────────────────────────
export function MarketingTab() {
  const totalSpend   = marketingData.campaigns.reduce((s, c) => s + c.spend, 0);
  const totalRevenue = marketingData.campaigns.reduce((s, c) => s + c.revenue, 0);
  const blendedRoas  = (totalRevenue / totalSpend).toFixed(1);

  const kpis = [
    { label: "Total Ad Spend",     value: `$${totalSpend.toLocaleString()}`,  sub: "This month",           up: true  },
    { label: "Revenue Attributed", value: `$${totalRevenue.toLocaleString()}`, sub: "From paid channels",   up: true  },
    { label: "Blended ROAS",       value: `${blendedRoas}x`,                  sub: "▲ 1.2x vs last month", up: true  },
    { label: "Direct Bookings",    value: "31%",                              sub: "▼ 2% vs target",       up: false },
  ];

  return (
    <div className="flex flex-col gap-6">

      {/* KPIs wrapped in elevated cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
        {kpis.map((k, i) => (
          <div key={i} className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
            <p className="text-xs font-extrabold text-gray-500 mb-2 tracking-wider uppercase m-0">{k.label}</p>
            <p className="text-3xl font-extrabold text-gray-900 mb-2 m-0 leading-none">{k.value}</p>
            <p className={`text-sm font-bold m-0 ${k.up ? "text-emerald-600" : "text-red-500"}`}>{k.sub}</p>
          </div>
        ))}
      </div>

      {/* Row 1: Campaigns + Funnel */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-8">
        <div className="flex flex-col lg:grid lg:grid-cols-2 gap-0">
          <div className="pb-10 lg:pb-0 lg:pr-12 lg:border-r border-gray-100">
            <SectionTitle>Ad Campaign Performance</SectionTitle>
            <div className="hidden sm:grid pb-3 border-b border-gray-200 mt-6" style={{ gridTemplateColumns: "2fr 100px 100px 80px 80px 40px" }}>
              {["Campaign", "Spend", "Revenue", "ROAS", "Conv.", ""].map((h, i) => (
                <p key={i} className="text-xs font-extrabold text-gray-500 m-0 uppercase tracking-wider">{h}</p>
              ))}
            </div>
            <div className="divide-y divide-gray-100 mt-2 sm:mt-0">
              {marketingData.campaigns.map((c, i) => <CampaignRow key={i} c={c}/>)}
            </div>
          </div>

          <div className="border-t lg:border-t-0 pt-10 lg:pt-0 lg:pl-12">
            <SectionTitle>Website Conversion Funnel</SectionTitle>
            <div className="mt-6">
              <FunnelChart funnel={marketingData.funnel}/>
            </div>
          </div>
        </div>
      </div>

      {/* Row 2: Email + Attribution */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-8 mb-10">
        <div className="flex flex-col lg:grid lg:grid-cols-2 gap-0">
          <div className="pb-10 lg:pb-0 lg:pr-12 lg:border-r border-gray-100">
            <SectionTitle>Email &amp; CRM Campaigns</SectionTitle>
            <div className="mt-6">
              <EmailTable emails={marketingData.emails}/>
            </div>
          </div>

          <div className="border-t lg:border-t-0 pt-10 lg:pt-0 lg:pl-12">
            <SectionTitle>Attribution — First vs Last Touch</SectionTitle>
            <div className="mt-6">
              <AttributionChart attribution={marketingData.attribution}/>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
}