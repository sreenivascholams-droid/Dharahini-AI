import React, { useState } from "react";
import { useApp } from "../../context/AppContext";
import {
  PhoneCall,
  PhoneIncoming,
  PhoneOutgoing,
  PhoneMissed,
  Search,
  Sparkles,
  Play,
  Pause,
  Clock,
  User,
  Calendar,
  MessageCircle,
  FileText,
  TrendingUp,
  Plus,
} from "lucide-react";

export const CallsModuleView: React.FC = () => {
  const { callLogs, startCall, setActiveTab } = useApp();
  const [searchQuery, setSearchQuery] = useState("");
  const [filterType, setFilterType] = useState<"all" | "inbound" | "outbound" | "missed">("all");
  const [selectedCallId, setSelectedCallId] = useState<string>(callLogs[0]?.id || "");
  const [playingAudioId, setPlayingAudioId] = useState<string | null>(null);

  // Manual Dial Form State
  const [dialName, setDialName] = useState("");
  const [dialPhone, setDialPhone] = useState("");

  const filteredLogs = callLogs.filter((c) => {
    if (filterType === "inbound" && c.direction !== "inbound") return false;
    if (filterType === "outbound" && c.direction !== "outbound") return false;
    if (filterType === "missed" && c.status !== "missed") return false;

    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      return (
        c.contactName.toLowerCase().includes(q) ||
        c.phone.includes(q) ||
        (c.notes && c.notes.toLowerCase().includes(q))
      );
    }
    return true;
  });

  const selectedCall = callLogs.find((c) => c.id === selectedCallId) || callLogs[0];

  const handleStartCall = (e: React.FormEvent) => {
    e.preventDefault();
    if (!dialPhone) return;
    startCall(dialName || "Customer Lead", dialPhone);
    setDialName("");
    setDialPhone("");
  };

  const togglePlayAudio = (id: string) => {
    if (playingAudioId === id) {
      setPlayingAudioId(null);
    } else {
      setPlayingAudioId(id);
    }
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12" id="calls-module-root">
      {/* Header */}
      <div className="bg-slate-900/60 backdrop-blur-md p-5 rounded-3xl border border-slate-800/50 shadow-lg flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <PhoneCall className="w-5 h-5 text-cyan-400" />
            <h2 className="text-xl font-bold text-white">Smart Telephony & AI Call Logs</h2>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Real-time call tracking, AI live audio transcription, sentiment scoring & 1-tap CRM logging
          </p>
        </div>

        {/* Quick Dialer Trigger */}
        <form onSubmit={handleStartCall} className="flex items-center gap-2">
          <input
            type="tel"
            required
            value={dialPhone}
            onChange={(e) => setDialPhone(e.target.value)}
            placeholder="+91 Phone Number"
            className="px-3.5 py-2 text-xs bg-slate-950/80 rounded-xl border border-slate-800 text-white focus:outline-none focus:border-cyan-500 w-44"
          />
          <button
            type="submit"
            className="flex items-center space-x-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-white text-xs font-semibold shadow-[0_0_15px_rgba(6,182,212,0.3)] transition-all cursor-pointer"
          >
            <PhoneCall className="w-3.5 h-3.5" />
            <span>Dial Call</span>
          </button>
        </form>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-slate-900/60 backdrop-blur-md p-4 rounded-3xl border border-slate-800/50 shadow-lg">
          <p className="text-xs font-semibold text-slate-400">Total Calls Logged</p>
          <div className="mt-2 flex items-baseline justify-between">
            <span className="text-2xl font-bold text-white">{callLogs.length} Calls</span>
            <span className="text-xs font-bold text-cyan-400">Avg: 4m 12s</span>
          </div>
        </div>

        <div className="bg-slate-900/60 backdrop-blur-md p-4 rounded-3xl border border-slate-800/50 shadow-lg">
          <p className="text-xs font-semibold text-slate-400">Positive Sentiment</p>
          <div className="mt-2 flex items-baseline justify-between">
            <span className="text-2xl font-bold text-emerald-400">84% Rate</span>
            <span className="text-xs font-bold text-slate-400">AI Analyzed</span>
          </div>
        </div>

        <div className="bg-slate-900/60 backdrop-blur-md p-4 rounded-3xl border border-slate-800/50 shadow-lg">
          <p className="text-xs font-semibold text-slate-400">Pending Follow-ups</p>
          <div className="mt-2 flex items-baseline justify-between">
            <span className="text-2xl font-bold text-orange-400">4 Scheduled</span>
            <span className="text-xs font-bold text-slate-400">Auto Reminders</span>
          </div>
        </div>

        <div className="bg-slate-900/60 backdrop-blur-md p-4 rounded-3xl border border-slate-800/50 shadow-lg">
          <p className="text-xs font-semibold text-slate-400">Audio Transcripts</p>
          <div className="mt-2 flex items-baseline justify-between">
            <span className="text-2xl font-bold text-indigo-400">100% Ready</span>
            <span className="text-xs font-bold text-cyan-400">Instant AI</span>
          </div>
        </div>
      </div>

      {/* Main Grid: Calls List (7 cols) + Call Details & Transcript (5 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 min-h-[550px]">
        {/* Calls List */}
        <div className="lg:col-span-7 bg-slate-900/60 backdrop-blur-md rounded-3xl border border-slate-800/50 p-5 flex flex-col shadow-lg space-y-4">
          {/* Controls: Search & Filters */}
          <div className="flex flex-col sm:flex-row gap-3 items-center justify-between">
            <div className="relative w-full sm:w-72">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search contact, phone or keywords..."
                className="w-full pl-9 pr-3 py-2 text-xs bg-slate-950/70 text-white rounded-xl border border-slate-800 focus:outline-none focus:border-cyan-500 placeholder-slate-500"
              />
            </div>

            <div className="flex items-center bg-slate-950 p-1 rounded-xl border border-slate-800 self-start sm:self-auto">
              {(["all", "outbound", "inbound", "missed"] as const).map((t) => (
                <button
                  key={t}
                  onClick={() => setFilterType(t)}
                  className={`px-3 py-1 text-[11px] font-semibold rounded-lg capitalize transition-all ${
                    filterType === t
                      ? "bg-cyan-500/20 text-cyan-400 border border-cyan-500/30"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          {/* List Items */}
          <div className="space-y-2.5 overflow-y-auto max-h-[500px] pr-1">
            {filteredLogs.map((call) => (
              <div
                key={call.id}
                onClick={() => setSelectedCallId(call.id)}
                className={`p-4 rounded-2xl border transition-all cursor-pointer flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                  selectedCall?.id === call.id
                    ? "bg-cyan-500/10 border-cyan-500/40 shadow-[0_0_10px_rgba(34,211,238,0.15)]"
                    : "bg-slate-950/40 border-slate-800/60 hover:bg-slate-800/40"
                }`}
              >
                <div className="flex items-center space-x-3">
                  <div
                    className={`w-9 h-9 rounded-2xl flex items-center justify-center flex-shrink-0 ${
                      call.direction === "inbound"
                        ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                        : call.direction === "outbound"
                        ? "bg-cyan-500/10 text-cyan-400 border border-cyan-500/20"
                        : "bg-rose-500/10 text-rose-400 border border-rose-500/20"
                    }`}
                  >
                    {call.direction === "inbound" ? (
                      <PhoneIncoming className="w-4 h-4" />
                    ) : call.direction === "outbound" ? (
                      <PhoneOutgoing className="w-4 h-4" />
                    ) : (
                      <PhoneMissed className="w-4 h-4" />
                    )}
                  </div>

                  <div>
                    <div className="flex items-center space-x-2">
                      <span className="font-bold text-white text-xs">{call.contactName}</span>
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-slate-800 text-slate-300">
                        {call.phone}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-400 mt-0.5 line-clamp-1">{call.notes}</p>
                  </div>
                </div>

                <div className="flex items-center space-x-2 self-end sm:self-center">
                  <div className="text-right text-[11px] text-slate-400 mr-2">
                    <div>{call.timestamp}</div>
                    <div className="text-cyan-400 font-mono">{call.duration}</div>
                  </div>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      startCall(call.contactName, call.phone, call.leadId);
                    }}
                    className="p-2 rounded-xl bg-cyan-500/10 hover:bg-cyan-500/25 text-cyan-300 border border-cyan-500/30 transition-colors"
                    title="Call again"
                  >
                    <PhoneCall className="w-3.5 h-3.5" />
                  </button>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setActiveTab("whatsapp");
                    }}
                    className="p-2 rounded-xl bg-emerald-500/10 hover:bg-emerald-500/25 text-emerald-300 border border-emerald-500/30 transition-colors"
                    title="Send WhatsApp"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Selected Call Detail & AI Analysis Pane */}
        <div className="lg:col-span-5 bg-slate-900/60 backdrop-blur-md rounded-3xl border border-slate-800/50 p-6 flex flex-col justify-between shadow-lg">
          {selectedCall ? (
            <div className="space-y-5">
              {/* Header */}
              <div className="flex items-start justify-between border-b border-slate-800 pb-4">
                <div>
                  <h3 className="text-base font-bold text-white">{selectedCall.contactName}</h3>
                  <div className="flex items-center gap-2 mt-1 text-xs text-slate-400">
                    <span className="text-cyan-400 font-mono">{selectedCall.phone}</span>
                    <span>•</span>
                    <span>{selectedCall.timestamp}</span>
                  </div>
                </div>

                <button
                  onClick={() => startCall(selectedCall.contactName, selectedCall.phone, selectedCall.leadId)}
                  className="px-3 py-1.5 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 text-white text-xs font-semibold flex items-center gap-1.5 shadow-[0_0_10px_rgba(6,182,212,0.3)] cursor-pointer"
                >
                  <PhoneCall className="w-3 h-3" />
                  <span>Call Now</span>
                </button>
              </div>

              {/* AI Transcript & Audio Simulation */}
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-cyan-400 flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>AI Audio Transcription</span>
                  </span>
                  <button
                    onClick={() => togglePlayAudio(selectedCall.id)}
                    className="flex items-center space-x-1 px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs transition-colors cursor-pointer"
                  >
                    {playingAudioId === selectedCall.id ? (
                      <>
                        <Pause className="w-3 h-3 text-cyan-400" />
                        <span>Pause Audio</span>
                      </>
                    ) : (
                      <>
                        <Play className="w-3 h-3 text-cyan-400" />
                        <span>Play Recording</span>
                      </>
                    )}
                  </button>
                </div>

                {playingAudioId === selectedCall.id && (
                  <div className="p-3 rounded-2xl bg-cyan-950/40 border border-cyan-500/30 flex items-center space-x-3">
                    <div className="flex items-center gap-1 flex-1">
                      {[40, 70, 90, 60, 30, 80, 100, 45, 60, 85, 30, 70, 90, 50, 40].map((h, i) => (
                        <div
                          key={i}
                          className="w-1 bg-cyan-400 rounded-full animate-pulse"
                          style={{ height: `${h * 0.25}px`, animationDelay: `${i * 50}ms` }}
                        />
                      ))}
                    </div>
                    <span className="text-[11px] font-mono text-cyan-300">01:14 / {selectedCall.duration}</span>
                  </div>
                )}

                <div className="p-4 rounded-2xl bg-slate-950/60 border border-slate-800 text-xs text-slate-300 leading-relaxed max-h-48 overflow-y-auto font-sans">
                  {selectedCall.transcript || (
                    <p className="italic text-slate-500">
                      "Client enquired about cashless hospital network in Jubilee Hills and requested the full quotation PDF on WhatsApp with discount options..."
                    </p>
                  )}
                </div>
              </div>

              {/* AI Sentiment & Key Takeaways */}
              <div className="p-3.5 rounded-2xl bg-slate-950/60 border border-slate-800 space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-400">Lead Sentiment:</span>
                  <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-semibold text-[10px]">
                    High Buying Intent (92%)
                  </span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-400">Next Action:</span>
                  <span className="text-cyan-400 font-medium text-[11px]">
                    Send WhatsApp quote with 20% NCB guarantee
                  </span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="grid grid-cols-2 gap-2 pt-2">
                <button
                  onClick={() => setActiveTab("whatsapp")}
                  className="py-2 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/30 text-emerald-300 text-xs font-semibold transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>Send Quote WhatsApp</span>
                </button>
                <button
                  onClick={() => setActiveTab("coach")}
                  className="py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs font-semibold transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                  <span>AI Pitch Script</span>
                </button>
              </div>
            </div>
          ) : (
            <div className="h-full flex items-center justify-center text-slate-500 text-xs">
              Select a call log to view transcript & intelligence
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
