import React, { useState } from "react";
import { useApp } from "../../context/AppContext";
import {
  Sparkles,
  Award,
  Target,
  MessageCircle,
  HelpCircle,
  ChevronRight,
  Copy,
  Check,
  Shield,
  Landmark,
  Building2,
  TrendingUp,
  Volume2,
  VolumeX,
} from "lucide-react";

export const SalesCoachModuleView: React.FC = () => {
  const { speakText, stopSpeaking, isSpeaking, setActiveTab } = useApp();

  const [activeCategory, setActiveCategory] = useState<"insurance" | "loans" | "realestate">("insurance");
  const [selectedScriptId, setSelectedScriptId] = useState<string>("script-1");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Objection Simulator
  const [userObjection, setUserObjection] = useState("");
  const [aiRebuttal, setAiRebuttal] = useState<string | null>(null);
  const [isSimulating, setIsSimulating] = useState(false);

  const scriptsData = {
    insurance: [
      {
        id: "script-1",
        title: "Health Insurance Price & Value Objection",
        objection: "Your premium is ₹2,000 higher than online aggregators.",
        pitch:
          "I completely understand budget is important, Sir. The reason our Health Shield Pro is priced slightly higher is because of two game-changing inclusions: 1st, 100% cashless treatment across 14,000 network hospitals with zero room rent sub-limits, and 2nd, a 20% guaranteed No Claim Bonus even if your family files minor OPD claims. In an emergency, our dedicated concierge team handles your claim directly within 30 minutes without you running around.",
        proTip: "Highlight hospital network and concierge claims assistance rather than debating on base premium.",
      },
      {
        id: "script-2",
        title: "Policy Renewal Lapsing Urgency",
        objection: "I will renew it next month when I get my bonus.",
        pitch:
          "Sir, if the policy crosses the 30-day grace period, all accumulated 4 years of pre-existing disease waiting period credits will be permanently reset to zero. Furthermore, the 20% cumulative NCB bonus of ₹1,00,000 extra coverage will lapse. If needed, we can set up monthly auto-debit so you don't feel the lump sum pressure today.",
        proTip: "Remind the client about loss of accumulated waiting periods and no-claim bonuses.",
      },
    ],
    loans: [
      {
        id: "script-3",
        title: "Home Loan ROI Negotiation",
        objection: "Another private bank offered me 8.35% while you quoted 8.40%.",
        pitch:
          "That is a fair comparison, Sir. While that bank offers 8.35%, they charge a 0.50% upfront processing fee (which is ₹22,500 on a ₹45L loan) and impose a 12-month lock-in on part-prepayments. With our HDFC partner scheme, processing fees are 100% waived, and you get zero-penalty flexible pre-payment from Day 1. Over 5 years, you will actually save over ₹48,000 with us.",
        proTip: "Compare Total Cost of Borrowing (including hidden processing fees and part-prepayment charges).",
      },
      {
        id: "script-4",
        title: "Business Loan Working Capital Pitch",
        objection: "I don't want to pledge collateral property for ₹50L expansion.",
        pitch:
          "Sir, under our CGTMSE unsecured credit line, you do not need to pledge any commercial property. We approve based purely on your 12-month GST turnover track record. Funds are sanctioned within 48 hours directly to your current account with OD interest payable only on used amount.",
        proTip: "Explain that interest is only calculated on the overdraft limit drawn.",
      },
    ],
    realestate: [
      {
        id: "script-5",
        title: "Property Price per Sq.Ft Pushback",
        objection: "₹8,500/sq.ft is higher than the nearby project across the highway.",
        pitch:
          "You have done great research, Sir. However, that project across the highway falls under gram panchayat limits with uncertain Metro connectivity. Green Valley Heights is 100% HMDA approved, RERA registered, and located right on the 100-feet master plan corridor. Historical appreciation in this specific corridor is 14.8% YoY, ensuring your ₹1.2 Cr investment yields top rental yield and capital appreciation.",
        proTip: "Emphasize HMDA/RERA approval, infrastructure master plan and long-term rental appreciation.",
      },
    ],
  };

  const currentScripts = scriptsData[activeCategory];
  const activeScript = currentScripts.find((s) => s.id === selectedScriptId) || currentScripts[0];

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleSimulateObjection = (e: React.FormEvent) => {
    e.preventDefault();
    if (!userObjection.trim()) return;

    setIsSimulating(true);
    setTimeout(() => {
      setAiRebuttal(
        `Dharshini AI Strategy for: "${userObjection}"\n\n1. Validate & Acknowledge: "I completely appreciate you bringing this up..."\n2. Reframe with High-Value Differentiator: Focus on our 100% cashless settlement and personalized manager support.\n3. Close with Low-Risk Next Step: "Let me send you the side-by-side comparison on WhatsApp so you can review the numbers with your family."`
      );
      setIsSimulating(false);
    }, 600);
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12" id="sales-coach-root">
      {/* Header */}
      <div className="bg-slate-900/60 backdrop-blur-md p-5 rounded-3xl border border-slate-800/50 shadow-lg flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <Sparkles className="w-5 h-5 text-cyan-400" />
            <h2 className="text-xl font-bold text-white">AI Sales Coach & Pitch Intelligence</h2>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Real-time objection handlers, winning pitch scripts & closing strategies for Insurance, Loans & Real Estate
          </p>
        </div>

        <div className="flex items-center bg-slate-950 p-1 rounded-2xl border border-slate-800">
          <button
            onClick={() => setActiveCategory("insurance")}
            className={`px-4 py-2 text-xs font-semibold rounded-xl transition-all ${
              activeCategory === "insurance"
                ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 shadow-xs"
                : "text-slate-400 hover:text-white"
            }`}
          >
            🛡️ Insurance
          </button>
          <button
            onClick={() => setActiveCategory("loans")}
            className={`px-4 py-2 text-xs font-semibold rounded-xl transition-all ${
              activeCategory === "loans"
                ? "bg-indigo-500/20 text-indigo-300 border border-indigo-500/40 shadow-xs"
                : "text-slate-400 hover:text-white"
            }`}
          >
            🏦 Loans & EMI
          </button>
          <button
            onClick={() => setActiveCategory("realestate")}
            className={`px-4 py-2 text-xs font-semibold rounded-xl transition-all ${
              activeCategory === "realestate"
                ? "bg-orange-500/20 text-orange-300 border border-orange-500/40 shadow-xs"
                : "text-slate-400 hover:text-white"
            }`}
          >
            🏢 Real Estate
          </button>
        </div>
      </div>

      {/* Main 2-Column Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 min-h-[550px]">
        {/* Scripts Selector (4 cols) */}
        <div className="lg:col-span-4 bg-slate-900/60 backdrop-blur-md rounded-3xl border border-slate-800/50 p-5 flex flex-col justify-between shadow-lg space-y-4">
          <div>
            <h3 className="font-bold text-white text-sm mb-3">Field-Tested Pitch Scripts</h3>
            <div className="space-y-2.5">
              {currentScripts.map((script) => (
                <div
                  key={script.id}
                  onClick={() => setSelectedScriptId(script.id)}
                  className={`p-4 rounded-2xl border transition-all cursor-pointer ${
                    activeScript.id === script.id
                      ? "bg-cyan-500/15 border-cyan-500/40 shadow-[0_0_10px_rgba(34,211,238,0.15)]"
                      : "bg-slate-950/50 border-slate-800 hover:bg-slate-800/40"
                  }`}
                >
                  <h4 className="text-xs font-bold text-white">{script.title}</h4>
                  <p className="text-[11px] text-slate-400 mt-1 line-clamp-2">
                    <span className="text-rose-400 font-medium">Objection: </span>
                    {script.objection}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* AI Sales Performance Score */}
          <div className="p-4 rounded-2xl bg-slate-950/70 border border-slate-800 space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-400">Your Sales Conversion Index</span>
              <span className="font-bold text-cyan-400">91.4%</span>
            </div>
            <div className="w-full bg-slate-900 rounded-full h-2">
              <div className="bg-gradient-to-r from-cyan-400 to-indigo-500 h-2 rounded-full" style={{ width: "91%" }} />
            </div>
            <p className="text-[10px] text-slate-400">
              Top performing: Health insurance value reframe scripts
            </p>
          </div>
        </div>

        {/* Script Detail & Voice Rehearsal (8 cols) */}
        <div className="lg:col-span-8 space-y-6">
          {/* Active Pitch Card */}
          <div className="bg-slate-900/60 backdrop-blur-md rounded-3xl border border-slate-800/50 p-6 shadow-lg space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800 pb-4">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-cyan-400">
                  Recommended Response Script
                </span>
                <h3 className="text-base font-bold text-white mt-0.5">{activeScript.title}</h3>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => {
                    if (isSpeaking) {
                      stopSpeaking();
                    } else {
                      speakText(activeScript.pitch);
                    }
                  }}
                  className="px-3.5 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  {isSpeaking ? (
                    <>
                      <VolumeX className="w-3.5 h-3.5 text-rose-400" />
                      <span>Stop</span>
                    </>
                  ) : (
                    <>
                      <Volume2 className="w-3.5 h-3.5 text-cyan-400" />
                      <span>Hear Rehearsal</span>
                    </>
                  )}
                </button>

                <button
                  onClick={() => handleCopy(activeScript.pitch, activeScript.id)}
                  className="px-3.5 py-1.5 rounded-xl bg-cyan-500/15 hover:bg-cyan-500/25 border border-cyan-500/30 text-cyan-300 text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  {copiedId === activeScript.id ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      <span>Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy Pitch</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Client Objection */}
            <div className="p-3.5 rounded-2xl bg-rose-950/20 border border-rose-500/20 text-xs">
              <span className="font-bold text-rose-400 block mb-0.5">Common Client Objection:</span>
              <p className="text-rose-200 italic">"{activeScript.objection}"</p>
            </div>

            {/* AI Pitch Verbatim */}
            <div className="p-5 rounded-2xl bg-slate-950/70 border border-slate-800 text-slate-200 text-sm leading-relaxed whitespace-pre-wrap font-sans">
              {activeScript.pitch}
            </div>

            {/* Pro Coaching Tip */}
            <div className="p-3.5 rounded-2xl bg-cyan-950/20 border border-cyan-500/20 text-xs flex items-start gap-2 text-cyan-200">
              <Sparkles className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
              <div>
                <span className="font-bold text-amber-400">Coach's Secret: </span>
                <span>{activeScript.proTip}</span>
              </div>
            </div>
          </div>

          {/* Real-Time Custom Objection Simulator */}
          <div className="bg-slate-900/60 backdrop-blur-md rounded-3xl border border-slate-800/50 p-6 shadow-lg space-y-4">
            <div className="flex items-center space-x-2">
              <Sparkles className="w-4 h-4 text-cyan-400" />
              <h3 className="font-bold text-white text-sm">Instant Custom Objection Simulator</h3>
            </div>

            <form onSubmit={handleSimulateObjection} className="flex gap-2">
              <input
                type="text"
                value={userObjection}
                onChange={(e) => setUserObjection(e.target.value)}
                placeholder="Type any unexpected objection your client just raised (e.g. 'I want to invest in crypto instead of term insurance')..."
                className="flex-1 px-4 py-2.5 text-xs bg-slate-950 rounded-xl border border-slate-800 text-white focus:outline-none focus:border-cyan-500 placeholder-slate-500"
              />
              <button
                type="submit"
                disabled={isSimulating}
                className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-white text-xs font-semibold shadow-[0_0_15px_rgba(6,182,212,0.3)] transition-all cursor-pointer flex-shrink-0"
              >
                {isSimulating ? "Analyzing..." : "Generate AI Rebuttal"}
              </button>
            </form>

            {aiRebuttal && (
              <div className="p-4 rounded-2xl bg-slate-950/90 border border-cyan-500/30 text-xs text-slate-200 whitespace-pre-wrap leading-relaxed">
                {aiRebuttal}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
