import type { Upsell }    from "@repo/shared/schemas/guest";
import { SectionTitle }   from "@repo/ui/components/primitives";
import { SentimentBar }   from "@repo/ui/components/charts";
import { guestData }      from "../data";

// ─── UpsellCard ───────────────────────────────────────────────────────────────
interface UpsellCardProps { item: Upsell; }
function UpsellCard({ item }: UpsellCardProps) {
  return (
    // Converted from plain text to a distinct actionable block
    <div className="flex flex-col gap-4 bg-gray-50 border border-gray-200 rounded-xl p-6 h-full transition-colors hover:border-gray-300">
      <span className="text-xs font-extrabold text-amber-800 bg-amber-100 px-3 py-1.5 rounded-md uppercase tracking-wider w-fit">
        💡 {item.trigger}
      </span>
      <p className="text-base font-bold text-gray-900 flex-1 m-0 leading-snug">
        {item.offer}
      </p>
      <button className="mt-2 self-start text-sm font-bold text-blue-600 hover:text-blue-800 transition-colors p-0 bg-transparent border-none cursor-pointer flex items-center gap-1.5">
        {item.action} <span aria-hidden="true" className="text-lg">→</span>
      </button>
    </div>
  );
}

// ─── GuestExperienceTab ───────────────────────────────────────────────────────
export function GuestExperienceTab() {
  return (
    <div className="flex flex-col gap-6">

      {/* ── Zone 1: Sentiment + Reviews wrapped in a Card ── */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-8">
        <div className="flex flex-col lg:grid lg:grid-cols-2 gap-0 lg:divide-x divide-gray-100">

          {/* Sentiment by touchpoint */}
          <div className="pb-10 lg:pb-0 lg:pr-12">
            <SectionTitle>Sentiment by Touchpoint</SectionTitle>
            <div className="mt-6 flex flex-col gap-4">
              {guestData.sentiment.map((s, i) => (
                <SentimentBar key={i} label={s.label} value={s.value} />
              ))}
            </div>
          </div>

          {/* Recent review themes */}
          <div className="border-t lg:border-t-0 pt-10 lg:pt-0 lg:pl-12">
            <SectionTitle>Recent Review Themes</SectionTitle>
            <div className="mt-2 divide-y divide-gray-100">
              {guestData.reviewThemes.map((t, i) => (
                <div key={i} className="flex items-center justify-between py-4">
                  <div className="flex items-center gap-4">
                    <span className="text-2xl">{t.pos ? "😊" : "😟"}</span>
                    <span className="text-base font-bold text-gray-900">{t.theme}</span>
                  </div>
                  <span className="text-sm font-bold text-gray-500 bg-gray-100 px-3 py-1.5 rounded-lg shrink-0 ml-4">
                    {t.count} mentions
                  </span>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>

      {/* ── Zone 2: Upsell Opportunities wrapped in a Card ── */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-8 mb-10">
        <div className="mb-6">
          <SectionTitle>AI-Triggered Upsell Opportunities</SectionTitle>
        </div>

        {/* Replaced the complex conditional borders/dividers with a clean CSS Grid.
          This behaves much better responsively and fits the modern platform look.
        */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {guestData.upsells.map((u, i) => (
            <div key={i} className="h-full">
              <UpsellCard item={u} />
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}