import { PrimaryBtn } from "../primitives";

// ─── Header ──────────────────────────────────────────────────────────────────
interface HeaderProps {
  alertCount:    number;
  onAlertsClick: () => void;
  onMenuClick:   () => void;
}
export function Header({ alertCount, onAlertsClick, onMenuClick }: HeaderProps) {
  return (
    <>
      {/* 📱 MOBILE NATIVE HEADER */}
      <div className="md:hidden bg-white px-4 flex items-center justify-between h-[64px] border-b border-gray-200 sticky top-0 z-20">
        
        <button onClick={onMenuClick} className="p-2 -ml-2 text-slate-900 bg-transparent border-none cursor-pointer">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
        
        <div className="text-center flex-1 flex flex-col items-center justify-center">
          <div className="flex items-center gap-2">
            {/* Peg matching: Dark Teal Logo Block */}
            <div className="w-5 h-5 bg-teal-900 rounded flex items-center justify-center text-white text-[10px] font-bold">M</div>
            <p className="text-slate-900 font-extrabold text-sm tracking-tight m-0 uppercase">Hotel Health</p>
          </div>
          <p className="text-slate-500 text-[10px] font-medium m-0">Mantra Melbourne Epping</p>
        </div>

        <div className="flex items-center gap-3">
          <button onClick={onAlertsClick} className="relative p-1 bg-transparent border-none text-slate-500 cursor-pointer">
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M12 22c1.1 0 2-.9 2-2h-4c0 1.1.9 2 2 2zm6-6v-5c0-3.07-1.63-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68C7.64 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2zm-2 1H8v-6c0-2.48 1.51-4.5 4-4.5s4 2.02 4 4.5v6z"/></svg>
            {alertCount > 0 && <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-orange-500 rounded-full border-2 border-white"></span>}
          </button>
          <div className="w-8 h-8 rounded-full bg-slate-100 text-slate-700 flex items-center justify-center font-bold cursor-pointer">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
            </svg>
          </div>
        </div>
      </div>

      {/* 💻 DESKTOP HEADER */}
      <div className="hidden md:flex bg-white px-10 items-center justify-between h-[72px] border-b border-gray-200 sticky top-0 z-20">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-4 pr-6 border-r border-gray-200">
            {/* Peg matching: Dark Teal Logo Block */}
            <div className="w-10 h-10 rounded-lg bg-teal-900 flex items-center justify-center text-white font-bold text-xl shadow-sm">M</div>
            <div>
              {/* Slate text for the light background */}
              <p className="text-slate-900 font-extrabold text-lg m-0 tracking-tight">MANTRA</p>
              <p className="text-slate-500 text-xs font-medium m-0">Melbourne Epping</p>
            </div>
          </div>
          <p className="text-slate-500 font-bold text-sm m-0 hidden sm:block">Hotel Health Dashboard</p>
        </div>
        <div className="flex items-center gap-4">
          {/* Changed to solid light background pills since the header is white */}
          <span className="bg-emerald-50 text-emerald-700 border border-emerald-100 text-[11px] px-3 py-1 rounded-full font-bold tracking-wide uppercase flex items-center gap-1.5">
            <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse shadow-sm" /> Live
          </span>
          <button onClick={onAlertsClick} className="bg-rose-50 text-rose-700 border border-rose-100 text-[11px] px-3 py-1 rounded-full font-bold tracking-wide cursor-pointer hover:bg-rose-100 transition-colors flex items-center gap-1.5 uppercase border-none">
            {alertCount > 0 && <span className="w-4 h-4 rounded-full bg-rose-500 text-white flex items-center justify-center text-[10px]">{alertCount}</span>} Alerts
          </button>
          <div className="w-10 h-10 rounded-full bg-slate-100 border border-gray-200 flex items-center justify-center text-slate-700 text-sm font-bold cursor-pointer hover:bg-slate-200 transition-colors ml-2 shadow-sm">GM</div>
        </div>
      </div>
    </>
  );
}

// ─── Navigation Components ───────────────────────────────────────────────────
export type TabName = "Overview" | "Revenue" | "Guest Experience" | "Operations" | "Marketing" | "External Intel" | "Alerts";
export const NAV_TABS: TabName[] = ["Overview", "Revenue", "Guest Experience", "Operations", "Marketing", "External Intel", "Alerts"];

interface NavBarProps { tab: TabName; setTab: (t: TabName) => void; onScenario: () => void; }

// 💻 DESKTOP NAV (Top Bar)
export function NavBar({ tab, setTab, onScenario }: NavBarProps) {
  return (
    <div className="hidden md:flex bg-white border-b border-gray-200 px-10 items-center justify-between sticky top-[72px] z-10 shadow-sm">
      <div className="flex hide-scrollbar flex-1 mr-4">
        {NAV_TABS.map(n => (
          <button key={n} onClick={() => setTab(n)} className={`whitespace-nowrap px-1 py-5 mr-8 border-none bg-transparent cursor-pointer text-[15px] font-bold border-b-[3px] transition-colors relative top-[1px] ${tab === n ? "text-teal-900 border-teal-900" : "text-slate-500 border-transparent hover:text-slate-800"}`}>
            {n}
          </button>
        ))}
      </div>
      <div className="shrink-0 py-3 hidden sm:block">
         <PrimaryBtn small outline onClick={onScenario}>Scenario Planner</PrimaryBtn>
      </div>
    </div>
  );
}

// 📱 MOBILE NAV (Bottom Bar)
export function BottomNav({ tab, setTab, onScenario }: NavBarProps) {
  const icons: Record<string, JSX.Element> = {
    "Overview": <path d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />,
    "Alerts":   <path d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />,
    "Revenue":  <path d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />,
    "Operations":<path d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
  };

  const leftTabs: TabName[] = ["Overview", "Alerts"];
  const rightTabs: TabName[] = ["Revenue", "Operations"];

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 flex justify-between items-center px-4 pb-6 pt-2 z-50 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
      {leftTabs.map(n => {
        const isActive = tab === n;
        return (
          <button key={n} onClick={() => setTab(n)} className="flex flex-col items-center gap-1.5 bg-transparent border-none p-2 cursor-pointer w-16">
            <svg className={`w-6 h-6 ${isActive ? "text-teal-900" : "text-slate-400"}`} fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">{icons[n]}</svg>
            <span className={`text-[10px] font-extrabold uppercase tracking-wide ${isActive ? "text-teal-900" : "text-slate-400"}`}>{n === "Overview" ? "Overview" : "Alerts"}</span>
          </button>
        );
      })}

      {/* Floating Orange Action Button stays exactly as you liked it */}
      <div className="relative -top-6 flex flex-col items-center">
        <button onClick={onScenario} className="w-14 h-14 bg-[#f97316] rounded-full flex items-center justify-center text-white shadow-lg border-4 border-white cursor-pointer active:bg-orange-600 transition-colors">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={3} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" /></svg>
        </button>
        <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wide absolute -bottom-5 w-20 text-center">Actions</span>
      </div>

      {rightTabs.map(n => {
        const isActive = tab === n;
        return (
          <button key={n} onClick={() => setTab(n)} className="flex flex-col items-center gap-1.5 bg-transparent border-none p-2 cursor-pointer w-16">
            <svg className={`w-6 h-6 ${isActive ? "text-teal-900" : "text-slate-400"}`} fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">{icons[n]}</svg>
            <span className={`text-[10px] font-extrabold uppercase tracking-wide ${isActive ? "text-teal-900" : "text-slate-400"}`}>{n === "Revenue" ? "Revenue" : "Operations"}</span>
          </button>
        );
      })}
    </div>
  );
}

// ─── Mobile Slide-out Menu ───────────────────────────────────────────────────
interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  tab: TabName;
  setTab: (t: TabName) => void;
}
export function MobileMenu({ isOpen, onClose, tab, setTab }: MobileMenuProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex md:hidden">
      <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity" onClick={onClose} />
      <div className="relative w-[280px] max-w-[80%] bg-white h-full shadow-2xl flex flex-col animate-in slide-in-from-left-full duration-300">
        <div className="p-5 border-b border-gray-100 flex justify-between items-center bg-slate-50">
          <span className="font-extrabold text-slate-900 text-lg">Menu</span>
          <button onClick={onClose} className="p-2 -mr-2 text-slate-400 hover:text-slate-600 bg-transparent border-none cursor-pointer text-xl">✕</button>
        </div>
        <div className="flex flex-col p-3 overflow-y-auto">
          {NAV_TABS.map(n => {
            const isActive = tab === n;
            return (
              <button key={n} onClick={() => { setTab(n); onClose(); }} className={`p-4 text-left rounded-xl font-bold transition-colors text-base border-none cursor-pointer mb-1 ${isActive ? "bg-teal-50 text-teal-900" : "bg-transparent text-slate-700 hover:bg-slate-50"}`}>
                {n}
              </button>
            )
          })}
        </div>
      </div>
    </div>
  );
}

// ─── DateStrip ───────────────────────────────────────────────────────────────
export function DateStrip() {
  return (
    <div className="hidden md:flex bg-white border-b border-gray-200 px-10 py-3 gap-8">
      <span className="text-sm text-slate-500 whitespace-nowrap">
        <strong className="text-slate-900 font-bold mr-1.5">Today:</strong> Wednesday 4 March 2026
      </span>
      <span className="text-sm text-slate-500 whitespace-nowrap">
        <strong className="text-slate-900 font-bold mr-1.5">Occupancy:</strong> 76% <span className="text-emerald-500 font-bold ml-1">▲4% WoW</span>
      </span>
    </div>
  );
}