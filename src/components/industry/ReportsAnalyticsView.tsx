import React, { useState } from "react";
import { useApp } from "../../context/AppContext";
import {
  TrendingUp,
  BarChart3,
  PieChart,
  Calendar,
  Download,
  Shield,
  Landmark,
  Building2,
  DollarSign,
  ArrowUpRight,
  Filter,
  CheckCircle2,
  Sparkles,
} from "lucide-react";

export const ReportsAnalyticsView: React.FC = () => {
  const { leads, insurancePolicies, loanApplications, propertyListings } = useApp();
  const [timeRange, setTimeRange] = useState<"week" | "month" | "quarter" | "year">("month");

  // Calculations
  const totalRevenue = 4280000; // ₹42.8L
  const totalLeads = leads.length;
  const convertedLeads = leads.filter((l) => l.status === "won" || l.score > 85).length;
  const conversionRate = Math.round((convertedLeads / (totalLeads || 1)) * 100);

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12" id="reports-analytics-root">
      {/* Header */}
      <div className="bg-slate-900/60 backdrop-blur-md p-5 rounded-3xl border border-slate-800/50 shadow-lg flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <BarChart3 className="w-5 h-5 text-cyan-400" />
            <h2 className="text-xl font-bold text-white">AI Business Intelligence & Reports</h2>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Holistic cross-industry revenue analytics, conversion funnels, agent performance & forecasts
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center bg-slate-950 p-1 rounded-2xl border border-slate-800">
            {(["week", "month", "quarter", "year"] as const).map((r) => (
              <button
                key={r}
                onClick={() => setTimeRange(r)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-xl capitalize transition-all ${
                  timeRange === r
                    ? "bg-cyan-500/20 text-cyan-300 border border-cyan-500/40"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                {r}
              </button>
            ))}
          </div>

          <button
            onClick={() => alert("Exporting monthly P&L and sales report to Excel & PDF...")}
            className="flex items-center space-x-1.5 px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold border border-slate-700 transition-colors cursor-pointer"
          >
            <Download className="w-3.5 h-3.5 text-cyan-400" />
            <span>Export Report</span>
          </button>
        </div>
      </div>

      {/* Top Level Metric KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-slate-900/60 backdrop-blur-md p-5 rounded-3xl border border-slate-800/50 shadow-lg relative overflow-hidden">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400">Total Closed Revenue</span>
            <span className="p-2 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
              <DollarSign className="w-4 h-4" />
            </span>
          </div>
          <div className="mt-3 flex items-baseline justify-between">
            <span className="text-2xl font-bold text-white">₹42,80,000</span>
            <span className="text-xs font-semibold text-emerald-400 flex items-center">
              <ArrowUpRight className="w-3.5 h-3.5" /> +24% YoY
            </span>
          </div>
          <p className="text-[11px] text-slate-400 mt-2">Insurance (35%), Loans (45%), Real Estate (20%)</p>
        </div>

        <div className="bg-slate-900/60 backdrop-blur-md p-5 rounded-3xl border border-slate-800/50 shadow-lg">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400">Cross-Sell Lead Conversion</span>
            <span className="p-2 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
              <TrendingUp className="w-4 h-4" />
            </span>
          </div>
          <div className="mt-3 flex items-baseline justify-between">
            <span className="text-2xl font-bold text-white">{conversionRate}%</span>
            <span className="text-xs font-semibold text-cyan-400">Top Quartile</span>
          </div>
          <p className="text-[11px] text-slate-400 mt-2">32 clients converted to multiple products</p>
        </div>

        <div className="bg-slate-900/60 backdrop-blur-md p-5 rounded-3xl border border-slate-800/50 shadow-lg">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400">Policy Renewal Retention</span>
            <span className="p-2 rounded-xl bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
              <Shield className="w-4 h-4" />
            </span>
          </div>
          <div className="mt-3 flex items-baseline justify-between">
            <span className="text-2xl font-bold text-white">96.4%</span>
            <span className="text-xs font-semibold text-indigo-300">0 Lapses</span>
          </div>
          <p className="text-[11px] text-slate-400 mt-2">Dharshini auto WhatsApp reminders saved 18 policies</p>
        </div>

        <div className="bg-slate-900/60 backdrop-blur-md p-5 rounded-3xl border border-slate-800/50 shadow-lg">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400">Loan Disbursals</span>
            <span className="p-2 rounded-xl bg-orange-500/10 text-orange-400 border border-orange-500/20">
              <Landmark className="w-4 h-4" />
            </span>
          </div>
          <div className="mt-3 flex items-baseline justify-between">
            <span className="text-2xl font-bold text-white">₹1.92 Cr</span>
            <span className="text-xs font-semibold text-orange-400">48h Avg TAT</span>
          </div>
          <p className="text-[11px] text-slate-400 mt-2">HDFC, SBI & Bajaj Finserv integrated</p>
        </div>
      </div>

      {/* Main Charts & Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Industry Contribution Breakdown (7 cols) */}
        <div className="lg:col-span-7 bg-slate-900/60 backdrop-blur-md rounded-3xl border border-slate-800/50 p-6 flex flex-col justify-between shadow-lg space-y-6">
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-white text-base">Multi-Industry Revenue Breakdown</h3>
              <span className="text-xs text-slate-400 font-mono">FY 2025-26</span>
            </div>

            {/* Segment Bars */}
            <div className="space-y-4">
              {/* Insurance */}
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 rounded-full bg-emerald-400"></div>
                    <span className="font-bold text-white">Insurance Policies & Renewals</span>
                  </div>
                  <span className="text-cyan-400 font-bold">₹15,40,000 (36%)</span>
                </div>
                <div className="w-full bg-slate-950 rounded-full h-2.5 overflow-hidden">
                  <div className="bg-emerald-400 h-2.5 rounded-full" style={{ width: "36%" }}></div>
                </div>
              </div>

              {/* Loans */}
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 rounded-full bg-indigo-400"></div>
                    <span className="font-bold text-white">Loans & Mortgages (Home/Business/Personal)</span>
                  </div>
                  <span className="text-cyan-400 font-bold">₹19,20,000 (45%)</span>
                </div>
                <div className="w-full bg-slate-950 rounded-full h-2.5 overflow-hidden">
                  <div className="bg-indigo-400 h-2.5 rounded-full" style={{ width: "45%" }}></div>
                </div>
              </div>

              {/* Real Estate */}
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 rounded-full bg-orange-400"></div>
                    <span className="font-bold text-white">Real Estate Brokerage & Site Closures</span>
                  </div>
                  <span className="text-cyan-400 font-bold">₹8,20,000 (19%)</span>
                </div>
                <div className="w-full bg-slate-950 rounded-full h-2.5 overflow-hidden">
                  <div className="bg-orange-400 h-2.5 rounded-full" style={{ width: "19%" }}></div>
                </div>
              </div>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-slate-950/70 border border-slate-800 text-xs text-slate-300 flex items-start space-x-3">
            <Sparkles className="w-4 h-4 text-cyan-400 flex-shrink-0 mt-0.5" />
            <p className="leading-relaxed">
              <span className="font-bold text-white">Dharshini Predictive Growth Insight: </span>
              Home loan client base presents a ₹4.5L untapped insurance cross-sell opportunity for home protection policies within the next 30 days.
            </p>
          </div>
        </div>

        {/* Conversion Funnel & Lead Velocity (5 cols) */}
        <div className="lg:col-span-5 bg-slate-900/60 backdrop-blur-md rounded-3xl border border-slate-800/50 p-6 flex flex-col justify-between shadow-lg space-y-4">
          <div>
            <h3 className="font-bold text-white text-base mb-4">Sales Velocity Funnel</h3>

            <div className="space-y-3">
              <div className="p-3 rounded-2xl bg-slate-950/60 border border-slate-800 flex justify-between items-center text-xs">
                <span className="text-slate-300">1. Total Inbound Leads Captured</span>
                <span className="font-bold text-white">142 Leads (100%)</span>
              </div>

              <div className="p-3 rounded-2xl bg-slate-950/60 border border-cyan-500/20 flex justify-between items-center text-xs">
                <span className="text-cyan-300">2. AI Voice & WhatsApp Contacted</span>
                <span className="font-bold text-cyan-400">128 Leads (90%)</span>
              </div>

              <div className="p-3 rounded-2xl bg-slate-950/60 border border-indigo-500/20 flex justify-between items-center text-xs">
                <span className="text-indigo-300">3. Proposal Sent & Negotiated</span>
                <span className="font-bold text-indigo-400">94 Leads (66%)</span>
              </div>

              <div className="p-3 rounded-2xl bg-emerald-950/30 border border-emerald-500/30 flex justify-between items-center text-xs">
                <span className="text-emerald-300 font-bold">4. Final Closed / Won Deals</span>
                <span className="font-bold text-emerald-400">58 Deals (41%)</span>
              </div>
            </div>
          </div>

          <div className="pt-3 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
            <span>Average Close Cycle:</span>
            <span className="font-bold text-white">4.2 Days (Industry Avg: 14 Days)</span>
          </div>
        </div>
      </div>
    </div>
  );
};
