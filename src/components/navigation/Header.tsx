import React, { useState } from "react";
import { useApp } from "../../context/AppContext";
import { UserRole } from "../../types";
import {
  Bell,
  Search,
  Mic,
  Plus,
  Sparkles,
  Sun,
  Moon,
  ChevronDown,
  Check,
  PhoneCall,
  UserCheck,
  Shield,
  Clock,
  X,
} from "lucide-react";

export const Header: React.FC = () => {
  const {
    currentRole,
    setCurrentRole,
    notifications,
    unreadNotificationCount,
    markNotificationAsRead,
    clearAllNotifications,
    setIsVoiceAssistantOpen,
    openQuickActionModal,
    briefingType,
    setBriefingType,
    refreshDailyBriefing,
    setActiveTab,
    startCall,
  } = useApp();

  const [isNotifOpen, setIsNotifOpen] = useState(false);
  const [isRoleDropdownOpen, setIsRoleDropdownOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const roles: UserRole[] = [
    "Business Owner",
    "Super Admin",
    "Sales Manager",
    "Telecaller",
    "Insurance Executive",
    "Loan Executive",
    "Real Estate Executive",
    "Customer",
  ];

  return (
    <header className="sticky top-0 z-30 flex items-center justify-between h-16 px-4 md:px-6 bg-slate-900/40 backdrop-blur-md border-b border-slate-800/50 shadow-lg text-slate-200">
      {/* Left Search Bar & Mobile Brand */}
      <div className="flex items-center space-x-3 flex-1 max-w-md">
        <div className="lg:hidden flex items-center gap-2 mr-1">
          <div className="w-7 h-7 rounded bg-gradient-to-br from-cyan-400 to-indigo-600 flex items-center justify-center shadow-[0_0_12px_rgba(34,211,238,0.4)]">
            <span className="text-white font-bold italic text-xs">D</span>
          </div>
          <span className="text-sm font-semibold tracking-tight text-white uppercase italic">
            Dharshini <span className="text-cyan-400 font-light not-italic">AI</span>
          </span>
        </div>

        <div className="relative w-full">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search leads, policies, loans, site visits, tasks..."
            className="w-full pl-9.5 pr-4 py-2 text-xs md:text-sm bg-slate-950/60 hover:bg-slate-900/80 focus:bg-slate-950 text-white rounded-xl border border-slate-800/70 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/30 placeholder-slate-500 transition-all"
            id="global-search-input"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery("")}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-200"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Right Controls */}
      <div className="flex items-center space-x-2 md:space-x-4">
        {/* Voice Active Pulse Pill */}
        <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/20">
          <div className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></div>
          <span className="text-[10px] md:text-xs font-medium text-cyan-400 uppercase tracking-widest">
            Voice Active
          </span>
        </div>

        {/* Morning / Evening AI Briefing Toggle */}
        <div className="hidden md:flex items-center bg-slate-950/70 p-0.5 rounded-xl border border-slate-800/80">
          <button
            onClick={() => {
              setBriefingType("morning");
              refreshDailyBriefing("morning");
            }}
            className={`flex items-center space-x-1 px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors ${
              briefingType === "morning"
                ? "bg-amber-500/20 text-amber-300 border border-amber-500/30 shadow-xs font-semibold"
                : "text-slate-400 hover:text-slate-200"
            }`}
            title="Morning Executive Briefing"
          >
            <Sun className="w-3.5 h-3.5 text-amber-400" />
            <span>Morning</span>
          </button>
          <button
            onClick={() => {
              setBriefingType("evening");
              refreshDailyBriefing("evening");
            }}
            className={`flex items-center space-x-1 px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors ${
              briefingType === "evening"
                ? "bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 shadow-xs font-semibold"
                : "text-slate-400 hover:text-slate-200"
            }`}
            title="Evening Sales & Operations Recap"
          >
            <Moon className="w-3.5 h-3.5 text-indigo-400" />
            <span>Evening</span>
          </button>
        </div>

        {/* Hey Dharshini Voice AI Trigger Button */}
        <button
          onClick={() => setIsVoiceAssistantOpen(true)}
          className="flex items-center space-x-1.5 px-3 py-1.5 md:py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-white text-xs font-semibold shadow-[0_0_15px_rgba(34,211,238,0.3)] transition-all active:scale-95"
          id="header-voice-mic-btn"
        >
          <Mic className="w-4 h-4 animate-pulse" />
          <span className="hidden md:inline">Voice AI</span>
        </button>

        {/* Quick Action Button */}
        <button
          onClick={() => openQuickActionModal("create_menu")}
          className="flex items-center space-x-1.5 px-3 py-1.5 md:py-2 rounded-xl bg-slate-800/80 hover:bg-slate-700/80 text-white text-xs font-medium border border-slate-700/50 shadow-xs transition-colors"
          id="header-quick-action-btn"
        >
          <Plus className="w-4 h-4" />
          <span className="hidden sm:inline">New Action</span>
        </button>

        {/* Notification Center */}
        <div className="relative">
          <button
            onClick={() => setIsNotifOpen(!isNotifOpen)}
            className="relative p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800/60 transition-colors"
            id="btn-header-notifications"
          >
            <Bell className="w-5 h-5" />
            {unreadNotificationCount > 0 && (
              <span className="absolute top-1.5 right-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-rose-500 text-[10px] font-bold text-white shadow-xs">
                {unreadNotificationCount}
              </span>
            )}
          </button>

          {isNotifOpen && (
            <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-slate-900/95 backdrop-blur-xl rounded-2xl shadow-2xl border border-slate-800/80 z-50 overflow-hidden">
              <div className="flex items-center justify-between px-4 py-3 bg-slate-950/80 border-b border-slate-800">
                <div className="flex items-center space-x-2">
                  <h3 className="font-semibold text-sm text-white">Notifications</h3>
                  {unreadNotificationCount > 0 && (
                    <span className="px-2 py-0.5 text-[10px] font-semibold bg-rose-500/20 text-rose-300 border border-rose-500/30 rounded-full">
                      {unreadNotificationCount} New
                    </span>
                  )}
                </div>
                <button
                  onClick={clearAllNotifications}
                  className="text-xs text-cyan-400 hover:text-cyan-300 font-medium"
                >
                  Mark all read
                </button>
              </div>

              <div className="max-h-80 overflow-y-auto divide-y divide-slate-800/50">
                {notifications.length === 0 ? (
                  <div className="p-6 text-center text-slate-500 text-xs">No new notifications</div>
                ) : (
                  notifications.map((notif) => (
                    <div
                      key={notif.id}
                      onClick={() => {
                        markNotificationAsRead(notif.id);
                        if (notif.linkTab) setActiveTab(notif.linkTab);
                        setIsNotifOpen(false);
                      }}
                      className={`p-3.5 hover:bg-slate-800/50 cursor-pointer transition-colors ${
                        !notif.read ? "bg-cyan-950/20" : ""
                      }`}
                    >
                      <div className="flex items-start justify-between">
                        <span
                          className={`text-[10px] font-bold uppercase px-1.5 py-0.5 rounded ${
                            notif.type === "critical"
                              ? "bg-rose-500/20 text-rose-300 border border-rose-500/30"
                              : notif.type === "important"
                              ? "bg-amber-500/20 text-amber-300 border border-amber-500/30"
                              : "bg-slate-800 text-slate-300 border border-slate-700"
                          }`}
                        >
                          {notif.type}
                        </span>
                        <span className="text-[11px] text-slate-400">{notif.timestamp}</span>
                      </div>
                      <h4 className="text-xs font-semibold text-white mt-1">{notif.title}</h4>
                      <p className="text-xs text-slate-300 mt-0.5 leading-relaxed">{notif.message}</p>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>

        {/* User Profile / Role Selector */}
        <div className="flex items-center gap-3 border-l border-slate-800 pl-3 md:pl-4">
          <div className="relative">
            <button
              onClick={() => setIsRoleDropdownOpen(!isRoleDropdownOpen)}
              className="flex items-center space-x-2 p-1 rounded-xl hover:bg-slate-800/60 transition-colors text-left"
              id="btn-role-switcher"
            >
              <div className="hidden sm:block text-right">
                <p className="text-xs font-medium text-white">Sreenivas Rao</p>
                <p className="text-[10px] text-cyan-400 uppercase font-medium tracking-tight">
                  {currentRole}
                </p>
              </div>
              <div className="w-8 h-8 rounded-full bg-slate-800 border border-slate-700 overflow-hidden flex items-center justify-center text-xs font-bold text-white bg-gradient-to-tr from-slate-700 to-cyan-700 shadow-[0_0_8px_rgba(34,211,238,0.2)]">
                SR
              </div>
              <ChevronDown className="w-3.5 h-3.5 text-slate-400 hidden sm:block" />
            </button>

            {isRoleDropdownOpen && (
              <div className="absolute right-0 mt-2 w-56 bg-slate-900/95 backdrop-blur-xl rounded-2xl shadow-2xl border border-slate-800 py-1 z-50">
                <div className="px-3 py-2 border-b border-slate-800">
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                    Switch Active Role
                  </p>
                </div>
                <div className="max-h-60 overflow-y-auto py-1">
                  {roles.map((role) => (
                    <button
                      key={role}
                      onClick={() => {
                        setCurrentRole(role);
                        setIsRoleDropdownOpen(false);
                      }}
                      className={`w-full flex items-center justify-between px-3.5 py-2 text-xs text-left transition-colors ${
                        currentRole === role
                          ? "bg-cyan-500/15 text-cyan-300 font-semibold"
                          : "text-slate-300 hover:bg-slate-800/60 hover:text-white"
                      }`}
                    >
                      <span>{role}</span>
                      {currentRole === role && <Check className="w-3.5 h-3.5 text-cyan-400" />}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};
