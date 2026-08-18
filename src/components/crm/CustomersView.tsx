import React, { useState } from "react";
import { useApp } from "../../context/AppContext";
import { Customer } from "../../types";
import {
  Users,
  Search,
  PhoneCall,
  MessageCircle,
  Mail,
  Shield,
  Landmark,
  Building2,
  Calendar,
  Gift,
  FileText,
  Plus,
  ChevronRight,
  ExternalLink,
  CreditCard,
} from "lucide-react";

export const CustomersView: React.FC = () => {
  const {
    customers,
    addCustomer,
    startCall,
    setActiveTab,
    insurancePolicies,
    loanApplications,
    propertyListings,
  } = useApp();

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCustomerId, setSelectedCustomerId] = useState<string>(customers[0]?.id || "cust-1");
  const [isNewCustomerModalOpen, setIsNewCustomerModalOpen] = useState(false);

  const selectedCustomer = customers.find((c) => c.id === selectedCustomerId) || customers[0];

  const filteredCustomers = customers.filter(
    (c) =>
      c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.phone.includes(searchQuery) ||
      c.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Customer specific cross-module assets
  const customerPolicies = insurancePolicies.filter((p) => p.customerName === selectedCustomer?.name);
  const customerLoans = loanApplications.filter((l) => l.applicantName === selectedCustomer?.name);

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12" id="customers-view-root">
      {/* Header */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <Users className="w-5 h-5 text-indigo-600" />
            <h2 className="text-xl font-bold text-slate-900">Customer 360° Directory</h2>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Complete relationship lifecycle, active policies, loan applications, and interaction vault
          </p>
        </div>

        <button
          onClick={() => setIsNewCustomerModalOpen(true)}
          className="flex items-center space-x-1.5 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold shadow-xs transition-colors self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>+ Add Customer</span>
        </button>
      </div>

      {/* Customer 360 Split View */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left List (4 cols) */}
        <div className="lg:col-span-4 bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden flex flex-col h-[700px]">
          <div className="p-3.5 border-b border-slate-200">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search customers..."
                className="w-full pl-9 pr-3 py-2 text-xs rounded-xl bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
          </div>

          <div className="flex-1 overflow-y-auto divide-y divide-slate-100">
            {filteredCustomers.map((cust) => {
              const isSelected = cust.id === selectedCustomerId;
              return (
                <div
                  key={cust.id}
                  onClick={() => setSelectedCustomerId(cust.id)}
                  className={`p-4 cursor-pointer transition-colors ${
                    isSelected ? "bg-indigo-50/70 border-l-4 border-indigo-600" : "hover:bg-slate-50/80"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <h4 className="font-bold text-sm text-slate-900">{cust.name}</h4>
                    <span className="text-[10px] font-semibold text-slate-400">
                      {cust.lifetimeValue ? `₹${(cust.lifetimeValue / 100000).toFixed(1)}L LTV` : ""}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 mt-0.5">{cust.phone}</p>
                  <div className="flex items-center gap-1.5 mt-2">
                    <span className="px-2 py-0.5 text-[10px] font-medium bg-slate-100 text-slate-700 rounded">
                      {cust.relationshipStage}
                    </span>
                    {cust.birthday && (
                      <span className="px-2 py-0.5 text-[10px] font-medium bg-pink-50 text-pink-700 rounded flex items-center space-x-1">
                        <Gift className="w-2.5 h-2.5" />
                        <span>B'day {cust.birthday.slice(5)}</span>
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right 360 Detail Card (8 cols) */}
        <div className="lg:col-span-8 space-y-6">
          {selectedCustomer ? (
            <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-6 space-y-6">
              {/* Customer Profile Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-100">
                <div className="flex items-center space-x-4">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-indigo-600 to-purple-600 text-white font-bold text-lg flex items-center justify-center shadow-md">
                    {selectedCustomer.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </div>
                  <div>
                    <div className="flex items-center space-x-2">
                      <h3 className="text-xl font-bold text-slate-900">{selectedCustomer.name}</h3>
                      <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-800">
                        {selectedCustomer.relationshipStage}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 mt-1">
                      {selectedCustomer.email} • {selectedCustomer.phone} • {selectedCustomer.city}
                    </p>
                  </div>
                </div>

                {/* Instant Actions */}
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => startCall(selectedCustomer.name, selectedCustomer.phone, selectedCustomer.id)}
                    className="flex items-center space-x-1 px-3 py-2 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 rounded-xl text-xs font-semibold transition-colors"
                  >
                    <PhoneCall className="w-3.5 h-3.5" />
                    <span>Call</span>
                  </button>
                  <button
                    onClick={() => setActiveTab("whatsapp")}
                    className="flex items-center space-x-1 px-3 py-2 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 rounded-xl text-xs font-semibold transition-colors"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    <span>WhatsApp</span>
                  </button>
                  <button
                    onClick={() => setActiveTab("email")}
                    className="flex items-center space-x-1 px-3 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-semibold transition-colors"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    <span>Email</span>
                  </button>
                </div>
              </div>

              {/* Key Highlights & Birthdays */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-100">
                  <span className="text-[11px] font-semibold text-slate-400 uppercase">
                    Customer Lifetime Value
                  </span>
                  <p className="text-lg font-bold text-slate-900 mt-0.5">
                    ₹{selectedCustomer.lifetimeValue?.toLocaleString("en-IN") || "0"}
                  </p>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-100">
                  <span className="text-[11px] font-semibold text-slate-400 uppercase">
                    Birthday & Milestone
                  </span>
                  <p className="text-sm font-semibold text-slate-800 mt-1 flex items-center space-x-1.5">
                    <Gift className="w-4 h-4 text-pink-500" />
                    <span>{selectedCustomer.birthday || "Not added"}</span>
                  </p>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-100">
                  <span className="text-[11px] font-semibold text-slate-400 uppercase">
                    Active Portfolio
                  </span>
                  <p className="text-sm font-semibold text-slate-800 mt-1">
                    {selectedCustomer.activePoliciesCount} Policies • {selectedCustomer.activeLoansCount} Loans
                  </p>
                </div>
              </div>

              {/* Active Insurance Policies Section */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Shield className="w-4 h-4 text-emerald-600" />
                    <h4 className="font-bold text-sm text-slate-900">Active Insurance Policies</h4>
                  </div>
                  <button
                    onClick={() => setActiveTab("insurance")}
                    className="text-xs text-indigo-600 font-semibold hover:underline"
                  >
                    Open Insurance Hub
                  </button>
                </div>

                {customerPolicies.length === 0 ? (
                  <div className="p-4 rounded-xl bg-slate-50 text-xs text-slate-500 border border-slate-200">
                    No active insurance policy under this customer name.
                  </div>
                ) : (
                  <div className="space-y-2">
                    {customerPolicies.map((pol) => (
                      <div
                        key={pol.id}
                        className="p-3.5 rounded-xl border border-slate-200 bg-slate-50/50 flex items-center justify-between"
                      >
                        <div>
                          <p className="font-bold text-xs text-slate-900">
                            {pol.provider} — {pol.policyType}
                          </p>
                          <p className="text-[11px] text-slate-500">
                            Policy #{pol.policyNumber} • Sum Insured: ₹
                            {pol.sumInsured.toLocaleString("en-IN")}
                          </p>
                        </div>
                        <div className="text-right">
                          <span
                            className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                              pol.status === "Due Soon"
                                ? "bg-amber-100 text-amber-800"
                                : "bg-emerald-100 text-emerald-800"
                            }`}
                          >
                            {pol.status}
                          </span>
                          <p className="text-[11px] text-slate-500 mt-1">
                            Renewal: {pol.renewalDate} (₹{pol.premiumAmount.toLocaleString("en-IN")})
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Active Loan Applications */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Landmark className="w-4 h-4 text-amber-600" />
                    <h4 className="font-bold text-sm text-slate-900">Active Loan Applications</h4>
                  </div>
                  <button
                    onClick={() => setActiveTab("loans")}
                    className="text-xs text-indigo-600 font-semibold hover:underline"
                  >
                    Open Loan Manager
                  </button>
                </div>

                {customerLoans.length === 0 ? (
                  <div className="p-4 rounded-xl bg-slate-50 text-xs text-slate-500 border border-slate-200">
                    No active loan applications recorded.
                  </div>
                ) : (
                  <div className="space-y-2">
                    {customerLoans.map((loan) => (
                      <div
                        key={loan.id}
                        className="p-3.5 rounded-xl border border-slate-200 bg-slate-50/50 flex items-center justify-between"
                      >
                        <div>
                          <p className="font-bold text-xs text-slate-900">
                            {loan.bankName} — {loan.loanType}
                          </p>
                          <p className="text-[11px] text-slate-500">
                            Amount: ₹{loan.amount.toLocaleString("en-IN")} • Tenor: {loan.tenorMonths}m @ {loan.interestRate}%
                          </p>
                        </div>
                        <div className="text-right">
                          <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-indigo-100 text-indigo-800">
                            {loan.status}
                          </span>
                          <p className="text-[11px] text-slate-500 mt-1">
                            Est. EMI: ₹{loan.emiAmount.toLocaleString("en-IN")}/mo
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Customer Notes */}
              {selectedCustomer.notes && (
                <div className="p-4 rounded-xl bg-amber-50/50 border border-amber-200/60 text-xs text-amber-900">
                  <span className="font-bold">Executive Notes: </span>
                  <span>{selectedCustomer.notes}</span>
                </div>
              )}
            </div>
          ) : (
            <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center text-slate-400">
              Select a customer to view complete 360 profile.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
