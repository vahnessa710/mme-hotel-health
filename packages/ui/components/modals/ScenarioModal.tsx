import { useState }   from "react";
import { GoldBtn }    from "../primitives";

interface ScenarioModalProps { onClose: () => void; }

export function ScenarioModal({ onClose }: ScenarioModalProps) {
  const [occ, setOcc] = useState<number>(76);
  const projected     = Math.round((occ / 76) * 216);
  const diff          = projected - 216;

  return (
    <div className="fixed inset-0 bg-brand-navy/50 z-50 flex items-center justify-center">
      <div className="bg-white rounded-2xl p-7 w-[390px] shadow-2xl">

        <div className="flex items-center gap-2.5 mb-1.5">
          <span className="text-xl">🔮</span>
          <h3 className="font-extrabold text-[17px] text-brand-navy m-0">Scenario Planner</h3>
        </div>

        <p className="text-sm text-brand-text-muted mb-5">
          What if occupancy changes next month?
        </p>

        <label className="text-sm text-brand-text-muted">
          Occupancy: <strong className="text-brand-navy">{occ}%</strong>
        </label>
        <input
          type="range" min={30} max={100} value={occ}
          onChange={e => setOcc(Number(e.target.value))}
          className="w-full my-2 mb-5 accent-brand-gold"
        />

        <div className="bg-brand-gold-bg border border-brand-gold-light rounded-xl p-4 mb-5">
          <p className="text-[11px] text-brand-text-muted mb-1">Projected RevPAR</p>
          <p className={`text-[30px] font-extrabold m-0 ${occ >= 76 ? "text-brand-green" : "text-brand-red"}`}>
            ${projected}
          </p>
          <p className="text-xs text-brand-text-muted mt-0.5">
            {diff >= 0 ? "▲" : "▼"} ${Math.abs(diff)} vs current $216
          </p>
        </div>

        <div className="flex gap-2.5">
          <button
            onClick={onClose}
            className="flex-1 py-2.5 bg-brand-cream border border-brand-border rounded-lg cursor-pointer font-semibold text-brand-text-muted font-sans"
          >
            Close
          </button>
          <GoldBtn>Save Scenario</GoldBtn>
        </div>

      </div>
    </div>
  );
}