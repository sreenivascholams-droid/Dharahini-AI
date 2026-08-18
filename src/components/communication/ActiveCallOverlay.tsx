import React, { useState, useEffect } from "react";
import { useApp } from "../../context/AppContext";
import {
  PhoneCall,
  PhoneOff,
  Mic,
  MicOff,
  Volume2,
  VolumeX,
  MessageCircle,
  Sparkles,
  User,
  FileText,
  Clock,
  Shield,
  Send,
  X,
} from "lucide-react";

export const ActiveCallOverlay: React.FC = () => {
  const { activeCall, endCall, setActiveTab, sendWhatsAppMessage, whatsappChats } = useApp();

  const [isMuted, setIsMuted] = useState(false);
  const [isSpeakerOn, setIsSpeakerOn] = useState(true);
  const [callTimer, setCallTimer] = useState(0);
  const [quickNote, setQuickNote] = useState("");
  const [showQuoteSheet, setShowQuoteSheet] = useState(false);

  useEffect(() => {
    if (!activeCall?.isOpen) {
      setCallTimer(0);
      return;
    }

    const interval = setInterval(() => {
      setCallTimer((prev) => prev + 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [activeCall?.isOpen]);

  if (!activeCall || !activeCall.isOpen) return null;

  const formatTimer = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  const handleEndCall = () => {
    endCall("Connected & Discussed Proposal", quickNote || "Discussed renewal and sent quote on WhatsApp.");
  };

  const handleSendQuoteDuringCall = () => {
    // Find or pick chat
    const targetChat = whatsappChats.find((c) => c.contactName === activeCall.contactName) || whatsappChats[0];
    if (targetChat) {
      sendWhatsAppMessage(
        targetChat.id,
        `Dear ${activeCall.contactName}, as discussed right now on our call, here is your Health Shield Pro Proposal: Annual Premium ₹18,500 with ₹10 Lakhs Coverage.`,
        "quote",
        {
          quoteTitle: "Health Shield Pro 10L",
          premium: "₹18,500 / yr",
          coverage: "₹10,00,000 Sum Insured",
        }
      );
      setShowQuoteSheet(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-lg" id="active-call-overlay">
      <div className="bg-gradient-to-b from-slate-900 via-slate-950 to-[#030712] border border-cyan-500/30 rounded-3xl p-6 sm:p-8 max-w-lg w-full text-slate-200 shadow-[0_0_50px_rgba(6,182,212,0.25)] space-y-6 relative overflow-hidden">
        {/* Glow Blurs */}
        <div className="absolute -top-20 -right-20 w-48 h-48 bg-cyan-500/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-20 -left-20 w-48 h-48 bg-indigo-500/15 rounded-full blur-3xl pointer-events-none" />

        {/* Top Bar */}
        <div className="flex items-center justify-between text-xs text-slate-400">
          <div className="flex items-center space-x-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
            <span className="text-emerald-400 font-semibold uppercase tracking-wider">
              Live HD Voice Call
            </span>
          </div>
          <span className="font-mono text-cyan-300 font-bold text-sm bg-slate-900 px-3 py-1 rounded-full border border-slate-800">
            {formatTimer(callTimer)}
          </span>
        </div>

        {/* Contact Info Center */}
        <div className="text-center space-y-2">
          <div className="w-20 h-20 rounded-3xl bg-gradient-to-tr from-cyan-500 to-indigo-600 mx-auto flex items-center justify-center text-white text-2xl font-bold shadow-[0_0_25px_rgba(6,182,212,0.4)]">
            {activeCall.contactName.slice(0, 2).toUpperCase()}
          </div>
          <h2 className="text-xl font-bold text-white mt-2">{activeCall.contactName}</h2>
          <p className="text-xs text-slate-400 font-mono">{activeCall.phone}</p>
        </div>

        {/* Live Audio Waveform Simulation */}
        <div className="p-3.5 rounded-2xl bg-slate-900/60 border border-slate-800 flex items-center justify-center gap-1.5 h-14">
          {[30, 60, 95, 45, 80, 100, 70, 40, 85, 60, 90, 50, 75, 100, 65, 40, 80].map((h, i) => (
            <div
              key={i}
              className="w-1 bg-cyan-400 rounded-full animate-pulse shadow-[0_0_8px_rgba(6,182,212,0.6)]"
              style={{
                height: `${h * 0.35}px`,
                animationDelay: `${i * 60}ms`,
                animationDuration: "0.8s",
              }}
            />
          ))}
        </div>

        {/* AI Live Co-Pilot Prompt */}
        <div className="p-3.5 rounded-2xl bg-cyan-950/40 border border-cyan-500/30 text-xs text-cyan-200 flex items-start space-x-2.5">
          <Sparkles className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
          <div className="space-y-0.5">
            <span className="font-bold text-amber-300">Dharshini Live Call Coach:</span>
            <p className="leading-relaxed text-slate-200">
              "Client asked about cashless claims in Apollo Hospitals. Pitch: 100% cashless approval with zero room rent cap."
            </p>
          </div>
        </div>

        {/* Quick In-Call Action Tray */}
        <div className="grid grid-cols-3 gap-3">
          <button
            onClick={() => setIsMuted(!isMuted)}
            className={`p-3 rounded-2xl flex flex-col items-center justify-center gap-1 text-xs font-semibold border transition-all cursor-pointer ${
              isMuted
                ? "bg-rose-500/20 text-rose-300 border-rose-500/30"
                : "bg-slate-900 text-slate-300 border-slate-800 hover:text-white"
            }`}
          >
            {isMuted ? <MicOff className="w-5 h-5 text-rose-400" /> : <Mic className="w-5 h-5" />}
            <span>{isMuted ? "Unmute" : "Mute"}</span>
          </button>

          <button
            onClick={() => setIsSpeakerOn(!isSpeakerOn)}
            className={`p-3 rounded-2xl flex flex-col items-center justify-center gap-1 text-xs font-semibold border transition-all cursor-pointer ${
              isSpeakerOn
                ? "bg-cyan-500/20 text-cyan-300 border-cyan-500/30"
                : "bg-slate-900 text-slate-300 border-slate-800"
            }`}
          >
            {isSpeakerOn ? <Volume2 className="w-5 h-5 text-cyan-400" /> : <VolumeX className="w-5 h-5" />}
            <span>Speaker</span>
          </button>

          <button
            onClick={handleSendQuoteDuringCall}
            className="p-3 rounded-2xl bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/30 text-emerald-300 flex flex-col items-center justify-center gap-1 text-xs font-semibold transition-all cursor-pointer"
          >
            <MessageCircle className="w-5 h-5 text-emerald-400" />
            <span>Drop Quote</span>
          </button>
        </div>

        {/* Quick Note Input */}
        <div>
          <input
            type="text"
            value={quickNote}
            onChange={(e) => setQuickNote(e.target.value)}
            placeholder="Type quick call notes (e.g. 'Agreed for ₹18.5k renewal, call back tomorrow')..."
            className="w-full px-3.5 py-2 text-xs bg-slate-950 rounded-xl border border-slate-800 text-white focus:outline-none focus:border-cyan-500 placeholder-slate-500"
          />
        </div>

        {/* End Call Button */}
        <div className="pt-2">
          <button
            onClick={handleEndCall}
            className="w-full py-3.5 rounded-2xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-sm shadow-[0_0_20px_rgba(225,29,72,0.4)] flex items-center justify-center gap-2 cursor-pointer transition-all"
            id="btn-end-call"
          >
            <PhoneOff className="w-5 h-5" />
            <span>End Call & Save to CRM</span>
          </button>
        </div>
      </div>
    </div>
  );
};
