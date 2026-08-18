import React, { useState } from "react";
import { useApp } from "../../context/AppContext";
import { LoanType, LoanStatus } from "../../types";
import {
  Landmark,
  Plus,
  Calculator,
  Search,
  CheckCircle2,
  Clock,
  FileText,
  PhoneCall,
  DollarSign,
  Building,
  Briefcase,
  Car,
  Home,
  User,
  Sparkles,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";

export const LoanModuleView: React.FC = () => {
  const {
    loanApplications,
    addLoan,
    updateLoan,
    startCall,
  } = useApp();

  const [selectedLoanType, setSelectedLoanType] = useState<string>("All");
  const [isAddLoanModalOpen, setIsAddLoanModalOpen] = useState(false);

  // EMI Calculator State
  const [calcPrincipal, setCalcPrincipal] = useState<number>(4500000);
  const [calcRate, setCalcRate] = useState<number>(8.5);
  const [calcTenorYears, setCalcTenorYears] = useState<number>(20);

  // Calculate EMI
  const monthlyRate = calcRate / (12 * 100);
  const totalMonths = calcTenorYears * 12;
  const calculatedEmi = Math.round(
    (calcPrincipal * monthlyRate * Math.pow(1 + monthlyRate, totalMonths)) /
      (Math.pow(1 + monthlyRate, totalMonths) - 1) || 0
  );
  const totalRepayment = calculatedEmi * totalMonths;
  const totalInterest = totalRepayment - calcPrincipal;

  // New Loan Form State
  const [newLoan, setNewLoan] = useState<{
    customerName: string;
    phone: string;
    loanType: LoanType;
    bankName: string;
    requestedAmount: number;
    interestRate: number;
    tenureMonths: number;
    status: LoanStatus;
  }>({
    customerName: "",
    phone: "",
    loanType: "Home Loan",
    bankName: "HDFC Bank",
    requestedAmount: 5000000,
    interestRate: 8.4,
    tenureMonths: 240,
    status: "Application",
  });

  const loanTypes: LoanType[] = [
    "Home Loan",
    "Personal Loan",
    "Business Loan",
    "Vehicle Loan",
    "Loan Against Property",
  ];

  const loanStatuses: LoanStatus[] = [
    "Application",
    "Documents",
    "Approval",
    "Disbursement",
    "EMI Active",
    "Rejected",
  ];

  const filteredLoans = loanApplications.filter((l) => {
    if (selectedLoanType !== "All" && l.loanType !== selectedLoanType) return false;
    return true;
  });

  const totalSanctioned = loanApplications
    .filter((l) => l.status === "Approval" || l.status === "Disbursement" || l.status === "EMI Active")
    .reduce((acc, l) => acc + (l.approvedAmount || l.requestedAmount), 0);

  const handleAddLoan = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newLoan.customerName.trim() || !newLoan.phone.trim()) return;

    const r = newLoan.interestRate / (12 * 100);
    const n = newLoan.tenureMonths;
    const emi = Math.round(
      (newLoan.requestedAmount * r * Math.pow(1 + r, n)) /
        (Math.pow(1 + r, n) - 1) || 0
    );

    addLoan({
      applicationNumber: `LN-${Math.floor(100000 + Math.random() * 900000)}`,
      customerId: `cust-${Date.now()}`,
      customerName: newLoan.customerName,
      phone: newLoan.phone,
      loanType: newLoan.loanType,
      bankName: newLoan.bankName,
      requestedAmount: newLoan.requestedAmount,
      approvedAmount: newLoan.requestedAmount,
      interestRate: newLoan.interestRate,
      tenureMonths: newLoan.tenureMonths,
      monthlyEMI: emi,
      status: newLoan.status,
      progressPercent: 25,
      documentsSubmitted: ["KYC", "Salary Slips"],
    });

    setIsAddLoanModalOpen(false);
    setNewLoan({
      customerName: "",
      phone: "",
      loanType: "Home Loan",
      bankName: "HDFC Bank",
      requestedAmount: 5000000,
      interestRate: 8.4,
      tenureMonths: 240,
      status: "Application",
    });
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12" id="loan-module-root">
      {/* Header Banner */}
      <div className="bg-slate-900/60 backdrop-blur-md p-5 rounded-3xl border border-slate-800/50 shadow-lg flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <Landmark className="w-5 h-5 text-amber-400" />
            <h2 className="text-xl font-bold text-white">Loan Applications & Sanction Hub</h2>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Home, Business, Personal, LAP • ₹{(totalSanctioned / 10000000).toFixed(2)} Cr Sanctioned Pipeline • Multi-Bank Comparison
          </p>
        </div>

        <button
          onClick={() => setIsAddLoanModalOpen(true)}
          className="flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-white text-xs font-semibold shadow-[0_0_15px_rgba(245,158,11,0.3)] transition-all cursor-pointer self-start sm:self-auto"
          id="btn-add-loan-application"
        >
          <Plus className="w-4 h-4" />
          <span>+ New Application</span>
        </button>
      </div>

      {/* Interactive EMI Calculator Card */}
      <div className="bg-slate-900/60 backdrop-blur-md text-white rounded-3xl p-6 shadow-xl border border-slate-800/50">
        <div className="flex items-center space-x-2 mb-4">
          <Calculator className="w-5 h-5 text-amber-400" />
          <h3 className="font-bold text-base text-white">Smart Loan EMI & Eligibility Estimator</h3>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          {/* Sliders (7 cols) */}
          <div className="lg:col-span-7 space-y-4">
            <div>
              <div className="flex justify-between text-xs font-semibold text-slate-300 mb-1">
                <span>Loan Amount</span>
                <span className="text-amber-400 font-bold">₹{calcPrincipal.toLocaleString("en-IN")}</span>
              </div>
              <input
                type="range"
                min={500000}
                max={20000000}
                step={100000}
                value={calcPrincipal}
                onChange={(e) => setCalcPrincipal(Number(e.target.value))}
                className="w-full accent-amber-500 cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs font-semibold text-slate-300 mb-1">
                <span>Interest Rate (% p.a.)</span>
                <span className="text-amber-400 font-bold">{calcRate}%</span>
              </div>
              <input
                type="range"
                min={6.5}
                max={18.0}
                step={0.1}
                value={calcRate}
                onChange={(e) => setCalcRate(Number(e.target.value))}
                className="w-full accent-amber-500 cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs font-semibold text-slate-300 mb-1">
                <span>Loan Tenor (Years)</span>
                <span className="text-amber-400 font-bold">{calcTenorYears} Years ({totalMonths} Mos)</span>
              </div>
              <input
                type="range"
                min={1}
                max={30}
                step={1}
                value={calcTenorYears}
                onChange={(e) => setCalcTenorYears(Number(e.target.value))}
                className="w-full accent-amber-500 cursor-pointer"
              />
            </div>
          </div>

          {/* EMI Results Box (5 cols) */}
          <div className="lg:col-span-5 bg-slate-950/70 p-5 rounded-2xl border border-slate-800 space-y-3">
            <span className="text-xs font-semibold text-slate-400 block uppercase tracking-wider">
              Calculated Monthly EMI
            </span>
            <p className="text-3xl font-bold text-amber-400">
              ₹{calculatedEmi.toLocaleString("en-IN")}<span className="text-xs text-slate-400 font-normal"> / month</span>
            </p>

            <div className="pt-2 border-t border-slate-800 text-xs space-y-1.5">
              <div className="flex justify-between text-slate-400">
                <span>Principal Amount:</span>
                <span className="font-semibold text-white">₹{calcPrincipal.toLocaleString("en-IN")}</span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>Total Interest Payable:</span>
                <span className="font-semibold text-white">₹{Math.round(totalInterest).toLocaleString("en-IN")}</span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>Total Amount (P + I):</span>
                <span className="font-semibold text-white">₹{Math.round(totalRepayment).toLocaleString("en-IN")}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Loan Pipeline Filter */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-thin">
        {["All", ...loanTypes].map((t) => (
          <button
            key={t}
            onClick={() => setSelectedLoanType(t)}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all whitespace-nowrap cursor-pointer ${
              selectedLoanType === t
                ? "bg-amber-500/20 text-amber-300 border border-amber-500/40 shadow-[0_0_10px_rgba(245,158,11,0.2)]"
                : "bg-slate-900/60 text-slate-400 border border-slate-800 hover:text-white"
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      {/* Applications List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredLoans.map((loan) => (
          <div
            key={loan.id}
            className="bg-slate-900/60 backdrop-blur-md rounded-3xl border border-slate-800/50 p-5 shadow-lg hover:border-amber-500/30 transition-all space-y-3"
          >
            <div className="flex items-start justify-between">
              <div>
                <h4 className="font-bold text-sm text-white">{loan.customerName}</h4>
                <p className="text-xs text-slate-400">
                  {loan.bankName} • {loan.loanType}
                </p>
              </div>
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-amber-500/10 text-amber-400 border border-amber-500/20">
                {loan.status}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-800 text-xs">
              <div>
                <span className="text-slate-400 text-[11px] block">Loan Amount</span>
                <span className="font-bold text-white">
                  ₹{(loan.requestedAmount / 100000).toFixed(1)} Lakhs
                </span>
              </div>
              <div>
                <span className="text-slate-400 text-[11px] block">Est. Monthly EMI</span>
                <span className="font-bold text-amber-400">
                  ₹{loan.monthlyEMI.toLocaleString("en-IN")}
                </span>
              </div>
              <div>
                <span className="text-slate-400 text-[11px] block">Interest Rate</span>
                <span className="font-medium text-slate-300">{loan.interestRate}% p.a.</span>
              </div>
              <div>
                <span className="text-slate-400 text-[11px] block">Tenor</span>
                <span className="font-medium text-slate-300">{loan.tenureMonths / 12} Years</span>
              </div>
            </div>

            {/* Document Checklist Pill */}
            {loan.documentsSubmitted && loan.documentsSubmitted.length > 0 && (
              <div className="p-2.5 bg-slate-950/60 rounded-xl border border-slate-800 text-[11px] text-slate-400">
                <span className="font-semibold text-slate-300">Docs: </span>
                <span>{loan.documentsSubmitted.join(", ")}</span>
              </div>
            )}

            {/* Actions */}
            <div className="flex items-center justify-between pt-2 border-t border-slate-800">
              <span className="text-[11px] text-slate-400">{loan.phone}</span>
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => startCall(loan.customerName, loan.phone)}
                  className="p-2 rounded-xl bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-400 border border-cyan-500/20 transition-colors cursor-pointer"
                  title="Call Applicant"
                >
                  <PhoneCall className="w-3.5 h-3.5" />
                </button>
                <select
                  value={loan.status}
                  onChange={(e) => updateLoan(loan.id, { status: e.target.value as LoanStatus })}
                  className="text-[11px] font-semibold py-1.5 px-2.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-300 focus:outline-none focus:border-amber-500 cursor-pointer"
                >
                  {loanStatuses.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Add Loan Modal */}
      {isAddLoanModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4">
          <div className="bg-slate-900 rounded-3xl shadow-2xl border border-slate-800 w-full max-w-lg overflow-hidden">
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 text-white">
              <h3 className="font-bold text-base">Create Loan Application</h3>
              <button
                onClick={() => setIsAddLoanModalOpen(false)}
                className="p-1 rounded-lg hover:bg-white/10 text-slate-400"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleAddLoan} className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                    Applicant Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={newLoan.customerName}
                    onChange={(e) => setNewLoan({ ...newLoan, customerName: e.target.value })}
                    placeholder="e.g. Priya Sundaram"
                    className="w-full px-3 py-2 text-xs bg-slate-950 rounded-xl border border-slate-800 text-white focus:outline-none focus:border-amber-500"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                    Phone Number *
                  </label>
                  <input
                    type="text"
                    required
                    value={newLoan.phone}
                    onChange={(e) => setNewLoan({ ...newLoan, phone: e.target.value })}
                    placeholder="+91 98765 43210"
                    className="w-full px-3 py-2 text-xs bg-slate-950 rounded-xl border border-slate-800 text-white focus:outline-none focus:border-amber-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                    Loan Type *
                  </label>
                  <select
                    value={newLoan.loanType}
                    onChange={(e) =>
                      setNewLoan({ ...newLoan, loanType: e.target.value as LoanType })
                    }
                    className="w-full px-3 py-2 text-xs bg-slate-950 rounded-xl border border-slate-800 text-white focus:outline-none focus:border-amber-500"
                  >
                    {loanTypes.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                    Lending Partner / Bank
                  </label>
                  <input
                    type="text"
                    value={newLoan.bankName}
                    onChange={(e) => setNewLoan({ ...newLoan, bankName: e.target.value })}
                    placeholder="e.g. SBI / HDFC Bank"
                    className="w-full px-3 py-2 text-xs bg-slate-950 rounded-xl border border-slate-800 text-white focus:outline-none focus:border-amber-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                    Required Amount (₹)
                  </label>
                  <input
                    type="number"
                    value={newLoan.requestedAmount}
                    onChange={(e) => setNewLoan({ ...newLoan, requestedAmount: Number(e.target.value) })}
                    className="w-full px-3 py-2 text-xs bg-slate-950 rounded-xl border border-slate-800 text-white focus:outline-none focus:border-amber-500"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                    Interest Rate (% p.a.)
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    value={newLoan.interestRate}
                    onChange={(e) => setNewLoan({ ...newLoan, interestRate: Number(e.target.value) })}
                    className="w-full px-3 py-2 text-xs bg-slate-950 rounded-xl border border-slate-800 text-white focus:outline-none focus:border-amber-500"
                  />
                </div>
              </div>

              <div className="flex items-center justify-end space-x-2 pt-3 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setIsAddLoanModalOpen(false)}
                  className="px-4 py-2 text-xs font-semibold text-slate-400 hover:bg-slate-800 rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 text-xs font-semibold bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-white rounded-xl shadow-[0_0_15px_rgba(245,158,11,0.3)] cursor-pointer"
                >
                  Create Application
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

