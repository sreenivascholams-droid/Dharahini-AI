import React, { useState } from "react";
import { useApp } from "../../context/AppContext";
import {
  Settings,
  User,
  Sliders,
  Sparkles,
  Shield,
  Bell,
  Database,
  Smartphone,
  Save,
  CheckCircle2,
  RefreshCw,
  Lock,
  Layers,
  ChevronRight,
} from "lucide-react";

export const SettingsView: React.FC = () => {
  const { userName, setUserName, currentRole, setCurrentRole, setActiveTab, integrations } = useApp();

  const [localName, setLocalName] = useState(userName);
  const [voiceSpeed, setVoiceSpeed] = useState("1.0x");
  const [voiceTone, setVoiceTone] = useState("Polite & Professional Executive");
  const [autoWhatsAppFollowups, setAutoWhatsAppFollowups] = useState(true);
  const [geofenceRadius, setGeofenceRadius] = useState("50m");
  const [isSaved, setIsSaved] = useState(false);

  const connectedCount = integrations?.filter((i) => i.status === "connected").length || 0;
  const actionRequiredCount = integrations?.filter((i) => i.status === "action_required").length || 0;

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setUserName(localName);
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2500);
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto pb-12" id="settings-view-root">
      {/* Header */}
      <div className="bg-slate-900/60 backdrop-blur-md p-5 rounded-3xl border border-slate-800/50 shadow-lg flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <Settings className="w-5 h-5 text-cyan-400" />
            <h2 className="text-xl font-bold text-white">System Settings & Dharshini AI Configuration</h2>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Personalize your AI Voice assistant, role permissions, API connections, notification channels & security
          </p>
        </div>

        {isSaved && (
          <div className="flex items-center space-x-1.5 px-3.5 py-1.5 rounded-xl bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-semibold animate-pulse">
            <CheckCircle2 className="w-4 h-4" />
            <span>Preferences Saved</span>
          </div>
        )}
      </div>

      {/* Integration Hub Fast Link Banner */}
      <div className="bg-gradient-to-r from-cyan-950/40 via-indigo-950/30 to-slate-900/60 p-5 rounded-3xl border border-cyan-500/30 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-lg">
        <div className="flex items-center space-x-3.5">
          <div className="p-3 rounded-2xl bg-cyan-500/10 text-cyan-300 border border-cyan-500/20 shadow-[0_0_15px_rgba(6,182,212,0.2)]">
            <Layers className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-bold text-sm text-white flex items-center gap-2">
              <span>Centralized Integration Hub</span>
              {actionRequiredCount > 0 && (
                <span className="px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 text-[10px] font-bold">
                  {actionRequiredCount} Action Needed
                </span>
              )}
            </h3>
            <p className="text-xs text-slate-300 mt-0.5">
              Gmail / Outlook OAuth, Meta WhatsApp Business Cloud API, Google Calendar & DigiLocker KYC.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setActiveTab("integrations")}
          className="flex items-center justify-center space-x-2 px-4 py-2.5 rounded-2xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-xs font-bold transition-all shadow-[0_0_12px_rgba(6,182,212,0.3)] shrink-0 cursor-pointer"
        >
          <span>Open Hub ({connectedCount} Active)</span>
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        {/* User Profile */}
        <div className="bg-slate-900/60 backdrop-blur-md rounded-3xl border border-slate-800/50 p-6 shadow-lg space-y-4">
          <div className="flex items-center space-x-2 border-b border-slate-800 pb-3">
            <User className="w-4 h-4 text-cyan-400" />
            <h3 className="font-bold text-white text-sm">Account & Business Identity</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
                Display Name
              </label>
              <input
                type="text"
                value={localName}
                onChange={(e) => setLocalName(e.target.value)}
                placeholder="Sreenivas Rao"
                className="w-full px-3.5 py-2 text-xs bg-slate-950 rounded-xl border border-slate-800 text-white focus:outline-none focus:border-cyan-500"
              />
            </div>

            <div>
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
                Active Organization Role
              </label>
              <select
                value={currentRole}
                onChange={(e) => setCurrentRole(e.target.value as any)}
                className="w-full px-3.5 py-2 text-xs bg-slate-950 rounded-xl border border-slate-800 text-white focus:outline-none focus:border-cyan-500"
              >
                <option value="Business Owner">Business Owner (Full Access)</option>
                <option value="Insurance Agent">Insurance Agent</option>
                <option value="Loan Officer">Loan Officer</option>
                <option value="Real Estate Consultant">Real Estate Consultant</option>
                <option value="Team Leader">Team Leader</option>
                <option value="Admin">System Administrator</option>
              </select>
            </div>
          </div>
        </div>

        {/* AI Voice Assistant Persona */}
        <div className="bg-slate-900/60 backdrop-blur-md rounded-3xl border border-slate-800/50 p-6 shadow-lg space-y-4">
          <div className="flex items-center space-x-2 border-b border-slate-800 pb-3">
            <Sparkles className="w-4 h-4 text-cyan-400" />
            <h3 className="font-bold text-white text-sm">Dharshini Voice AI Persona & Speech Synthesis</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
                Voice Tone & Style
              </label>
              <select
                value={voiceTone}
                onChange={(e) => setVoiceTone(e.target.value)}
                className="w-full px-3.5 py-2 text-xs bg-slate-950 rounded-xl border border-slate-800 text-white focus:outline-none focus:border-cyan-500"
              >
                <option value="Polite & Professional Executive">Polite & Professional Executive</option>
                <option value="Empathetic Financial Advisor">Empathetic Financial Advisor</option>
                <option value="Fast & Crisp Sales Coach">Fast & Crisp Sales Coach</option>
                <option value="Telugu-English / Hindi-English Friendly">Bilingual Indian English</option>
              </select>
            </div>

            <div>
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
                Speech Rate
              </label>
              <select
                value={voiceSpeed}
                onChange={(e) => setVoiceSpeed(e.target.value)}
                className="w-full px-3.5 py-2 text-xs bg-slate-950 rounded-xl border border-slate-800 text-white focus:outline-none focus:border-cyan-500"
              >
                <option value="0.9x">0.9x (Relaxed & Deliberate)</option>
                <option value="1.0x">1.0x (Standard Natural)</option>
                <option value="1.15x">1.15x (Energetic & Quick)</option>
              </select>
            </div>
          </div>
        </div>

        {/* Business Automation Rules */}
        <div className="bg-slate-900/60 backdrop-blur-md rounded-3xl border border-slate-800/50 p-6 shadow-lg space-y-4">
          <div className="flex items-center space-x-2 border-b border-slate-800 pb-3">
            <Sliders className="w-4 h-4 text-cyan-400" />
            <h3 className="font-bold text-white text-sm">Automation & Geofencing Parameters</h3>
          </div>

          <div className="space-y-3">
            <label className="flex items-center justify-between p-3.5 rounded-2xl bg-slate-950/60 border border-slate-800 cursor-pointer">
              <div>
                <span className="text-xs font-bold text-white block">
                  Automated WhatsApp 24h & 7D Follow-up Dispatch
                </span>
                <span className="text-[11px] text-slate-400">
                  Automatically send polite reminders with renewal quotes when no call is logged
                </span>
              </div>
              <input
                type="checkbox"
                checked={autoWhatsAppFollowups}
                onChange={(e) => setAutoWhatsAppFollowups(e.target.checked)}
                className="w-4 h-4 accent-cyan-400 rounded"
              />
            </label>

            <div className="p-3.5 rounded-2xl bg-slate-950/60 border border-slate-800 flex items-center justify-between">
              <div>
                <span className="text-xs font-bold text-white block">GPS Geofence Check-in Tolerance</span>
                <span className="text-[11px] text-slate-400">Maximum allowed radius for site visit check-in verification</span>
              </div>
              <select
                value={geofenceRadius}
                onChange={(e) => setGeofenceRadius(e.target.value)}
                className="px-3 py-1.5 text-xs bg-slate-900 text-white rounded-xl border border-slate-800"
              >
                <option value="25m">25 meters</option>
                <option value="50m">50 meters</option>
                <option value="100m">100 meters</option>
              </select>
            </div>
          </div>
        </div>

        {/* Action Save Button */}
        <div className="flex items-center justify-end">
          <button
            type="submit"
            className="flex items-center space-x-2 px-6 py-3 rounded-2xl bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-white text-xs font-semibold shadow-[0_0_15px_rgba(6,182,212,0.3)] transition-all cursor-pointer"
          >
            <Save className="w-4 h-4" />
            <span>Save All Settings</span>
          </button>
        </div>
      </form>
    </div>
  );
};
