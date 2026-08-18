import React from "react";
import { useApp } from "../../context/AppContext";
import { NavigationTab } from "../../types";
import {
  LayoutDashboard,
  Calendar,
  CheckSquare,
  Target,
  Users,
  Shield,
  Landmark,
  Building2,
  MessageCircle,
  Mail,
  PhoneCall,
  FolderLock,
  MapPin,
  Sparkles,
  BarChart3,
  UserCheck,
  Settings,
  Layers,
  Mic,
  ChevronRight,
  TrendingUp,
} from "lucide-react";

interface NavItem {
  id: NavigationTab;
  label: string;
  icon: React.ElementType;
  badge?: number | string;
  category?: "Core" | "Industry Modules" | "Communication" | "AI & Tools" | "System";
}

export const Sidebar: React.FC = () => {
  const {
    activeTab,
    setActiveTab,
    setIsVoiceAssistantOpen,
    tasks,
    leads,
    whatsappChats,
    emails,
    integrations,
    currentRole,
  } = useApp();

  const pendingTasksCount = tasks.filter((t) => !t.completed).length;
  const hotLeadsCount = leads.filter((l) => l.score >= 85).length;
  const unreadChatsCount = whatsappChats.reduce((acc, c) => acc + c.unreadCount, 0);
  const unreadEmailsCount = emails.filter((e) => !e.isRead).length;
  const actionRequiredIntegrations = integrations?.filter((i) => i.status === "action_required").length || 0;

  const navItems: NavItem[] = [
    // Core
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard, category: "Core" },
    { id: "calendar", label: "Calendar", icon: Calendar, category: "Core" },
    { id: "tasks", label: "Tasks & Reminders", icon: CheckSquare, badge: pendingTasksCount, category: "Core" },
    { id: "leads", label: "CRM Leads", icon: Target, badge: hotLeadsCount > 0 ? `${hotLeadsCount} Hot` : undefined, category: "Core" },
    { id: "customers", label: "Customer 360", icon: Users, category: "Core" },

    // Industry Modules
    { id: "insurance", label: "Insurance Hub", icon: Shield, category: "Industry Modules" },
    { id: "loans", label: "Loan Manager", icon: Landmark, category: "Industry Modules" },
    { id: "realestate", label: "Real Estate", icon: Building2, category: "Industry Modules" },

    // Communication
    { id: "whatsapp", label: "WhatsApp CRM", icon: MessageCircle, badge: unreadChatsCount || undefined, category: "Communication" },
    { id: "email", label: "Smart Email", icon: Mail, badge: unreadEmailsCount || undefined, category: "Communication" },
    { id: "calls", label: "Voice Calls", icon: PhoneCall, category: "Communication" },

    // AI & Tools
    { id: "coach", label: "AI Sales Coach", icon: Sparkles, category: "AI & Tools" },
    { id: "documents", label: "Document Vault", icon: FolderLock, category: "AI & Tools" },
    { id: "gps", label: "GPS & Site Visits", icon: MapPin, category: "AI & Tools" },
    { id: "reports", label: "Analytics & BI", icon: BarChart3, category: "AI & Tools" },

    // System
    { id: "integrations", label: "Integration Hub", icon: Layers, badge: actionRequiredIntegrations > 0 ? "Alert" : undefined, category: "System" },
    { id: "team", label: "Team & Roles", icon: UserCheck, category: "System" },
    { id: "settings", label: "Settings", icon: Settings, category: "System" },
  ];

  const categories = ["Core", "Industry Modules", "Communication", "AI & Tools", "System"] as const;

  return (
    <aside className="hidden lg:flex flex-col w-64 bg-slate-950/80 backdrop-blur-md text-slate-200 border-r border-slate-800/50 h-screen sticky top-0 flex-shrink-0 select-none z-20">
      {/* Brand Header */}
      <div className="p-4.5 border-b border-slate-800/60 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 rounded bg-gradient-to-br from-cyan-400 to-indigo-600 flex items-center justify-center shadow-[0_0_15px_rgba(34,211,238,0.4)]">
            <span className="text-white font-bold italic text-base">D</span>
          </div>
          <div>
            <h1 className="text-lg font-semibold tracking-tight text-white uppercase italic flex items-center space-x-1">
              <span>Dharshini</span>
              <span className="text-cyan-400 font-light not-italic text-xs ml-1 px-1.5 py-0.5 rounded bg-cyan-500/10 border border-cyan-500/20">
                AI
              </span>
            </h1>
            <p className="text-[10px] text-slate-400 font-medium">Business Copilot & CRM</p>
          </div>
        </div>
      </div>

      {/* Voice Assistant Widget Button */}
      <div className="px-3.5 py-3">
        <button
          onClick={() => setIsVoiceAssistantOpen(true)}
          className="w-full flex items-center justify-between p-3 rounded-2xl bg-gradient-to-br from-cyan-600/20 to-indigo-600/20 border border-cyan-500/30 hover:border-cyan-400/60 text-white shadow-[0_0_15px_rgba(34,211,238,0.15)] transition-all group cursor-pointer"
          id="btn-sidebar-voice-trigger"
        >
          <div className="text-left">
            <p className="text-xs font-bold text-white group-hover:text-cyan-300 transition-colors">
              Dharshini Voice
            </p>
            <p className="text-[10px] text-slate-400 uppercase tracking-widest mt-0.5">
              Say 'Hey Dharshini'
            </p>
          </div>

          <div className="flex gap-1 items-center">
            <div className="w-1 h-3 bg-cyan-400 rounded-full animate-bounce"></div>
            <div className="w-1 h-5 bg-cyan-400 rounded-full animate-bounce [animation-delay:75ms]"></div>
            <div className="w-1 h-7 bg-cyan-400 rounded-full animate-bounce [animation-delay:150ms]"></div>
            <div className="w-1 h-5 bg-cyan-400 rounded-full animate-bounce [animation-delay:75ms]"></div>
            <div className="w-1 h-3 bg-cyan-400 rounded-full animate-bounce"></div>
          </div>
        </button>
      </div>

      {/* Navigation Links Scrollable */}
      <div className="flex-1 px-3 py-1 overflow-y-auto space-y-4.5 scrollbar-thin scrollbar-thumb-slate-800">
        {categories.map((cat) => {
          const items = navItems.filter((item) => item.category === cat);
          if (items.length === 0) return null;

          return (
            <div key={cat} className="space-y-1">
              <p className="px-3 text-[10px] font-bold tracking-widest text-slate-500 uppercase">
                {cat}
              </p>
              {items.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => setActiveTab(item.id)}
                    className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium transition-all ${
                      isActive
                        ? "bg-cyan-500/15 text-cyan-400 border border-cyan-500/30 shadow-[0_0_12px_rgba(34,211,238,0.2)] font-semibold"
                        : "text-slate-400 hover:text-white hover:bg-slate-900/60"
                    }`}
                    id={`nav-item-${item.id}`}
                  >
                    <div className="flex items-center space-x-2.5 truncate">
                      <Icon className={`w-4 h-4 flex-shrink-0 ${isActive ? "text-cyan-400" : "text-slate-400"}`} />
                      <span className="truncate">{item.label}</span>
                    </div>

                    {item.badge && (
                      <span
                        className={`px-1.5 py-0.5 text-[10px] font-semibold rounded-full ${
                          typeof item.badge === "string" && item.badge.includes("Hot")
                            ? "bg-orange-500/20 text-orange-300 border border-orange-500/30"
                            : isActive
                            ? "bg-cyan-400/20 text-cyan-200 border border-cyan-400/30"
                            : "bg-slate-800 text-slate-300 border border-slate-700"
                        }`}
                      >
                        {item.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          );
        })}
      </div>

      {/* User Role Footer */}
      <div className="p-3.5 border-t border-slate-800/80 bg-slate-950/90">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2.5 truncate">
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-slate-700 to-cyan-700 text-white font-bold text-xs flex items-center justify-center border border-cyan-500/30">
              SR
            </div>
            <div className="truncate">
              <p className="text-xs font-semibold text-white truncate">Sreenivas Rao</p>
              <span className="inline-block text-[10px] text-cyan-400 font-medium truncate">
                {currentRole}
              </span>
            </div>
          </div>
          <div className="flex items-center text-cyan-400 text-xs font-semibold space-x-1">
            <TrendingUp className="w-3.5 h-3.5" />
            <span className="text-[10px]">₹50k Goal</span>
          </div>
        </div>
      </div>
    </aside>
  );
};
