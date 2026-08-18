import React, { useState } from "react";
import { useApp } from "../../context/AppContext";
import { InsurancePolicy, InsuranceType, PolicyStatus } from "../../types";
import {
  Shield,
  Plus,
  Search,
  Filter,
  AlertCircle,
  CheckCircle2,
  Clock,
  PhoneCall,
  MessageCircle,
  FileText,
  DollarSign,
  HeartPulse,
  Car,
  Plane,
  Building,
  Briefcase,
  ExternalLink,
} from "lucide-react";

export const InsuranceModuleView: React.FC = () => {
  const {
    insurancePolicies,
    addInsurancePolicy,
    startCall,
    setActiveTab,
  } = useApp();

  const [selectedType, setSelectedType] = useState<string>("All");
  const [selectedStatus, setSelectedStatus] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [isAddPolicyModalOpen, setIsAddPolicyModalOpen] = useState(false);

  // New Policy State
  const [newPolicy, setNewPolicy] = useState<{
    policyNumber: string;
    customerName: string;
    customerPhone: string;
    policyType: InsuranceType;
    provider: string;
    sumInsured: number;
    premiumAmount: number;
    renewalDate: string;
    status: PolicyStatus;
    cashlessHospitalCount?: number;
    documentUrl?: string;
  }>({
    policyNumber: `POL-${Math.floor(100000 + Math.random() * 900000)}`,
    customerName: "",
    customerPhone: "",
    policyType: "Health",
    provider: "Star Health",
    sumInsured: 1000000,
    premiumAmount: 18500,
    renewalDate: "2026-08-28",
    status: "Due Soon",
    cashlessHospitalCount: 14000,
  });

  const policyTypes: InsuranceType[] = ["Health", "Life", "Motor", "Travel", "Property", "Commercial"];
  const statuses: PolicyStatus[] = ["Active", "Due Soon", "Grace Period", "Lapsed", "Claim In Progress"];

  const filteredPolicies = insurancePolicies.filter((p) => {
    if (selectedType !== "All" && p.policyType !== selectedType) return false;
    if (selectedStatus !== "All" && p.status !== selectedStatus) return false;
    if (searchQuery && !p.customerName.toLowerCase().includes(searchQuery.toLowerCase()) && !p.policyNumber.toLowerCase().includes(searchQuery.toLowerCase())) return false;
    return true;
  });

  const dueSoonCount = insurancePolicies.filter((p) => p.status === "Due Soon").length;
  const totalSumInsured = insurancePolicies.reduce((acc, p) => acc + p.sumInsured, 0);

  const handleAddPolicy = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPolicy.customerName.trim() || !newPolicy.customerPhone.trim()) return;

    addInsurancePolicy(newPolicy);
    setIsAddPolicyModalOpen(false);
    setNewPolicy({
      policyNumber: `POL-${Math.floor(100000 + Math.random() * 900000)}`,
      customerName: "",
      customerPhone: "",
      policyType: "Health",
      provider: "Star Health",
      sumInsured: 1000000,
      premiumAmount: 18500,
      renewalDate: "2026-08-28",
      status: "Due Soon",
      cashlessHospitalCount: 14000,
    });
  };

  const getIconForType = (type: InsuranceType) => {
    switch (type) {
      case "Health":
        return HeartPulse;
      case "Motor":
        return Car;
      case "Travel":
        return Plane;
      case "Property":
        return Building;
      case "Commercial":
        return Briefcase;
      default:
        return Shield;
    }
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12" id="insurance-module-root">
      {/* Header Banner */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <Shield className="w-5 h-5 text-emerald-600" />
            <h2 className="text-xl font-bold text-slate-900">Insurance Hub & Renewal Automation</h2>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Health, Life, Motor, Commercial coverage • {dueSoonCount} Renewals Due • ₹{(totalSumInsured / 10000000).toFixed(2)} Cr Sum Insured
          </p>
        </div>

        <button
          onClick={() => setIsAddPolicyModalOpen(true)}
          className="flex items-center space-x-1.5 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold shadow-xs transition-colors self-start sm:self-auto"
          id="btn-add-insurance-policy"
        >
          <Plus className="w-4 h-4" />
          <span>+ Add Policy</span>
        </button>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs">
          <span className="text-xs font-semibold text-slate-500">Active Policies</span>
          <p className="text-2xl font-bold text-slate-900 mt-1">{insurancePolicies.length} Active</p>
          <p className="text-[11px] text-emerald-600 mt-1">Star Health, HDFC ERGO, ICICI Lombard, Tata AIG</p>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs">
          <span className="text-xs font-semibold text-slate-500">Upcoming Renewals</span>
          <p className="text-2xl font-bold text-amber-600 mt-1">{dueSoonCount} Due Soon</p>
          <p className="text-[11px] text-slate-500 mt-1">₹43,500 total renewal collection target</p>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs">
          <span className="text-xs font-semibold text-slate-500">Cashless Network Hospitals</span>
          <p className="text-2xl font-bold text-indigo-600 mt-1">14,200+ Hospitals</p>
          <p className="text-[11px] text-slate-500 mt-1">Zero-deductible instant cashless pre-authorization</p>
        </div>
      </div>

      {/* Search & Filters */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="relative w-full sm:w-72">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search policy #, client name..."
            className="w-full pl-9 pr-3 py-2 text-xs rounded-xl bg-white border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
        </div>

        {/* Filter Types */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-thin self-start sm:self-auto">
          {["All", ...policyTypes].map((t) => (
            <button
              key={t}
              onClick={() => setSelectedType(t)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                selectedType === t
                  ? "bg-slate-900 text-white shadow-2xs"
                  : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-50"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* Policies Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredPolicies.map((pol) => {
          const Icon = getIconForType(pol.policyType);
          const isDue = pol.status === "Due Soon";

          return (
            <div
              key={pol.id}
              className={`bg-white rounded-2xl border p-5 shadow-xs transition-all space-y-3 ${
                isDue ? "border-amber-300 ring-1 ring-amber-400/20" : "border-slate-200 hover:border-emerald-300"
              }`}
            >
              <div className="flex items-start justify-between">
                <div className="flex items-center space-x-2.5">
                  <div className="p-2.5 rounded-xl bg-emerald-50 text-emerald-700">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-slate-900">{pol.customerName}</h4>
                    <p className="text-xs text-slate-500">
                      {pol.provider} • {pol.policyType}
                    </p>
                  </div>
                </div>

                <span
                  className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                    isDue
                      ? "bg-amber-100 text-amber-800 animate-pulse"
                      : "bg-emerald-100 text-emerald-800"
                  }`}
                >
                  {pol.status}
                </span>
              </div>

              {/* Policy Metrics */}
              <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-100 text-xs">
                <div>
                  <span className="text-slate-400 text-[11px] block">Sum Insured</span>
                  <span className="font-bold text-slate-900">
                    ₹{(pol.sumInsured / 100000).toFixed(1)} Lakhs
                  </span>
                </div>
                <div>
                  <span className="text-slate-400 text-[11px] block">Annual Premium</span>
                  <span className="font-bold text-slate-900">
                    ₹{pol.premiumAmount.toLocaleString("en-IN")}
                  </span>
                </div>
                <div>
                  <span className="text-slate-400 text-[11px] block">Policy Number</span>
                  <span className="font-mono text-slate-700">{pol.policyNumber}</span>
                </div>
                <div>
                  <span className="text-slate-400 text-[11px] block">Renewal Date</span>
                  <span className={`font-semibold ${isDue ? "text-amber-700 font-bold" : "text-slate-700"}`}>
                    {pol.renewalDate}
                  </span>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="flex items-center justify-between pt-2 border-t border-slate-100">
                <span className="text-[11px] text-slate-400">{pol.customerPhone}</span>
                <div className="flex items-center space-x-1.5">
                  <button
                    onClick={() => startCall(pol.customerName, pol.customerPhone)}
                    className="p-2 rounded-lg bg-indigo-50 hover:bg-indigo-100 text-indigo-700 transition-colors"
                    title="Call Client for Renewal"
                  >
                    <PhoneCall className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => setActiveTab("whatsapp")}
                    className="p-2 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-700 transition-colors"
                    title="Send WhatsApp Renewal Quote"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Add Policy Modal */}
      {isAddPolicyModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4">
          <div className="bg-white rounded-2xl shadow-xl border border-slate-200 w-full max-w-lg overflow-hidden">
            <div className="flex items-center justify-between px-6 py-4 bg-slate-900 text-white">
              <h3 className="font-bold text-base">Add Insurance Policy</h3>
              <button
                onClick={() => setIsAddPolicyModalOpen(false)}
                className="p-1 rounded-lg hover:bg-white/10 text-slate-300"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleAddPolicy} className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Client Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={newPolicy.customerName}
                    onChange={(e) => setNewPolicy({ ...newPolicy, customerName: e.target.value })}
                    placeholder="e.g. Rajesh Kumar"
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Phone Number *
                  </label>
                  <input
                    type="text"
                    required
                    value={newPolicy.customerPhone}
                    onChange={(e) => setNewPolicy({ ...newPolicy, customerPhone: e.target.value })}
                    placeholder="+91 98765 43210"
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Policy Type *
                  </label>
                  <select
                    value={newPolicy.policyType}
                    onChange={(e) =>
                      setNewPolicy({ ...newPolicy, policyType: e.target.value as InsuranceType })
                    }
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500 focus:outline-none bg-white"
                  >
                    {policyTypes.map((t) => (
                      <option key={t} value={t}>
                        {t} Insurance
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Insurance Provider
                  </label>
                  <input
                    type="text"
                    value={newPolicy.provider}
                    onChange={(e) => setNewPolicy({ ...newPolicy, provider: e.target.value })}
                    placeholder="e.g. Star Health / HDFC ERGO"
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Sum Insured (₹)
                  </label>
                  <input
                    type="number"
                    value={newPolicy.sumInsured}
                    onChange={(e) => setNewPolicy({ ...newPolicy, sumInsured: Number(e.target.value) })}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Annual Premium (₹)
                  </label>
                  <input
                    type="number"
                    value={newPolicy.premiumAmount}
                    onChange={(e) => setNewPolicy({ ...newPolicy, premiumAmount: Number(e.target.value) })}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Renewal Date
                  </label>
                  <input
                    type="date"
                    value={newPolicy.renewalDate}
                    onChange={(e) => setNewPolicy({ ...newPolicy, renewalDate: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Policy Status
                  </label>
                  <select
                    value={newPolicy.status}
                    onChange={(e) =>
                      setNewPolicy({ ...newPolicy, status: e.target.value as PolicyStatus })
                    }
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500 focus:outline-none bg-white"
                  >
                    {statuses.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="flex items-center justify-end space-x-2 pt-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsAddPolicyModalOpen(false)}
                  className="px-4 py-2 text-xs font-medium text-slate-600 hover:bg-slate-100 rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 text-xs font-semibold bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl shadow-xs"
                >
                  Save Policy
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
