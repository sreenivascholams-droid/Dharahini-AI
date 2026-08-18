import React, { useState } from "react";
import { useApp } from "../../context/AppContext";
import { UserRole, TeamMember } from "../../types";
import {
  Users,
  Shield,
  Award,
  TrendingUp,
  UserCheck,
  CheckCircle2,
  Mail,
  Phone,
  Plus,
  Edit2,
  Sparkles,
} from "lucide-react";

export const TeamRolesView: React.FC = () => {
  const { teamMembers, currentRole, setCurrentRole, userName, setUserName } = useApp();
  const [selectedRoleFilter, setSelectedRoleFilter] = useState<string>("all");

  const rolesList: UserRole[] = [
    "Business Owner",
    "Insurance Agent",
    "Loan Officer",
    "Real Estate Consultant",
    "Team Leader",
    "Admin",
  ];

  const filteredMembers = teamMembers.filter((m) => {
    if (selectedRoleFilter === "all") return true;
    return m.role === selectedRoleFilter;
  });

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12" id="team-roles-root">
      {/* Header */}
      <div className="bg-slate-900/60 backdrop-blur-md p-5 rounded-3xl border border-slate-800/50 shadow-lg flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <Users className="w-5 h-5 text-cyan-400" />
            <h2 className="text-xl font-bold text-white">Team & Role-Based Access Control (RBAC)</h2>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Manage agents, loan officers, realtors, role permissions, commission payouts & live sales performance
          </p>
        </div>

        {/* Current Active Persona Switcher */}
        <div className="flex items-center gap-2 bg-slate-950 p-1.5 rounded-2xl border border-slate-800">
          <span className="text-xs text-slate-400 pl-2 font-medium">Logged in as:</span>
          <select
            value={currentRole}
            onChange={(e) => setCurrentRole(e.target.value as UserRole)}
            className="px-3 py-1.5 text-xs bg-slate-900 text-cyan-300 font-semibold rounded-xl border border-cyan-500/30 focus:outline-none"
          >
            {rolesList.map((r) => (
              <option key={r} value={r}>
                {r}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Team Productivity Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-slate-900/60 backdrop-blur-md p-4 rounded-3xl border border-slate-800/50 shadow-lg">
          <p className="text-xs font-semibold text-slate-400">Total Active Team</p>
          <div className="mt-2 flex items-baseline justify-between">
            <span className="text-2xl font-bold text-white">{teamMembers.length} Members</span>
            <span className="text-xs font-bold text-emerald-400">100% Online</span>
          </div>
        </div>

        <div className="bg-slate-900/60 backdrop-blur-md p-4 rounded-3xl border border-slate-800/50 shadow-lg">
          <p className="text-xs font-semibold text-slate-400">Avg Conversion Rate</p>
          <div className="mt-2 flex items-baseline justify-between">
            <span className="text-2xl font-bold text-cyan-400">76.8%</span>
            <span className="text-xs font-bold text-slate-400">Across Hubs</span>
          </div>
        </div>

        <div className="bg-slate-900/60 backdrop-blur-md p-4 rounded-3xl border border-slate-800/50 shadow-lg">
          <p className="text-xs font-semibold text-slate-400">Monthly Team Revenue</p>
          <div className="mt-2 flex items-baseline justify-between">
            <span className="text-2xl font-bold text-emerald-400">₹42.8 Lakhs</span>
            <span className="text-xs font-bold text-slate-400">+18% MoM</span>
          </div>
        </div>

        <div className="bg-slate-900/60 backdrop-blur-md p-4 rounded-3xl border border-slate-800/50 shadow-lg">
          <p className="text-xs font-semibold text-slate-400">Top Sales Champion</p>
          <div className="mt-2 flex items-baseline justify-between">
            <span className="text-lg font-bold text-amber-400 truncate">Priya Sharma</span>
            <span className="text-xs font-bold text-slate-400">₹14.2L Closed</span>
          </div>
        </div>
      </div>

      {/* Role Filtering Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        <button
          onClick={() => setSelectedRoleFilter("all")}
          className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all ${
            selectedRoleFilter === "all"
              ? "bg-cyan-500/20 text-cyan-300 border border-cyan-500/40"
              : "bg-slate-900/60 text-slate-400 border border-slate-800 hover:text-white"
          }`}
        >
          All Roles ({teamMembers.length})
        </button>
        {rolesList.map((role) => (
          <button
            key={role}
            onClick={() => setSelectedRoleFilter(role)}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all whitespace-nowrap ${
              selectedRoleFilter === role
                ? "bg-cyan-500/20 text-cyan-300 border border-cyan-500/40"
                : "bg-slate-900/60 text-slate-400 border border-slate-800 hover:text-white"
            }`}
          >
            {role}
          </button>
        ))}
      </div>

      {/* Team Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredMembers.map((member) => (
          <div
            key={member.id}
            className="bg-slate-900/60 backdrop-blur-md rounded-3xl border border-slate-800/50 p-5 flex flex-col justify-between shadow-lg hover:border-cyan-500/30 transition-all group"
          >
            <div>
              <div className="flex items-start justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-cyan-500/20 to-indigo-500/20 border border-cyan-500/30 flex items-center justify-center text-white font-bold text-base shadow-xs">
                    {member.name.slice(0, 2).toUpperCase()}
                  </div>
                  <div>
                    <h3 className="font-bold text-white text-sm group-hover:text-cyan-300 transition-colors">
                      {member.name}
                    </h3>
                    <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-slate-800 text-cyan-400 inline-block mt-0.5">
                      {member.role}
                    </span>
                  </div>
                </div>

                <span
                  className={`text-[10px] px-2 py-0.5 rounded-full font-bold capitalize ${
                    member.status === "active"
                      ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                      : "bg-slate-800 text-slate-400"
                  }`}
                >
                  {member.status}
                </span>
              </div>

              {/* Performance Metrics */}
              <div className="mt-4 p-3.5 rounded-2xl bg-slate-950/60 border border-slate-800 grid grid-cols-2 gap-2 text-xs">
                <div>
                  <span className="text-slate-400 text-[10px] block">Deals Closed:</span>
                  <span className="font-bold text-white text-sm">{member.dealsClosed || 14}</span>
                </div>
                <div>
                  <span className="text-slate-400 text-[10px] block">Revenue Generated:</span>
                  <span className="font-bold text-cyan-400 text-sm">
                    ₹{member.revenueTarget ? (member.revenueTarget * 0.8).toLocaleString("en-IN") : "8,50,000"}
                  </span>
                </div>
              </div>

              {/* Permissions Tags */}
              <div className="mt-3 space-y-1">
                <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">
                  Permissions:
                </span>
                <div className="flex flex-wrap gap-1">
                  {(member.permissions || ["Read Leads", "Call Clients", "Send WhatsApp"]).map((p, idx) => (
                    <span
                      key={idx}
                      className="text-[10px] px-2 py-0.5 rounded-lg bg-slate-800/80 text-slate-300 border border-slate-700/60"
                    >
                      {p}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Footer Quick Contact */}
            <div className="mt-4 pt-3 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
              <div className="flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5 text-cyan-400" />
                <span className="truncate max-w-[140px]">{member.email}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5 text-emerald-400" />
                <span>{member.phone}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
