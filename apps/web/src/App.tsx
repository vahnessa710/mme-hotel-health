import { useState }                            from "react";
import type { Alert }                          from "@repo/shared/schemas/hotel";
// Combined Imports correctly!
import { Header, NavBar, DateStrip, MobileMenu, BottomNav, type TabName } from "@repo/ui/components/layout";
import { ScenarioModal }                       from "@repo/ui/components/modals/ScenarioModal";
import { OverviewTab }                         from "./pages/OverviewTab";
import  RevenueTab                             from "./pages/RevenueTab";
import { GuestExperienceTab }                  from "./pages/GuestExperienceTab";
import { OperationsTab }                       from "./pages/OperationsTab";
import { AlertsTab }                           from "./pages/AlertsTab";
import { MarketingTab }                        from "./pages/MarketingTab";
import { ExternalTab }                         from "./pages/ExternalTab";
import { hotelData }                           from "./data";

export default function App() {
  const [tab,      setTab]      = useState<TabName>("Overview");
  const [scenario, setScenario] = useState<boolean>(false);
  const [menuOpen, setMenuOpen] = useState<boolean>(false); 
  
  const [alerts,   setAlerts]   = useState<Alert[]>(
    hotelData.alerts.map(a => ({ ...a, dismissed: false }))
  );

  const dismiss = (id: number): void =>
    setAlerts(prev => prev.map(a => a.id === id ? { ...a, dismissed: true } : a));

  const visible = alerts.filter(a => !a.dismissed);

  const TABS: Record<TabName, React.ReactNode> = {
    "Overview":         <OverviewTab alerts={visible} onDismiss={dismiss}/>,
    "Revenue":          <RevenueTab/>,
    "Guest Experience": <GuestExperienceTab/>,
    "Operations":       <OperationsTab/>,
    "Marketing":        <MarketingTab/>,
    "External Intel":   <ExternalTab/>,
    "Alerts":           <AlertsTab alerts={alerts} onDismiss={dismiss}/>,
  };

  return (
    <div className="font-sans bg-gray-50 min-h-screen text-gray-900 relative">
      
      {scenario && <ScenarioModal onClose={() => setScenario(false)}/>}
      
      <Header 
        alertCount={visible.length} 
        onAlertsClick={() => setTab("Alerts")}
        onMenuClick={() => setMenuOpen(true)} 
      />
      
      <MobileMenu 
        isOpen={menuOpen} 
        onClose={() => setMenuOpen(false)} 
        tab={tab} 
        setTab={setTab} 
      />

      <NavBar tab={tab} setTab={setTab} onScenario={() => setScenario(true)}/>
      <DateStrip/>
      
      {/* Increased padding bottom (pb-32) so content isn't covered by the bottom nav */}
      <div className="px-4 md:px-10 lg:px-12 py-6 md:py-8 pb-32 md:pb-8 max-w-[1440px] mx-auto animate-in fade-in duration-500">
        {TABS[tab]}
      </div>

      {/* Bottom Nav connected to the Scenario button */}
      <BottomNav tab={tab} setTab={setTab} onScenario={() => setScenario(true)} />
      
    </div>
  );
}