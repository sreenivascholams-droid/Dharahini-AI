import React, { useState } from "react";
import { useApp } from "../../context/AppContext";
import {
  Sparkles,
  Sun,
  Moon,
  Volume2,
  VolumeX,
  Play,
  RotateCw,
  Target,
  Flame,
  CheckSquare,
  TrendingUp,
  PhoneCall,
  MessageCircle,
  Calendar,
  Shield,
  Clock,
  ArrowUpRight,
  CheckCircle2,
  ChevronRight,
  MapPin,
  RefreshCw,
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export const AIDailyBriefing: React.FC = () => {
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
    siteVisits,
    setActiveTab,
    startCall,
    toggleTask,
    openQuickActionModal,
  } = useApp();

  const [activeTabSection, setActiveTabSection] = useState<"overview" | "hotleads" | "tasks" | "goals">("overview");

  // Key metrics calculated live
  const hotLeads = leads.filter((l) => l.score >= 80).slice(0, 4);
  const pendingTasks = tasks.filter((t) => !t.completed).slice(0, 4);
  const todaysSiteVisits = siteVisits.filter((s) => s.status === "Scheduled");
  const urgentRenewals = insurancePolicies.filter((p) => p.status === "Due Soon" || p.status === "Grace Period");

  // Revenue goal calculation
  const targetRevenueMonth = 1500000; // 15 Lakhs
  const currentRevenueMonth = 920000;  // 9.2 Lakhs
  const revenuePercent = Math.min(100, Math.round((currentRevenueMonth / targetRevenueMonth) * 100));

  const handleToggleAudio = () => {
    if (isSpeaking) {
      stopSpeaking();
    } else {
      speakText(dailyBriefing.spokenText || dailyBriefing.summary);
    }
  };

  return (
    <div
      className="bg-slate-900/60 backdrop-blur-md rounded-3xl border border-slate-800/60 p-6 md:p-8 relative overflow-hidden shadow-2xl space-y-6"
      id="ai-daily-briefing-card"
    >
      {/* Background Ambient Glows */}
      <div className="absolute -right-16 -top-16 w-72 h-72 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -left-16 -bottom-16 w-72 h-72 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Top Bar: Title, Morning/Evening Switch, Audio Playback & Refresh */}
      <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-5">
        <div className="space-y-1">
          <div className="flex items-center space-x-2">
            <span className="p-2 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 shadow-[0_0_12px_rgba(6,182,212,0.3)]">
              <Sparkles className="w-4 h-4" />
            </span>
            <div>
              <h2 className="text-lg md:text-xl font-bold text-white flex items-center gap-2">
                <span>AI Daily Intelligence Briefing</span>
                <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                  Gemini 2.5 Live
                </span>
              </h2>
              <p className="text-xs text-slate-400">
                Good {briefingType === "morning" ? "Morning" : "Evening"}, {userName}. Here is your tailored daily execution plan.
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-center flex-wrap gap-2">
          {/* Morning / Evening Toggle */}
          <div className="flex items-center bg-slate-950 p-1 rounded-xl border border-slate-800">
            <button
              onClick={() => {
                setBriefingType("morning");
                refreshDailyBriefing("morning");
              }}
              className={`flex items-center space-x-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
                briefingType === "morning"
                  ? "bg-amber-500/20 text-amber-300 border border-amber-500/30 shadow-[0_0_10px_rgba(245,158,11,0.2)]"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              <Sun className="w-3.5 h-3.5" />
              <span>Morning</span>
            </button>
            <button
              onClick={() => {
                setBriefingType("evening");
                refreshDailyBriefing("evening");
              }}
              className={`flex items-center space-x-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
                briefingType === "evening"
                  ? "bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 shadow-[0_0_10px_rgba(99,102,241,0.2)]"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              <Moon className="w-3.5 h-3.5" />
              <span>Evening</span>
            </button>
          </div>

          {/* Voice Playback Button */}
          <button
            onClick={handleToggleAudio}
            className={`flex items-center space-x-1.5 px-3.5 py-1.5 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
              isSpeaking
                ? "bg-rose-500/20 text-rose-300 border-rose-500/40 animate-pulse shadow-[0_0_12px_rgba(244,63,94,0.3)]"
                : "bg-cyan-500/10 text-cyan-300 border-cyan-500/30 hover:bg-cyan-500/20 shadow-[0_0_10px_rgba(6,182,212,0.2)]"
            }`}
            title={isSpeaking ? "Pause Audio" : "Listen to Voice Briefing"}
          >
            {isSpeaking ? (
              <>
                <VolumeX className="w-3.5 h-3.5" />
                <span>Stop Voice</span>
              </>
            ) : (
              <>
                <Volume2 className="w-3.5 h-3.5" />
                <span>Listen Briefing</span>
              </>
            )}
          </button>

          {/* Regenerate Briefing */}
          <button
            onClick={() => refreshDailyBriefing(briefingType)}
            disabled={isBriefingLoading}
            className="p-2 rounded-xl bg-slate-950 hover:bg-slate-800 text-slate-300 border border-slate-800 transition-colors disabled:opacity-50 cursor-pointer"
            title="Refresh with fresh CRM updates"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isBriefingLoading ? "animate-spin text-cyan-400" : ""}`} />
          </button>
        </div>
      </div>

      {/* Main Briefing Summary Box */}
      <div className="bg-slate-950/70 p-4 md:p-5 rounded-2xl border border-slate-800/80 space-y-3">
        <div className="flex items-start justify-between gap-3">
          <p className="text-sm md:text-base font-medium text-slate-100 leading-relaxed">
            "{dailyBriefing.summary}"
          </p>
        </div>

        {/* Priority Focus Badges */}
        <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-900">
          <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
            Today's AI Focus:
          </span>
          {dailyBriefing.priorityFocus.map((focus, idx) => (
            <span
              key={idx}
              className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-slate-900 text-cyan-300 border border-cyan-500/20 flex items-center space-x-1"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
              <span>{focus}</span>
            </span>
          ))}
        </div>
      </div>

      {/* 3 Core Highlight Columns: Hot Leads, Urgent Tasks, Revenue Goals */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* 1. Hot Leads Radar */}
        <div className="bg-slate-950/60 p-4 rounded-2xl border border-slate-800/80 flex flex-col justify-between space-y-3 hover:border-amber-500/30 transition-all">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Flame className="w-4 h-4 text-amber-400" />
              <h3 className="font-bold text-xs text-white uppercase tracking-wider">Hot Leads (Score ≥ 80)</h3>
            </div>
            <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30">
              {hotLeads.length} Urgent
            </span>
          </div>

          <div className="space-y-2 flex-1">
            {hotLeads.map((lead) => (
              <div
                key={lead.id}
                className="p-2.5 rounded-xl bg-slate-900/80 border border-slate-800/80 flex items-center justify-between gap-2 hover:border-slate-700 transition-colors"
              >
                <div className="min-w-0">
                  <p className="font-bold text-xs text-white truncate">{lead.name}</p>
                  <p className="text-[10px] text-slate-400 truncate">
                    {lead.industry} • ₹{(lead.estimatedValue / 1000).toFixed(0)}k est.
                  </p>
                </div>
                <div className="flex items-center space-x-1 shrink-0">
                  <button
                    onClick={() => startCall(lead.name, lead.phone, lead.id)}
                    className="p-1.5 rounded-lg bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-400 border border-cyan-500/20 transition-colors cursor-pointer"
                    title="Call Lead"
                  >
                    <PhoneCall className="w-3 h-3" />
                  </button>
                  <button
                    onClick={() => setActiveTab("whatsapp")}
                    className="p-1.5 rounded-lg bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border border-emerald-500/20 transition-colors cursor-pointer"
                    title="WhatsApp Message"
                  >
                    <MessageCircle className="w-3 h-3" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <button
            onClick={() => setActiveTab("leads")}
            className="text-[11px] font-semibold text-cyan-400 hover:text-cyan-300 flex items-center justify-center space-x-1 pt-1 cursor-pointer"
          >
            <span>View All CRM Leads</span>
            <ChevronRight className="w-3 h-3" />
          </button>
        </div>

        {/* 2. Urgent Tasks Checklist */}
        <div className="bg-slate-950/60 p-4 rounded-2xl border border-slate-800/80 flex flex-col justify-between space-y-3 hover:border-indigo-500/30 transition-all">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <CheckSquare className="w-4 h-4 text-indigo-400" />
              <h3 className="font-bold text-xs text-white uppercase tracking-wider">Top Priority Tasks</h3>
            </div>
            <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
              {pendingTasks.length} Pending
            </span>
          </div>

          <div className="space-y-2 flex-1">
            {pendingTasks.map((task) => (
              <div
                key={task.id}
                onClick={() => toggleTask(task.id)}
                className="p-2.5 rounded-xl bg-slate-900/80 border border-slate-800/80 flex items-start space-x-2.5 cursor-pointer hover:border-slate-700 transition-colors group"
              >
                <div
                  className={`w-4 h-4 rounded-md border mt-0.5 flex items-center justify-center shrink-0 transition-colors ${
                    task.completed
                      ? "bg-emerald-500 border-emerald-400 text-white"
                      : "border-slate-700 group-hover:border-indigo-400"
                  }`}
                >
                  {task.completed && <CheckCircle2 className="w-3 h-3" />}
                </div>
                <div className="min-w-0 flex-1">
                  <p
                    className={`text-xs font-semibold leading-tight truncate ${
                      task.completed ? "line-through text-slate-500" : "text-white"
                    }`}
                  >
                    {task.title}
                  </p>
                  <p className="text-[10px] text-slate-400 flex items-center space-x-1 mt-0.5">
                    <Clock className="w-2.5 h-2.5" />
                    <span>{task.dueTime}</span>
                    <span className="text-slate-600">•</span>
                    <span className="text-indigo-300">{task.priority}</span>
                  </p>
                </div>
              </div>
            ))}
          </div>

          <button
            onClick={() => setActiveTab("tasks")}
            className="text-[11px] font-semibold text-indigo-400 hover:text-indigo-300 flex items-center justify-center space-x-1 pt-1 cursor-pointer"
          >
            <span>Manage Tasks & Reminders</span>
            <ChevronRight className="w-3 h-3" />
          </button>
        </div>

        {/* 3. Revenue Goals & Target Meter */}
        <div className="bg-slate-950/60 p-4 rounded-2xl border border-slate-800/80 flex flex-col justify-between space-y-3 hover:border-emerald-500/30 transition-all">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Target className="w-4 h-4 text-emerald-400" />
              <h3 className="font-bold text-xs text-white uppercase tracking-wider">Monthly Revenue Target</h3>
            </div>
            <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
              {revenuePercent}% Achieved
            </span>
          </div>

          <div className="space-y-3 py-1 flex-1 flex flex-col justify-center">
            <div>
              <div className="flex items-baseline justify-between mb-1.5">
                <span className="text-2xl font-bold text-white">
                  ₹{(currentRevenueMonth / 100000).toFixed(1)} <span className="text-xs text-slate-400 font-normal">Lakhs</span>
                </span>
                <span className="text-xs text-slate-400">
                  Target: <span className="text-emerald-400 font-bold">₹15.0 L</span>
                </span>
              </div>

              {/* Progress Bar */}
              <div className="w-full h-3 bg-slate-900 rounded-full overflow-hidden border border-slate-800">
                <div
                  className="h-full bg-gradient-to-r from-emerald-500 to-cyan-400 rounded-full shadow-[0_0_12px_rgba(16,185,129,0.4)] transition-all duration-500"
                  style={{ width: `${revenuePercent}%` }}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 text-[11px] pt-2 border-t border-slate-900">
              <div className="p-2 rounded-xl bg-slate-900/60 border border-slate-800">
                <span className="text-slate-400 block text-[10px]">Today's Target</span>
                <span className="font-bold text-white">₹{dailyBriefing.todayRevenueGoal}</span>
              </div>
              <div className="p-2 rounded-xl bg-slate-900/60 border border-slate-800">
                <span className="text-slate-400 block text-[10px]">Expected Closures</span>
                <span className="font-bold text-cyan-300">2 Deals (₹3.4L)</span>
              </div>
            </div>
          </div>

          <button
            onClick={() => setActiveTab("reports")}
            className="text-[11px] font-semibold text-emerald-400 hover:text-emerald-300 flex items-center justify-center space-x-1 pt-1 cursor-pointer"
          >
            <span>View Financial Analytics</span>
            <ChevronRight className="w-3 h-3" />
          </button>
        </div>
      </div>
    </div>
  );
};
