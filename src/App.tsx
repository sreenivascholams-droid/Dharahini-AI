import React from "react";
import { AppProvider, useApp } from "./context/AppContext";
import { Sidebar } from "./components/navigation/Sidebar";
import { Header } from "./components/navigation/Header";
import { MobileNav } from "./components/navigation/MobileNav";
import { VoiceAssistantModal } from "./components/voice/VoiceAssistantModal";
import { ActiveCallOverlay } from "./components/communication/ActiveCallOverlay";
import { QuickActionModal } from "./components/navigation/QuickActionModal";

// Views
import { DashboardView } from "./components/dashboard/DashboardView";
import { CalendarView } from "./components/calendar/CalendarView";
import { TasksView } from "./components/tasks/TasksView";
import { LeadsView } from "./components/crm/LeadsView";
import { CustomersView } from "./components/crm/CustomersView";
import { InsuranceModuleView } from "./components/industry/InsuranceModuleView";
import { LoanModuleView } from "./components/industry/LoanModuleView";
import { RealEstateModuleView } from "./components/industry/RealEstateModuleView";
import { WhatsAppModuleView } from "./components/communication/WhatsAppModuleView";
import { EmailModuleView } from "./components/communication/EmailModuleView";
import { CallsModuleView } from "./components/communication/CallsModuleView";
import { DocumentsVaultModuleView } from "./components/industry/DocumentsVaultModuleView";
import { GpsVisitsModuleView } from "./components/industry/GpsVisitsModuleView";
import { SalesCoachModuleView } from "./components/industry/SalesCoachModuleView";
import { ReportsAnalyticsView } from "./components/industry/ReportsAnalyticsView";
import { TeamRolesView } from "./components/industry/TeamRolesView";
import { SettingsView } from "./components/industry/SettingsView";
import { IntegrationHubView } from "./components/industry/IntegrationHubView";

const AppContent: React.FC = () => {
  const { activeTab } = useApp();

  const renderActiveView = () => {
    switch (activeTab) {
      case "dashboard":
        return <DashboardView />;
      case "calendar":
        return <CalendarView />;
      case "tasks":
        return <TasksView />;
      case "leads":
        return <LeadsView />;
      case "customers":
        return <CustomersView />;
      case "insurance":
        return <InsuranceModuleView />;
      case "loans":
        return <LoanModuleView />;
      case "realestate":
        return <RealEstateModuleView />;
      case "whatsapp":
        return <WhatsAppModuleView />;
      case "email":
        return <EmailModuleView />;
      case "calls":
        return <CallsModuleView />;
      case "documents":
        return <DocumentsVaultModuleView />;
      case "gps":
        return <GpsVisitsModuleView />;
      case "coach":
        return <SalesCoachModuleView />;
      case "reports":
        return <ReportsAnalyticsView />;
      case "team":
        return <TeamRolesView />;
      case "integrations":
        return <IntegrationHubView />;
      case "settings":
        return <SettingsView />;
      default:
        return <DashboardView />;
    }
  };

  return (
    <div className="bg-[#020408] text-slate-200 min-h-screen flex flex-row antialiased selection:bg-cyan-500/30 selection:text-cyan-200 overflow-hidden font-sans">
      {/* Desktop Persistent Sidebar */}
      <Sidebar />

      {/* Main Content Workspace */}
      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden">
        <Header />

        <main className="flex-1 overflow-y-auto px-3 sm:px-6 md:px-8 py-5 pb-28 lg:pb-8 scrollbar-thin">
          {renderActiveView()}
        </main>
      </div>

      {/* Mobile Bottom Navigation */}
      <MobileNav />

      {/* Global AI Voice Assistant Modal */}
      <VoiceAssistantModal />

      {/* Global Active Call Overlay */}
      <ActiveCallOverlay />

      {/* Global Quick Action Modal */}
      <QuickActionModal />
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}

