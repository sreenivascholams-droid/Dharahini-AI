import React from "react";
import { useApp } from "../../context/AppContext";
import { NavigationTab } from "../../types";
import {
  LayoutDashboard,
  Calendar,
  CheckSquare,
  Target,
  MessageCircle,
  PhoneCall,
  Mic,
  MoreHorizontal,
} from "lucide-react";

export const MobileNav: React.FC = () => {
  const {
    activeTab,
    setActiveTab,
    setIsVoiceAssistantOpen,
    openQuickActionModal,
    tasks,
    whatsappChats,
  } = useApp();

  const pendingTasksCount = tasks.filter((t) => !t.completed).length;
  const unreadChatsCount = whatsappChats.reduce((acc, c) => acc + c.unreadCount, 0);

  const mainTabs: Array<{ id: NavigationTab; label: string; icon: React.ElementType; badge?: number }> = [
    { id: "dashboard", label: "Home", icon: LayoutDashboard },
    { id: "calendar", label: "Calendar", icon: Calendar },
    { id: "tasks", label: "Tasks", icon: CheckSquare, badge: pendingTasksCount },
    { id: "leads", label: "Leads", icon: Target },
    { id: "whatsapp", label: "WhatsApp", icon: MessageCircle, badge: unreadChatsCount },
    { id: "calls", label: "Calls", icon: PhoneCall },
  ];

  return (
    <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-slate-950/90 backdrop-blur-xl border-t border-slate-800/80 px-2 py-1.5 flex items-center justify-around shadow-2xl">
      {mainTabs.slice(0, 3).map((tab) => {
        const Icon = tab.icon;
        const isActive = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`relative flex flex-col items-center justify-center py-1 px-2 rounded-xl transition-all ${
              isActive
                ? "text-cyan-400 font-semibold"
                : "text-slate-400 hover:text-slate-200"
            }`}
          >
            <Icon className="w-5 h-5" />
            <span className="text-[10px] mt-0.5">{tab.label}</span>
            {Boolean(tab.badge && tab.badge > 0) && (
              <span className="absolute top-0 right-1 flex h-4 w-4 items-center justify-center rounded-full bg-cyan-500 text-[9px] font-bold text-slate-950 shadow-[0_0_8px_rgba(6,182,212,0.6)]">
                {tab.badge}
              </span>
            )}
          </button>
        );
      })}

      {/* Floating Center Voice Button */}
      <button
        onClick={() => setIsVoiceAssistantOpen(true)}
        className="flex flex-col items-center justify-center -mt-5 p-3 rounded-full bg-gradient-to-tr from-cyan-400 to-indigo-600 text-white shadow-[0_0_15px_rgba(34,211,238,0.5)] ring-4 ring-[#020408] active:scale-95 transition-transform"
        id="mobile-center-voice-trigger"
        title="Hey Dharshini Voice Assistant"
      >
        <Mic className="w-5 h-5 animate-pulse" />
      </button>

      {mainTabs.slice(3).map((tab) => {
        const Icon = tab.icon;
        const isActive = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`relative flex flex-col items-center justify-center py-1 px-2 rounded-xl transition-all ${
              isActive
                ? "text-cyan-400 font-semibold"
                : "text-slate-400 hover:text-slate-200"
            }`}
          >
            <Icon className="w-5 h-5" />
            <span className="text-[10px] mt-0.5">{tab.label}</span>
            {Boolean(tab.badge && tab.badge > 0) && (
              <span className="absolute top-0 right-1 flex h-4 w-4 items-center justify-center rounded-full bg-cyan-500 text-[9px] font-bold text-slate-950 shadow-[0_0_8px_rgba(6,182,212,0.6)]">
                {tab.badge}
              </span>
            )}
          </button>
        );
      })}

      {/* More menu drawer trigger */}
      <button
        onClick={() => openQuickActionModal("create_menu")}
        className="flex flex-col items-center justify-center py-1 px-2 text-slate-400 hover:text-slate-200"
      >
        <MoreHorizontal className="w-5 h-5" />
        <span className="text-[10px] mt-0.5">More</span>
      </button>
    </nav>
  );
};
