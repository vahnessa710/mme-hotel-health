import { useState }                        from "react";
import type { Alert }                      from "@repo/shared/schemas/hotel";
import { Header, NavBar, DateStrip,
         type TabName }                    from "@repo/ui/components/layout";
import { ScenarioModal }                   from "@repo/ui/components/modals/ScenarioModal";
import { OverviewTab }                     from "./pages/OverviewTab";
import  RevenueTab                       from "./pages/RevenueTab";
import { GuestExperienceTab }              from "./pages/GuestExperienceTab";
import { OperationsTab }                   from "./pages/OperationsTab";
import { AlertsTab }                       from "./pages/AlertsTab";
import { MarketingTab }                    from "./pages/MarketingTab";
import { ExternalTab }                     from "./pages/ExternalTab";
import { hotelData }                       from "./data";

export default function App() {
  const [tab,      setTab]      = useState<TabName>("Overview");
  const [scenario, setScenario] = useState<boolean>(false);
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
    <div className="font-sans bg-brand-cream min-h-screen text-brand-navy">
      {scenario && <ScenarioModal onClose={() => setScenario(false)}/>}
      <Header alertCount={visible.length} onAlertsClick={() => setTab("Alerts")}/>
      <NavBar tab={tab} setTab={setTab} onScenario={() => setScenario(true)}/>
      <DateStrip/>
      <div className="px-6 py-5 max-w-[1200px] mx-auto">
        {TABS[tab]}
      </div>
    </div>
  );
}