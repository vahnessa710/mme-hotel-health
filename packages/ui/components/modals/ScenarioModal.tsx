import { useState }   from "react";
// Make sure to import the renamed button!
import { PrimaryBtn } from "../primitives"; 

interface ScenarioModalProps { onClose: () => void; }

export function ScenarioModal({ onClose }: ScenarioModalProps) {
  const [occ, setOcc] = useState<number>(76);
  const projected     = Math.round((occ / 76) * 216);
  const diff          = projected - 216;

  return (
    // Darker, blurrier backdrop
    <div className="fixed inset-0 bg-gray-900/60 backdrop-blur-sm z-50 flex items-center justify-center">
      <div className="bg-white rounded-2xl p-8 w-[420px] shadow-2xl border border-gray-100">

        <div className="flex items-center gap-3 mb-2">
          <span className="text-2xl">🔮</span>
          <h3 className="font-extrabold text-xl text-gray-900 m-0 tracking-tight">Scenario Planner</h3>
        </div>

        <p className="text-base font-medium text-gray-500 mb-8">
          What if occupancy changes next month?
        </p>

        <div className="flex justify-between items-baseline mb-3">
          <label className="text-sm font-bold text-gray-700">
            Occupancy Forecast
          </label>
          <span className="text-xl font-extrabold text-gray-900">{occ}%</span>
        </div>
        
        <input
          type="range" min={30} max={100} value={occ}
          onChange={e => setOcc(Number(e.target.value))}
          // Custom accent color removed; standard browser accent applies, or use tailwind accent-gray-900
          className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-gray-900 mb-8"
        />

        {/* Crisp results box */}
        <div className="bg-gray-50 border border-gray-200 rounded-xl p-5 mb-8">
          <p className="text-sm font-bold text-gray-500 mb-2 uppercase tracking-wide">Projected RevPAR</p>
          <div className="flex items-baseline gap-3">
            <p className={`text-4xl font-extrabold m-0 ${occ >= 76 ? "text-emerald-600" : "text-red-500"}`}>
              ${projected}
            </p>
            <p className={`text-sm font-bold mt-1 ${diff >= 0 ? "text-emerald-600" : "text-red-500"}`}>
              {diff >= 0 ? "▲" : "▼"} ${Math.abs(diff)} vs current $216
            </p>
          </div>
        </div>

        <div className="flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 py-3 bg-white border border-gray-300 hover:bg-gray-50 rounded-lg cursor-pointer font-bold text-gray-700 transition-colors"
          >
            Close
          </button>
          <div className="flex-1">
            {/* Note: In your actual layout, you'll need to make sure PrimaryBtn accepts fullWidth or style it appropriately */}
            <div className="w-full [&>button]:w-full [&>button]:py-3 [&>button]:text-base">
               <PrimaryBtn>Save Scenario</PrimaryBtn>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}