import React, { useState } from "react";
import { useApp } from "../../context/AppContext";
import { SiteVisit } from "../../types";
import {
  MapPin,
  Navigation,
  Compass,
  CheckCircle2,
  Clock,
  User,
  Building2,
  Calendar,
  Sparkles,
  PhoneCall,
  Plus,
  Route,
  ArrowUpRight,
  ShieldCheck,
} from "lucide-react";

export const GpsVisitsModuleView: React.FC = () => {
  const { siteVisits, updateSiteVisit, startCall, openQuickActionModal } = useApp();
  const [activeFilter, setActiveFilter] = useState<"all" | "scheduled" | "completed" | "in_progress">("all");
  const [checkedInVisitId, setCheckedInVisitId] = useState<string | null>(null);

  const filteredVisits = siteVisits.filter((v) => {
    if (activeFilter === "all") return true;
    return v.status === activeFilter;
  });

  const handleCheckIn = (id: string) => {
    setCheckedInVisitId(id);
    updateSiteVisit(id, { status: "in_progress" });
  };

  const handleCompleteVisit = (id: string) => {
    updateSiteVisit(id, { status: "completed" });
    setCheckedInVisitId(null);
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12" id="gps-visits-root">
      {/* Header */}
      <div className="bg-slate-900/60 backdrop-blur-md p-5 rounded-3xl border border-slate-800/50 shadow-lg flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <Navigation className="w-5 h-5 text-cyan-400" />
            <h2 className="text-xl font-bold text-white">GPS & Field Site Visit Services</h2>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Real-time geolocation tracking, route navigation, client arrival check-in & field visit logging
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => openQuickActionModal("new_site_visit")}
            className="flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-white text-xs font-semibold shadow-[0_0_15px_rgba(6,182,212,0.3)] transition-all cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Schedule Site Visit</span>
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-slate-900/60 backdrop-blur-md p-4 rounded-3xl border border-slate-800/50 shadow-lg">
          <p className="text-xs font-semibold text-slate-400">Total Scheduled Visits</p>
          <div className="mt-2 flex items-baseline justify-between">
            <span className="text-2xl font-bold text-white">{siteVisits.length} Visits</span>
            <span className="text-xs font-bold text-cyan-400">This Week</span>
          </div>
        </div>

        <div className="bg-slate-900/60 backdrop-blur-md p-4 rounded-3xl border border-slate-800/50 shadow-lg">
          <p className="text-xs font-semibold text-slate-400">GPS Verified Check-in</p>
          <div className="mt-2 flex items-baseline justify-between">
            <span className="text-2xl font-bold text-emerald-400">100% Geo-fence</span>
            <span className="text-xs font-bold text-slate-400">Accuracy &lt;10m</span>
          </div>
        </div>

        <div className="bg-slate-900/60 backdrop-blur-md p-4 rounded-3xl border border-slate-800/50 shadow-lg">
          <p className="text-xs font-semibold text-slate-400">Optimized Route Distance</p>
          <div className="mt-2 flex items-baseline justify-between">
            <span className="text-2xl font-bold text-indigo-400">18.4 km</span>
            <span className="text-xs font-bold text-cyan-400">Save 45 mins</span>
          </div>
        </div>

        <div className="bg-slate-900/60 backdrop-blur-md p-4 rounded-3xl border border-slate-800/50 shadow-lg">
          <p className="text-xs font-semibold text-slate-400">Site Conversion Rate</p>
          <div className="mt-2 flex items-baseline justify-between">
            <span className="text-2xl font-bold text-orange-400">68%</span>
            <span className="text-xs font-bold text-slate-400">Post-Visit Close</span>
          </div>
        </div>
      </div>

      {/* Main Grid: Interactive Map Simulation & Visits List */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 min-h-[550px]">
        {/* Simulated GPS Radar Map (7 cols) */}
        <div className="lg:col-span-7 bg-slate-900/60 backdrop-blur-md rounded-3xl border border-slate-800/50 p-6 flex flex-col justify-between shadow-lg relative overflow-hidden">
          <div>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-2">
                <Compass className="w-5 h-5 text-cyan-400 animate-spin" style={{ animationDuration: "12s" }} />
                <h3 className="font-bold text-white text-base">Live Field Radar & Geofence</h3>
              </div>
              <span className="text-xs px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-semibold flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                <span>GPS Live Signal</span>
              </span>
            </div>

            {/* Radar Visual Canvas Area */}
            <div className="relative w-full h-80 rounded-2xl bg-[#030712] border border-slate-800 overflow-hidden flex items-center justify-center p-4">
              {/* Concentric radar rings */}
              <div className="absolute w-72 h-72 rounded-full border border-cyan-500/10 animate-ping" style={{ animationDuration: "4s" }}></div>
              <div className="absolute w-60 h-60 rounded-full border border-cyan-500/20"></div>
              <div className="absolute w-40 h-40 rounded-full border border-cyan-500/30"></div>
              <div className="absolute w-20 h-20 rounded-full border border-cyan-500/40"></div>

              {/* Grid Lines */}
              <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b15_1px,transparent_1px),linear-gradient(to_bottom,#1e293b15_1px,transparent_1px)] bg-[size:24px_24px]"></div>

              {/* Agent Center Pin */}
              <div className="relative z-10 flex flex-col items-center">
                <div className="w-5 h-5 rounded-full bg-cyan-400 shadow-[0_0_15px_rgba(34,211,238,0.8)] border-2 border-white flex items-center justify-center">
                  <div className="w-2 h-2 bg-slate-950 rounded-full"></div>
                </div>
                <span className="text-[10px] font-bold text-cyan-300 bg-slate-950/80 px-2 py-0.5 rounded-full mt-1 border border-cyan-500/30">
                  Your Location (Jubilee Hills)
                </span>
              </div>

              {/* Site Pins */}
              <div className="absolute top-12 left-16 flex flex-col items-center group cursor-pointer">
                <div className="w-4 h-4 rounded-full bg-orange-400 border border-white flex items-center justify-center shadow-[0_0_10px_rgba(251,146,60,0.8)]">
                  <Building2 className="w-2.5 h-2.5 text-slate-950" />
                </div>
                <span className="text-[9px] font-semibold text-orange-200 bg-slate-950/90 px-1.5 py-0.5 rounded mt-0.5 border border-orange-400/30 whitespace-nowrap">
                  Green Valley (3.2 km)
                </span>
              </div>

              <div className="absolute bottom-14 right-20 flex flex-col items-center group cursor-pointer">
                <div className="w-4 h-4 rounded-full bg-emerald-400 border border-white flex items-center justify-center shadow-[0_0_10px_rgba(52,211,153,0.8)]">
                  <Building2 className="w-2.5 h-2.5 text-slate-950" />
                </div>
                <span className="text-[9px] font-semibold text-emerald-200 bg-slate-950/90 px-1.5 py-0.5 rounded mt-0.5 border border-emerald-400/30 whitespace-nowrap">
                  Cyber City Commercial (5.8 km)
                </span>
              </div>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
            <div className="flex items-center space-x-2">
              <Route className="w-4 h-4 text-cyan-400" />
              <span>Optimized Multi-Stop Navigation Ready</span>
            </div>
            <button
              onClick={() => alert("Launching Google Maps with optimized multi-stop route directions")}
              className="text-xs font-semibold text-cyan-400 hover:text-cyan-300 flex items-center gap-1 cursor-pointer"
            >
              <span>Open in Google Maps</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Site Visits Schedule List (5 cols) */}
        <div className="lg:col-span-5 bg-slate-900/60 backdrop-blur-md rounded-3xl border border-slate-800/50 p-5 flex flex-col justify-between shadow-lg space-y-4">
          <div>
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-bold text-white text-sm">Site Visit Schedule</h3>
              <div className="flex items-center bg-slate-950 p-1 rounded-xl border border-slate-800">
                {(["all", "scheduled", "completed"] as const).map((t) => (
                  <button
                    key={t}
                    onClick={() => setActiveFilter(t)}
                    className={`px-2.5 py-0.5 text-[10px] font-semibold rounded-lg capitalize transition-all ${
                      activeFilter === t
                        ? "bg-cyan-500/20 text-cyan-400 border border-cyan-500/30"
                        : "text-slate-400 hover:text-white"
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-3 overflow-y-auto max-h-[420px] pr-1">
              {filteredVisits.map((visit) => (
                <div
                  key={visit.id}
                  className={`p-4 rounded-2xl border transition-all ${
                    visit.status === "completed"
                      ? "bg-slate-950/40 border-slate-800/50 opacity-70"
                      : "bg-slate-950/70 border-slate-800 hover:border-cyan-500/40"
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <span className="text-xs font-bold text-white">{visit.propertyName}</span>
                      <div className="flex items-center gap-1.5 text-slate-400 text-[11px] mt-0.5">
                        <User className="w-3 h-3 text-slate-500" />
                        <span>Client: {visit.clientName}</span>
                      </div>
                    </div>
                    <span
                      className={`text-[10px] px-2 py-0.5 rounded-full font-bold capitalize ${
                        visit.status === "completed"
                          ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                          : visit.status === "in_progress"
                          ? "bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 animate-pulse"
                          : "bg-orange-500/10 text-orange-400 border border-orange-500/20"
                      }`}
                    >
                      {visit.status.replace("_", " ")}
                    </span>
                  </div>

                  <div className="flex items-center space-x-2 text-[11px] text-slate-400 mt-2">
                    <Clock className="w-3 h-3 text-cyan-400" />
                    <span>
                      {visit.date} at {visit.time}
                    </span>
                  </div>

                  {visit.notes && (
                    <p className="text-[11px] text-slate-400 mt-1.5 leading-snug">{visit.notes}</p>
                  )}

                  {/* Actions */}
                  <div className="mt-3 pt-2.5 border-t border-slate-800/80 flex items-center justify-between gap-2">
                    <button
                      onClick={() => startCall(visit.clientName, visit.phone)}
                      className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors flex items-center gap-1 text-xs"
                      title="Call Client"
                    >
                      <PhoneCall className="w-3 h-3 text-cyan-400" />
                      <span>Call</span>
                    </button>

                    {visit.status !== "completed" ? (
                      visit.status === "in_progress" || checkedInVisitId === visit.id ? (
                        <button
                          onClick={() => handleCompleteVisit(visit.id)}
                          className="px-3 py-1 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold flex items-center gap-1 cursor-pointer"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>Complete Visit</span>
                        </button>
                      ) : (
                        <button
                          onClick={() => handleCheckIn(visit.id)}
                          className="px-3 py-1 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-white text-xs font-semibold shadow-[0_0_10px_rgba(6,182,212,0.3)] flex items-center gap-1 cursor-pointer"
                        >
                          <ShieldCheck className="w-3.5 h-3.5" />
                          <span>GPS Check-In</span>
                        </button>
                      )
                    ) : (
                      <span className="text-[11px] text-emerald-400 font-semibold flex items-center gap-1">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Visit Completed</span>
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-2 border-t border-slate-800">
            <button
              onClick={() => openQuickActionModal("new_site_visit")}
              className="w-full py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-semibold transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5 text-cyan-400" />
              <span>+ Add Another Site Visit</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
