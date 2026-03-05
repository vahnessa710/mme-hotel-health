import type { Upsell }       from "@repo/shared/schemas/guest";
import { SectionTitle }        from "@repo/ui/components/primitives";
import { SentimentBar }        from "@repo/ui/components/charts";
import { guestData }           from "../data";

// ─── UpsellCard ───────────────────────────────────────────────────────────────
// No decorative background or border. Trigger line uses amber as a status
// signal (actionable insight), not decoration. Separator is whitespace alone.
interface UpsellCardProps { item: Upsell; }
function UpsellCard({ item }: UpsellCardProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <p className="text-[11px] font-medium text-amber-600 uppercase tracking-wide">
        💡 {item.trigger}
      </p>
      <p className="text-sm font-semibold text-gray-900">{item.offer}</p>
      <button className="mt-1 self-start text-xs font-medium text-blue-600 hover:text-blue-800 transition-colors">
        {item.action} →
      </button>
    </div>
  );
}

// ─── GuestExperienceTab ───────────────────────────────────────────────────────
export function GuestExperienceTab() {
  return (
    <div className="flex flex-col gap-10">

      {/* ── Zone 1: Sentiment + Reviews ─────────────────────────────────── */}
      <div className="grid grid-cols-2 gap-0 divide-x divide-gray-200">

        {/* Sentiment by touchpoint */}
        <div className="pr-10">
          <SectionTitle>Sentiment by Touchpoint</SectionTitle>
          <div className="mt-4 flex flex-col gap-3">
            {guestData.sentiment.map((s, i) => (
              <SentimentBar key={i} label={s.label} value={s.value} />
            ))}
          </div>
        </div>

        {/* Recent review themes */}
        <div className="pl-10">
          <SectionTitle>Recent Review Themes</SectionTitle>
          <div className="mt-4 divide-y divide-gray-200">
            {guestData.reviewThemes.map((t, i) => (
              <div key={i} className="flex items-center justify-between py-2.5">
                <div className="flex items-center gap-2">
                  <span>{t.pos ? "😊" : "😟"}</span>
                  <span className="text-sm text-gray-800">{t.theme}</span>
                </div>
                <span className="text-xs text-gray-400">{t.count} mentions</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Zone 2: Upsell Opportunities ────────────────────────────────── */}
      <div className="border-t border-gray-200 pt-10">
        <SectionTitle>AI-Triggered Upsell Opportunities</SectionTitle>
        <div className="mt-6 grid grid-cols-3 gap-0 divide-x divide-gray-200">
          {guestData.upsells.map((u, i) => (
            <div key={i} className={i === 0 ? "pr-8" : i === guestData.upsells.length - 1 ? "pl-8" : "px-8"}>
              <UpsellCard item={u} />
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}