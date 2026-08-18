import React, { useState } from "react";
import { useApp } from "../../context/AppContext";
import { Lead, LeadStage, IndustryType } from "../../types";
import {
  Target,
  Plus,
  PhoneCall,
  MessageCircle,
  Sparkles,
  Flame,
  Search,
  Filter,
  ArrowRight,
  TrendingUp,
  Clock,
  AlertTriangle,
  Layers,
  ListFilter,
  DollarSign,
  ChevronRight,
} from "lucide-react";

export const LeadsView: React.FC = () => {
  const {
    leads,
    addLead,
    updateLeadStage,
    startCall,
    setActiveTab,
    requestLeadScore,
  } = useApp();

  const [viewMode, setViewMode] = useState<"pipeline" | "table">("pipeline");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedIndustry, setSelectedIndustry] = useState<string>("All");
  const [scoringLeadId, setScoringLeadId] = useState<string | null>(null);
  const [isNewLeadModalOpen, setIsNewLeadModalOpen] = useState(false);

  // New Lead Form State
  const [newLead, setNewLead] = useState<{
    name: string;
    phone: string;
    email: string;
    industry: IndustryType;
    leadType: string;
    budget: number;
    notes: string;
  }>({
    name: "",
    phone: "",
    email: "",
    industry: "Insurance",
    leadType: "Health Insurance",
    budget: 25000,
    notes: "",
  });

  const stages: LeadStage[] = ["New Lead", "Contacted", "Interested", "Proposal Sent", "Negotiation", "Won", "Lost"];

  const filteredLeads = leads.filter((lead) => {
    if (selectedIndustry !== "All" && lead.industry !== selectedIndustry) return false;
    if (searchQuery && !lead.name.toLowerCase().includes(searchQuery.toLowerCase()) && !lead.phone.includes(searchQuery)) return false;
    return true;
  });

  const handleCreateLead = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newLead.name.trim() || !newLead.phone.trim()) return;

    addLead({
      name: newLead.name,
      phone: newLead.phone,
      email: newLead.email || `${newLead.name.toLowerCase().replace(/\s+/g, ".")}@gmail.com`,
      industry: newLead.industry,
      leadType: newLead.leadType,
      budget: Number(newLead.budget),
      stage: "New Lead",
      score: 80,
      scoreTag: "Hot",
      noFollowUpDays: 0,
      notes: newLead.notes,
    });

    setIsNewLeadModalOpen(false);
    setNewLead({
      name: "",
      phone: "",
      email: "",
      industry: "Insurance",
      leadType: "Health Insurance",
      budget: 25000,
      notes: "",
    });
  };

  const handleRecalculateAIScore = async (leadId: string) => {
    setScoringLeadId(leadId);
    await requestLeadScore(leadId);
    setScoringLeadId(null);
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12" id="leads-view-root">
      {/* Header */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <Target className="w-5 h-5 text-rose-600" />
            <h2 className="text-xl font-bold text-slate-900">CRM Leads & AI Scoring Pipeline</h2>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Predictive AI scoring, automated follow-up escalations, and cross-industry conversions
          </p>
        </div>

        <div className="flex items-center space-x-2">
          {/* Toggle View */}
          <div className="flex items-center bg-slate-100 p-1 rounded-xl border border-slate-200">
            <button
              onClick={() => setViewMode("pipeline")}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                viewMode === "pipeline" ? "bg-white text-indigo-700 shadow-xs" : "text-slate-600 hover:text-slate-900"
              }`}
            >
              Pipeline Kanban
            </button>
            <button
              onClick={() => setViewMode("table")}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                viewMode === "table" ? "bg-white text-indigo-700 shadow-xs" : "text-slate-600 hover:text-slate-900"
              }`}
            >
              Table View
            </button>
          </div>

          <button
            onClick={() => setIsNewLeadModalOpen(true)}
            className="flex items-center space-x-1.5 px-4 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-semibold shadow-xs transition-colors"
            id="btn-new-crm-lead"
          >
            <Plus className="w-4 h-4" />
            <span>+ New Lead</span>
          </button>
        </div>
      </div>

      {/* Filters Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
        {/* Search */}
        <div className="relative w-full sm:w-72">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search leads by name, phone..."
            className="w-full pl-9 pr-3 py-2 text-xs rounded-xl bg-white border border-slate-200 focus:outline-none focus:ring-2 focus:ring-rose-500"
          />
        </div>

        {/* Industry Filter Chips */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-thin self-start sm:self-auto">
          {["All", "Insurance", "Loans", "Real Estate", "Personal"].map((ind) => (
            <button
              key={ind}
              onClick={() => setSelectedIndustry(ind)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                selectedIndustry === ind
                  ? "bg-slate-900 text-white shadow-2xs"
                  : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-50"
              }`}
            >
              {ind}
            </button>
          ))}
        </div>
      </div>

      {/* 1. Kanban Pipeline View */}
      {viewMode === "pipeline" && (
        <div className="grid grid-cols-1 md:grid-cols-3 xl:grid-cols-4 gap-4 overflow-x-auto pb-4">
          {stages.slice(0, 5).map((stage) => {
            const stageLeads = filteredLeads.filter((l) => l.stage === stage);
            const totalStageValue = stageLeads.reduce((acc, l) => acc + l.budget, 0);

            return (
              <div
                key={stage}
                className="bg-slate-100/70 rounded-2xl p-3 border border-slate-200 flex flex-col min-w-[280px]"
              >
                <div className="flex items-center justify-between px-2 py-1.5 mb-2">
                  <div className="flex items-center space-x-2">
                    <span className="font-bold text-xs text-slate-800">{stage}</span>
                    <span className="px-1.5 py-0.5 text-[10px] font-bold bg-white text-slate-600 rounded-full border border-slate-200">
                      {stageLeads.length}
                    </span>
                  </div>
                  <span className="text-[11px] font-semibold text-indigo-700">
                    ₹{(totalStageValue / 100000).toFixed(1)}L
                  </span>
                </div>

                <div className="space-y-3 flex-1 overflow-y-auto">
                  {stageLeads.length === 0 ? (
                    <div className="p-6 text-center text-slate-400 text-xs border border-dashed border-slate-300 rounded-xl bg-white/50">
                      No leads
                    </div>
                  ) : (
                    stageLeads.map((lead) => (
                      <div
                        key={lead.id}
                        className="p-4 bg-white rounded-xl border border-slate-200/80 shadow-2xs hover:shadow-sm transition-all space-y-2.5"
                      >
                        <div className="flex items-start justify-between">
                          <div>
                            <h4 className="font-bold text-sm text-slate-900">{lead.name}</h4>
                            <p className="text-xs text-slate-500">{lead.leadType}</p>
                          </div>

                          {/* AI Score Badge */}
                          <div className="flex flex-col items-end">
                            <span
                              className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                                lead.score >= 85
                                  ? "bg-rose-100 text-rose-700 border border-rose-200"
                                  : lead.score >= 65
                                  ? "bg-amber-100 text-amber-800 border border-amber-200"
                                  : "bg-slate-100 text-slate-700"
                              }`}
                            >
                              {lead.score}% {lead.scoreTag}
                            </span>
                          </div>
                        </div>

                        {/* Industry & Budget */}
                        <div className="flex items-center justify-between text-xs pt-1 border-t border-slate-100">
                          <span className="font-medium text-slate-600">{lead.industry}</span>
                          <span className="font-bold text-slate-900">
                            ₹{lead.budget.toLocaleString("en-IN")}
                          </span>
                        </div>

                        {/* Escalation Alert */}
                        {lead.noFollowUpDays >= 2 && (
                          <div className="flex items-center space-x-1.5 p-1.5 bg-rose-50 rounded-lg text-[10px] text-rose-700 font-medium">
                            <AlertTriangle className="w-3 h-3 text-rose-600 flex-shrink-0" />
                            <span>No follow-up for {lead.noFollowUpDays} days!</span>
                          </div>
                        )}

                        {/* AI Recommendation Pitch */}
                        {lead.aiRecommendation && (
                          <div className="p-2 bg-indigo-50/70 rounded-lg text-[11px] text-indigo-900 flex items-start space-x-1.5">
                            <Sparkles className="w-3.5 h-3.5 text-indigo-600 mt-0.5 flex-shrink-0" />
                            <p className="line-clamp-2">{lead.aiRecommendation}</p>
                          </div>
                        )}

                        {/* Action Buttons */}
                        <div className="flex items-center justify-between pt-1">
                          <div className="flex items-center space-x-1.5">
                            <button
                              onClick={() => startCall(lead.name, lead.phone, lead.id)}
                              className="p-2 rounded-lg bg-indigo-50 hover:bg-indigo-100 text-indigo-700 transition-colors"
                              title="One-Tap Call"
                            >
                              <PhoneCall className="w-3.5 h-3.5" />
                            </button>
                            <button
                              onClick={() => setActiveTab("whatsapp")}
                              className="p-2 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-700 transition-colors"
                              title="Send WhatsApp Message"
                            >
                              <MessageCircle className="w-3.5 h-3.5" />
                            </button>
                            <button
                              onClick={() => handleRecalculateAIScore(lead.id)}
                              disabled={scoringLeadId === lead.id}
                              className="p-2 rounded-lg bg-purple-50 hover:bg-purple-100 text-purple-700 transition-colors"
                              title="Refresh AI Lead Score"
                            >
                              <Sparkles className={`w-3.5 h-3.5 ${scoringLeadId === lead.id ? "animate-spin" : ""}`} />
                            </button>
                          </div>

                          {/* Stage Transition Selector */}
                          <select
                            value={lead.stage}
                            onChange={(e) => updateLeadStage(lead.id, e.target.value as LeadStage)}
                            className="text-[11px] font-semibold py-1 px-2 rounded-lg bg-slate-100 hover:bg-slate-200 border-none text-slate-700 focus:outline-none"
                          >
                            {stages.map((s) => (
                              <option key={s} value={s}>
                                {s}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* 2. Table View */}
      {viewMode === "table" && (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 font-semibold uppercase">
              <tr>
                <th className="p-3.5">Lead Name</th>
                <th className="p-3.5">Industry & Type</th>
                <th className="p-3.5">AI Score</th>
                <th className="p-3.5">Budget</th>
                <th className="p-3.5">Stage</th>
                <th className="p-3.5">Follow-up</th>
                <th className="p-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredLeads.map((lead) => (
                <tr key={lead.id} className="hover:bg-slate-50/70 transition-colors">
                  <td className="p-3.5">
                    <div className="font-bold text-slate-900">{lead.name}</div>
                    <div className="text-slate-400 text-[11px]">{lead.phone}</div>
                  </td>
                  <td className="p-3.5">
                    <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-700 font-medium mr-1.5">
                      {lead.industry}
                    </span>
                    <span className="text-slate-600">{lead.leadType}</span>
                  </td>
                  <td className="p-3.5">
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        lead.score >= 85
                          ? "bg-rose-100 text-rose-700"
                          : lead.score >= 65
                          ? "bg-amber-100 text-amber-800"
                          : "bg-slate-100 text-slate-700"
                      }`}
                    >
                      {lead.score}% {lead.scoreTag}
                    </span>
                  </td>
                  <td className="p-3.5 font-bold text-slate-900">
                    ₹{lead.budget.toLocaleString("en-IN")}
                  </td>
                  <td className="p-3.5">
                    <select
                      value={lead.stage}
                      onChange={(e) => updateLeadStage(lead.id, e.target.value as LeadStage)}
                      className="text-xs py-1 px-2 rounded-lg bg-slate-100 border border-slate-200 text-slate-700 font-medium"
                    >
                      {stages.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </td>
                  <td className="p-3.5">
                    {lead.noFollowUpDays > 0 ? (
                      <span className="text-rose-600 font-medium">
                        {lead.noFollowUpDays} days ago
                      </span>
                    ) : (
                      <span className="text-emerald-600 font-medium">Today</span>
                    )}
                  </td>
                  <td className="p-3.5 text-right space-x-1.5">
                    <button
                      onClick={() => startCall(lead.name, lead.phone, lead.id)}
                      className="p-1.5 rounded-lg bg-indigo-50 text-indigo-700 hover:bg-indigo-100"
                      title="Call"
                    >
                      <PhoneCall className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => setActiveTab("whatsapp")}
                      className="p-1.5 rounded-lg bg-emerald-50 text-emerald-700 hover:bg-emerald-100"
                      title="WhatsApp"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* New Lead Modal */}
      {isNewLeadModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4">
          <div className="bg-white rounded-2xl shadow-xl border border-slate-200 w-full max-w-lg overflow-hidden">
            <div className="flex items-center justify-between px-6 py-4 bg-slate-900 text-white">
              <h3 className="font-bold text-base">Create New CRM Lead</h3>
              <button
                onClick={() => setIsNewLeadModalOpen(false)}
                className="p-1 rounded-lg hover:bg-white/10 text-slate-300"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleCreateLead} className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Client Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={newLead.name}
                    onChange={(e) => setNewLead({ ...newLead, name: e.target.value })}
                    placeholder="e.g. Suresh Varma"
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:ring-2 focus:ring-rose-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Phone Number *
                  </label>
                  <input
                    type="text"
                    required
                    value={newLead.phone}
                    onChange={(e) => setNewLead({ ...newLead, phone: e.target.value })}
                    placeholder="+91 98765 43210"
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:ring-2 focus:ring-rose-500 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Industry Sector *
                  </label>
                  <select
                    value={newLead.industry}
                    onChange={(e) =>
                      setNewLead({ ...newLead, industry: e.target.value as IndustryType })
                    }
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:ring-2 focus:ring-rose-500 focus:outline-none bg-white"
                  >
                    {["Insurance", "Loans", "Real Estate", "Personal"].map((ind) => (
                      <option key={ind} value={ind}>
                        {ind}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Product / Deal Type
                  </label>
                  <input
                    type="text"
                    value={newLead.leadType}
                    onChange={(e) => setNewLead({ ...newLead, leadType: e.target.value })}
                    placeholder="e.g. 3BHK Villa or Health Policy"
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:ring-2 focus:ring-rose-500 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Estimated Value / Budget (₹)
                </label>
                <input
                  type="number"
                  value={newLead.budget}
                  onChange={(e) => setNewLead({ ...newLead, budget: Number(e.target.value) })}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:ring-2 focus:ring-rose-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Initial Notes & Context
                </label>
                <textarea
                  rows={2}
                  value={newLead.notes}
                  onChange={(e) => setNewLead({ ...newLead, notes: e.target.value })}
                  placeholder="Client requirements, source, preference..."
                  className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:ring-2 focus:ring-rose-500 focus:outline-none"
                />
              </div>

              <div className="flex items-center justify-end space-x-2 pt-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsNewLeadModalOpen(false)}
                  className="px-4 py-2 text-xs font-medium text-slate-600 hover:bg-slate-100 rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 text-xs font-semibold bg-rose-600 hover:bg-rose-700 text-white rounded-xl shadow-xs"
                >
                  Create & Run AI Score
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
