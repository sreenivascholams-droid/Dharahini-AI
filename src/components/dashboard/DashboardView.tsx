import React, { useState } from "react";
import { useApp } from "../../context/AppContext";
import { AIDailyBriefing } from "./AIDailyBriefing";
import {
  Sparkles,
  Sun,
  Moon,
  Volume2,
  VolumeX,
  Play,
  RotateCw,
  Plus,
  PhoneCall,
  MessageCircle,
  Calendar,
  CheckCircle2,
  Clock,
  AlertTriangle,
  Flame,
  Shield,
  Landmark,
  Building2,
  TrendingUp,
  ArrowUpRight,
  ChevronRight,
  Target,
  CheckSquare,
  Users,
  MapPin,
  Layers,
} from "lucide-react";
import { motion } from "motion/react";

export const DashboardView: React.FC = () => {
  const {
    userName,
    dailyBriefing,
    briefingType,
    setBriefingType,
    refreshDailyBriefing,
    isBriefingLoading,
    isSpeaking,
    speakText,
    stopSpeaking,
    leads,
    tasks,
    calendarEvents,
    insurancePolicies,
    loanApplications,
    propertyListings,
    siteVisits,
    setActiveTab,
    startCall,
    toggleTask,
    openQuickActionModal,
    setIsVoiceAssistantOpen,
  } = useApp();

  const [filterIndustry, setFilterIndustry] = useState<string>("All");

  // Metrics
  const hotLeads = leads.filter((l) => l.score >= 85);
  const pendingTasks = tasks.filter((t) => !t.completed);
  const dueSoonPolicies = insurancePolicies.filter((p) => p.status === "Due Soon");
  const activeLoans = loanApplications.filter((l) => l.status !== "Rejected" && l.status !== "EMI Active");
  const upcomingSiteVisits = siteVisits.filter((s) => s.status === "Scheduled");

  // Follow-up escalation logic
  const followUp24h = leads.filter((l) => l.noFollowUpDays === 1);
  const followUp3d = leads.filter((l) => l.noFollowUpDays >= 2 && l.noFollowUpDays < 7);
  const followUp7d = leads.filter((l) => l.noFollowUpDays >= 7);

  // Today's agenda
  const todayAgenda = calendarEvents
    .filter((e) => e.date === "2026-08-18" || e.date.includes("18"))
    .sort((a, b) => a.time.localeCompare(b.time));

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12" id="dashboard-view-root">
      {/* 1. AI Daily Intelligence Briefing Hero Component */}
      <AIDailyBriefing />

      {/* 2. Instant Action Trays */}
      <div className="bg-slate-900/60 backdrop-blur-md p-4.5 rounded-3xl border border-slate-800/50 shadow-lg">
        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3">
          Instant Action Trays
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2.5">
          <button
            onClick={() => setIsVoiceAssistantOpen(true)}
            className="flex flex-col items-center justify-center p-3 rounded-2xl bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-300 border border-cyan-500/20 transition-all text-center group cursor-pointer"
          >
            <Sparkles className="w-5 h-5 mb-1.5 text-cyan-400 group-hover:scale-110 transition-transform" />
            <span className="text-xs font-semibold">Hey Dharshini</span>
          </button>

          <button
            onClick={() => openQuickActionModal("new_lead")}
            className="flex flex-col items-center justify-center p-3 rounded-2xl bg-orange-500/10 hover:bg-orange-500/20 text-orange-300 border border-orange-500/20 transition-all text-center group cursor-pointer"
          >
            <Target className="w-5 h-5 mb-1.5 text-orange-400 group-hover:scale-110 transition-transform" />
            <span className="text-xs font-semibold">+ New Lead</span>
          </button>

          <button
            onClick={() => openQuickActionModal("add_task")}
            className="flex flex-col items-center justify-center p-3 rounded-2xl bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-300 border border-emerald-500/20 transition-all text-center group cursor-pointer"
          >
            <CheckSquare className="w-5 h-5 mb-1.5 text-emerald-400 group-hover:scale-110 transition-transform" />
            <span className="text-xs font-semibold">+ Add Task</span>
          </button>

          <button
            onClick={() => openQuickActionModal("new_meeting")}
            className="flex flex-col items-center justify-center p-3 rounded-2xl bg-indigo-500/10 hover:bg-indigo-500/20 text-indigo-300 border border-indigo-500/20 transition-all text-center group cursor-pointer"
          >
            <Calendar className="w-5 h-5 mb-1.5 text-indigo-400 group-hover:scale-110 transition-transform" />
            <span className="text-xs font-semibold">Schedule Meet</span>
          </button>

          <button
            onClick={() => setActiveTab("whatsapp")}
            className="flex flex-col items-center justify-center p-3 rounded-2xl bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-300 border border-emerald-500/20 transition-all text-center group cursor-pointer"
          >
            <MessageCircle className="w-5 h-5 mb-1.5 text-emerald-400 group-hover:scale-110 transition-transform" />
            <span className="text-xs font-semibold">WhatsApp Quote</span>
          </button>

          <button
            onClick={() => startCall("Rajesh Kumar", "+91 98765 43210")}
            className="flex flex-col items-center justify-center p-3 rounded-2xl bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-300 border border-cyan-500/20 transition-all text-center group cursor-pointer"
          >
            <PhoneCall className="w-5 h-5 mb-1.5 text-cyan-400 group-hover:scale-110 transition-transform" />
            <span className="text-xs font-semibold">One-Tap Call</span>
          </button>

          <button
            onClick={() => openQuickActionModal("new_site_visit")}
            className="flex flex-col items-center justify-center p-3 rounded-2xl bg-purple-500/10 hover:bg-purple-500/20 text-purple-300 border border-purple-500/20 transition-all text-center group cursor-pointer"
          >
            <Building2 className="w-5 h-5 mb-1.5 text-purple-400 group-hover:scale-110 transition-transform" />
            <span className="text-xs font-semibold">Site Visit</span>
          </button>

          <button
            onClick={() => setActiveTab("coach")}
            className="flex flex-col items-center justify-center p-3 rounded-2xl bg-amber-500/10 hover:bg-amber-500/20 text-amber-300 border border-amber-500/20 transition-all text-center group cursor-pointer"
          >
            <Sparkles className="w-5 h-5 mb-1.5 text-amber-400 group-hover:scale-110 transition-transform" />
            <span className="text-xs font-semibold">Sales Coach</span>
          </button>
        </div>
      </div>

      {/* 3. Core Business KPIs & Revenue Tracker */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Today's Revenue Goal */}
        <div className="bg-slate-900/60 backdrop-blur-md p-5 rounded-3xl border border-slate-800/50 shadow-lg relative overflow-hidden">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400">Today's Revenue Goal</span>
            <span className="p-2 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
              <TrendingUp className="w-4 h-4" />
            </span>
          </div>
          <div className="mt-3 flex items-baseline justify-between">
            <span className="text-2xl font-bold text-white">₹18,500</span>
            <span className="text-xs font-medium text-slate-400">Target: ₹50,000</span>
          </div>
          <div className="mt-2.5">
            <div className="w-full bg-slate-950 rounded-full h-2 overflow-hidden border border-slate-800">
              <div className="bg-gradient-to-r from-cyan-500 to-indigo-500 h-2 rounded-full shadow-[0_0_8px_rgba(6,182,212,0.6)]" style={{ width: "37%" }} />
            </div>
            <p className="text-[11px] text-cyan-400 font-medium mt-1.5">
              37% achieved • Rajesh Kumar renewal pending
            </p>
          </div>
        </div>

        {/* Hot Leads Attention */}
        <div className="bg-slate-900/60 backdrop-blur-md p-5 rounded-3xl border border-slate-800/50 shadow-lg">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400">Hot Leads (Score &gt; 85%)</span>
            <span className="p-2 rounded-xl bg-orange-500/10 text-orange-400 border border-orange-500/20">
              <Flame className="w-4 h-4" />
            </span>
          </div>
          <div className="mt-3 flex items-baseline justify-between">
            <span className="text-2xl font-bold text-white">{hotLeads.length} Hot Leads</span>
            <span className="text-xs font-semibold text-orange-400 flex items-center">
              Avg Score: 92%
            </span>
          </div>
          <p className="text-[11px] text-slate-400 mt-2">
            Top: Rajesh Kumar (92%), Vikram Malhotra (95%)
          </p>
        </div>

        {/* Pending Follow-ups */}
        <div className="bg-slate-900/60 backdrop-blur-md p-5 rounded-3xl border border-slate-800/50 shadow-lg">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400">Follow-Up Escalations</span>
            <span className="p-2 rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/20">
              <AlertTriangle className="w-4 h-4" />
            </span>
          </div>
          <div className="mt-3 flex items-baseline justify-between">
            <span className="text-2xl font-bold text-white">
              {followUp24h.length + followUp3d.length + followUp7d.length} Alerts
            </span>
            <span className="text-xs font-semibold text-rose-400">
              {followUp7d.length} Critical 7D
            </span>
          </div>
          <div className="flex items-center space-x-2 mt-2 text-[11px]">
            <span className="px-1.5 py-0.5 bg-slate-950 border border-slate-800 rounded text-slate-300">24h: {followUp24h.length}</span>
            <span className="px-1.5 py-0.5 bg-amber-500/10 text-amber-300 border border-amber-500/20 rounded">3d: {followUp3d.length}</span>
            <span className="px-1.5 py-0.5 bg-rose-500/10 text-rose-300 border border-rose-500/20 rounded font-bold">7d: {followUp7d.length}</span>
          </div>
        </div>

        {/* Multi-Industry Pipeline */}
        <div className="bg-slate-900/60 backdrop-blur-md p-5 rounded-3xl border border-slate-800/50 shadow-lg">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400">Active Industry Deals</span>
            <span className="p-2 rounded-xl bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
              <Shield className="w-4 h-4" />
            </span>
          </div>
          <div className="mt-3 flex items-baseline justify-between">
            <span className="text-2xl font-bold text-white">
              {dueSoonPolicies.length + activeLoans.length + upcomingSiteVisits.length} Deals
            </span>
            <span className="text-xs font-medium text-cyan-400">₹3.92 Cr Active</span>
          </div>
          <p className="text-[11px] text-slate-400 mt-2">
            {dueSoonPolicies.length} Renewals • {activeLoans.length} Loans • {upcomingSiteVisits.length} Site Visits
          </p>
        </div>
      </div>

      {/* 4. Three Column Main Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Card 1: Smart Calendar Agenda */}
        <div className="bg-slate-900/60 backdrop-blur-md rounded-3xl border border-slate-800/50 p-5 flex flex-col justify-between shadow-lg">
          <div>
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-semibold text-sm text-white flex items-center gap-2">
                <Calendar className="w-4 h-4 text-cyan-400" />
                <span>Today's Smart Agenda</span>
              </h3>
              <button
                onClick={() => setActiveTab("calendar")}
                className="text-xs text-cyan-400 hover:text-cyan-300 font-semibold flex items-center space-x-0.5"
              >
                <span>Full Schedule</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="space-y-2.5">
              {todayAgenda.slice(0, 4).map((event) => (
                <div
                  key={event.id}
                  className={`p-3 rounded-2xl bg-white/5 border transition-all ${
                    event.completed
                      ? "border-slate-800/40 opacity-50"
                      : "border-white/5 hover:border-cyan-500/30 hover:bg-white/10"
                  }`}
                >
                  <div className="flex justify-between items-start">
                    <span className="text-xs font-semibold text-white">{event.title}</span>
                    <span className="text-xs font-mono text-cyan-400">{event.time}</span>
                  </div>
                  {event.location && (
                    <div className="flex items-center space-x-1 text-[11px] text-slate-400 mt-1">
                      <MapPin className="w-3 h-3 text-slate-500" />
                      <span className="truncate">{event.location}</span>
                    </div>
                  )}
                  {event.notes && (
                    <p className="text-[11px] text-slate-400 mt-1 leading-snug">{event.notes}</p>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-800 flex items-center justify-between">
            <span className="text-xs text-slate-400">{pendingTasks.length} pending tasks</span>
            <button
              onClick={() => setActiveTab("tasks")}
              className="text-xs font-semibold text-cyan-400 hover:underline cursor-pointer"
            >
              View All Tasks →
            </button>
          </div>
        </div>

        {/* Card 2: AI Sales Coach & Hot Lead Score Gauge */}
        <div className="bg-slate-900/60 backdrop-blur-md rounded-3xl border border-slate-800/50 p-5 flex flex-col justify-between shadow-lg">
          <div>
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-semibold text-sm text-white flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-cyan-400" />
                <span>AI Sales Coach</span>
              </h3>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-orange-400/10 text-orange-400 border border-orange-400/20 font-bold">
                Hot Lead Alert
              </span>
            </div>

            {/* Circular Score Gauge */}
            <div className="flex items-center gap-4 my-2">
              <div className="relative w-16 h-16 flex items-center justify-center">
                <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
                  <path
                    className="text-slate-800"
                    strokeWidth="3.5"
                    stroke="currentColor"
                    fill="none"
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  />
                  <path
                    className="text-cyan-400 drop-shadow-[0_0_8px_rgba(6,182,212,0.6)]"
                    strokeDasharray="92, 100"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    stroke="currentColor"
                    fill="none"
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  />
                </svg>
                <span className="absolute text-xs font-bold text-white">92%</span>
              </div>
              <div>
                <p className="text-xs text-slate-400 uppercase tracking-wider font-semibold">Priority Lead</p>
                <h4 className="font-bold text-white text-base">Rajesh Kumar</h4>
                <p className="text-xs text-slate-400">₹18,500 Health Insurance Renewal</p>
              </div>
            </div>

            {/* AI Recommendation Box */}
            <div className="bg-slate-800/50 rounded-2xl p-3.5 border border-slate-700/50 mt-3">
              <p className="text-xs text-slate-300 leading-relaxed">
                <span className="text-cyan-400 font-semibold">Pitch:</span> Emphasize 14,000+ cashless hospitals network and 20% no-claim bonus protection before the policy lapses.
              </p>
            </div>
          </div>

          <div className="flex gap-2 mt-4 pt-3 border-t border-slate-800">
            <button
              onClick={() => startCall("Rajesh Kumar", "+91 98765 43210")}
              className="flex-1 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-white text-xs font-semibold shadow-[0_0_12px_rgba(6,182,212,0.3)] transition-all flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <PhoneCall className="w-3.5 h-3.5" />
              <span>Call Now</span>
            </button>
            <button
              onClick={() => setActiveTab("whatsapp")}
              className="px-3 py-2 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-slate-200 border border-slate-700/60 text-xs font-semibold transition-all flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <MessageCircle className="w-3.5 h-3.5 text-emerald-400" />
              <span>WhatsApp</span>
            </button>
          </div>
        </div>

        {/* Card 3: Modules & Integrations Panel */}
        <div className="bg-slate-900/60 backdrop-blur-md rounded-3xl border border-slate-800/50 p-5 flex flex-col justify-between shadow-lg">
          <div>
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-semibold text-sm text-white">Modules & Tools</h3>
              <span className="text-[10px] text-slate-400 uppercase tracking-wider font-semibold">Active Sync</span>
            </div>

            {/* Quick module grid */}
            <div className="grid grid-cols-2 gap-2.5">
              <button
                onClick={() => setActiveTab("insurance")}
                className="bg-slate-800/40 hover:bg-slate-700/60 p-3 rounded-2xl border border-slate-700/50 flex flex-col gap-1 text-left transition-all group cursor-pointer"
              >
                <div className="w-7 h-7 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center">
                  <Shield className="w-4 h-4" />
                </div>
                <span className="text-xs font-semibold text-white group-hover:text-cyan-300">Insurance</span>
                <span className="text-[10px] text-slate-400">{dueSoonPolicies.length} renewals due</span>
              </button>

              <button
                onClick={() => setActiveTab("loans")}
                className="bg-slate-800/40 hover:bg-slate-700/60 p-3 rounded-2xl border border-slate-700/50 flex flex-col gap-1 text-left transition-all group cursor-pointer"
              >
                <div className="w-7 h-7 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 flex items-center justify-center">
                  <Landmark className="w-4 h-4" />
                </div>
                <span className="text-xs font-semibold text-white group-hover:text-cyan-300">Loans & EMI</span>
                <span className="text-[10px] text-slate-400">{activeLoans.length} active apps</span>
              </button>

              <button
                onClick={() => setActiveTab("realestate")}
                className="bg-slate-800/40 hover:bg-slate-700/60 p-3 rounded-2xl border border-slate-700/50 flex flex-col gap-1 text-left transition-all group cursor-pointer"
              >
                <div className="w-7 h-7 rounded-xl bg-orange-500/10 border border-orange-500/20 text-orange-400 flex items-center justify-center">
                  <Building2 className="w-4 h-4" />
                </div>
                <span className="text-xs font-semibold text-white group-hover:text-cyan-300">Real Estate</span>
                <span className="text-[10px] text-slate-400">{propertyListings.length} properties</span>
              </button>

              <button
                onClick={() => setActiveTab("whatsapp")}
                className="bg-slate-800/40 hover:bg-slate-700/60 p-3 rounded-2xl border border-slate-700/50 flex flex-col gap-1 text-left transition-all group cursor-pointer"
              >
                <div className="w-7 h-7 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center">
                  <MessageCircle className="w-4 h-4" />
                </div>
                <span className="text-xs font-semibold text-white group-hover:text-cyan-300">WhatsApp CRM</span>
                <span className="text-[10px] text-slate-400">Automated Bot</span>
              </button>
            </div>

            {/* Voice Assistant Visualizer Banner */}
            <div className="mt-3.5 p-3 rounded-2xl bg-gradient-to-br from-cyan-600/20 to-indigo-600/20 border border-white/10 flex items-center justify-between">
              <div>
                <p className="text-xs font-bold text-white">Voice Copilot</p>
                <p className="text-[10px] text-slate-400">Say 'Hey Dharshini' anytime</p>
              </div>
              <div className="flex gap-1 items-center">
                <div className="w-1 h-3 bg-cyan-400 rounded-full animate-bounce"></div>
                <div className="w-1 h-5 bg-cyan-400 rounded-full animate-bounce [animation-delay:75ms]"></div>
                <div className="w-1 h-7 bg-cyan-400 rounded-full animate-bounce [animation-delay:150ms]"></div>
                <div className="w-1 h-4 bg-cyan-400 rounded-full animate-bounce"></div>
              </div>
            </div>
          </div>

          {/* Integrations Status */}
          <div className="mt-4 pt-3 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
              <span>WhatsApp: Active</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
              <span>Email: Synced</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
