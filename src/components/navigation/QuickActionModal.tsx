import React, { useState } from "react";
import { useApp } from "../../context/AppContext";
import {
  Target,
  CheckSquare,
  Calendar,
  Building2,
  X,
  Sparkles,
  Plus,
  Shield,
  Landmark,
} from "lucide-react";

export const QuickActionModal: React.FC = () => {
  const { quickActionState, closeQuickActionModal, addLead, addTask, addCalendarEvent, addSiteVisit } = useApp();

  const [leadName, setLeadName] = useState("");
  const [leadPhone, setLeadPhone] = useState("");
  const [leadIndustry, setLeadIndustry] = useState<"Insurance" | "Loans" | "Real Estate">("Insurance");
  const [leadBudget, setLeadBudget] = useState("25000");

  const [taskTitle, setTaskTitle] = useState("");
  const [taskDueDate, setTaskDueDate] = useState("Today, 5:00 PM");
  const [taskPriority, setTaskPriority] = useState<"high" | "medium" | "low">("high");

  const [eventTitle, setEventTitle] = useState("");
  const [eventDate, setEventDate] = useState("Today");
  const [eventTime, setEventTime] = useState("04:30 PM");

  const [visitProperty, setVisitProperty] = useState("Green Valley Heights - 3BHK Villa");
  const [visitClient, setVisitClient] = useState("");
  const [visitPhone, setVisitPhone] = useState("");

  if (!quickActionState.isOpen) return null;

  const action = quickActionState.action;

  const handleLeadSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!leadName || !leadPhone) return;

    addLead({
      name: leadName,
      phone: leadPhone,
      industry: leadIndustry,
      leadType: `${leadIndustry} Prospect`,
      budget: Number(leadBudget) || 25000,
      score: 90,
      status: "new",
      notes: "Created via Quick Action Tray",
      aiRecommendation: "High potential lead. Schedule introductory consultation.",
      priority: "high",
      tags: ["Hot", "New"],
    });

    closeQuickActionModal();
  };

  const handleTaskSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!taskTitle) return;

    addTask({
      title: taskTitle,
      category: "Follow-up",
      priority: taskPriority,
      dueDate: taskDueDate,
      completed: false,
    });

    closeQuickActionModal();
  };

  const handleMeetingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!eventTitle) return;

    addCalendarEvent({
      title: eventTitle,
      date: eventDate,
      time: eventTime,
      type: "meeting",
      completed: false,
    });

    closeQuickActionModal();
  };

  const handleVisitSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!visitClient) return;

    addSiteVisit({
      propertyName: visitProperty,
      clientName: visitClient,
      phone: visitPhone || "+91 98765 43210",
      date: "Tomorrow",
      time: "04:30 PM",
      status: "scheduled",
      notes: "Client arriving for 3BHK layout walkthrough.",
    });

    closeQuickActionModal();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
      <div className="bg-slate-900 border border-slate-700/80 rounded-3xl p-6 max-w-md w-full text-slate-200 shadow-2xl space-y-4">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <div className="flex items-center space-x-2">
            {action === "new_lead" && <Target className="w-5 h-5 text-orange-400" />}
            {action === "add_task" && <CheckSquare className="w-5 h-5 text-emerald-400" />}
            {action === "new_meeting" && <Calendar className="w-5 h-5 text-indigo-400" />}
            {action === "new_site_visit" && <Building2 className="w-5 h-5 text-purple-400" />}

            <h3 className="font-bold text-white text-base">
              {action === "new_lead" && "+ Create New Lead"}
              {action === "add_task" && "+ Add Task"}
              {action === "new_meeting" && "+ Schedule Meeting"}
              {action === "new_site_visit" && "+ Schedule Site Visit"}
            </h3>
          </div>
          <button onClick={closeQuickActionModal} className="text-slate-400 hover:text-white p-1">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Lead Form */}
        {action === "new_lead" && (
          <form onSubmit={handleLeadSubmit} className="space-y-3.5">
            <div>
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
                Full Name
              </label>
              <input
                type="text"
                required
                value={leadName}
                onChange={(e) => setLeadName(e.target.value)}
                placeholder="Vikram Malhotra"
                className="w-full px-3.5 py-2 text-xs bg-slate-950 rounded-xl border border-slate-800 text-white focus:outline-none focus:border-cyan-500"
              />
            </div>

            <div>
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
                Phone Number
              </label>
              <input
                type="tel"
                required
                value={leadPhone}
                onChange={(e) => setLeadPhone(e.target.value)}
                placeholder="+91 98765 43210"
                className="w-full px-3.5 py-2 text-xs bg-slate-950 rounded-xl border border-slate-800 text-white focus:outline-none focus:border-cyan-500"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
                  Industry
                </label>
                <select
                  value={leadIndustry}
                  onChange={(e) => setLeadIndustry(e.target.value as any)}
                  className="w-full px-3 py-2 text-xs bg-slate-950 rounded-xl border border-slate-800 text-white focus:outline-none focus:border-cyan-500"
                >
                  <option value="Insurance">Insurance</option>
                  <option value="Loans">Loans</option>
                  <option value="Real Estate">Real Estate</option>
                </select>
              </div>

              <div>
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
                  Budget / Value (₹)
                </label>
                <input
                  type="number"
                  value={leadBudget}
                  onChange={(e) => setLeadBudget(e.target.value)}
                  className="w-full px-3.5 py-2 text-xs bg-slate-950 rounded-xl border border-slate-800 text-white focus:outline-none focus:border-cyan-500"
                />
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-800">
              <button
                type="button"
                onClick={closeQuickActionModal}
                className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 text-xs font-semibold"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-xl bg-gradient-to-r from-orange-500 to-amber-600 text-white text-xs font-semibold shadow-md cursor-pointer"
              >
                Save Lead
              </button>
            </div>
          </form>
        )}

        {/* Task Form */}
        {action === "add_task" && (
          <form onSubmit={handleTaskSubmit} className="space-y-3.5">
            <div>
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
                Task Description
              </label>
              <input
                type="text"
                required
                value={taskTitle}
                onChange={(e) => setTaskTitle(e.target.value)}
                placeholder="Call Priya Sharma for term insurance renewal"
                className="w-full px-3.5 py-2 text-xs bg-slate-950 rounded-xl border border-slate-800 text-white focus:outline-none focus:border-cyan-500"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
                  Due Time
                </label>
                <input
                  type="text"
                  value={taskDueDate}
                  onChange={(e) => setTaskDueDate(e.target.value)}
                  placeholder="Today, 4:00 PM"
                  className="w-full px-3.5 py-2 text-xs bg-slate-950 rounded-xl border border-slate-800 text-white focus:outline-none focus:border-cyan-500"
                />
              </div>

              <div>
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
                  Priority
                </label>
                <select
                  value={taskPriority}
                  onChange={(e) => setTaskPriority(e.target.value as any)}
                  className="w-full px-3 py-2 text-xs bg-slate-950 rounded-xl border border-slate-800 text-white focus:outline-none focus:border-cyan-500"
                >
                  <option value="high">High Priority</option>
                  <option value="medium">Medium</option>
                  <option value="low">Low</option>
                </select>
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-800">
              <button
                type="button"
                onClick={closeQuickActionModal}
                className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 text-xs font-semibold"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 text-white text-xs font-semibold shadow-md cursor-pointer"
              >
                Create Task
              </button>
            </div>
          </form>
        )}

        {/* Meeting Form */}
        {action === "new_meeting" && (
          <form onSubmit={handleMeetingSubmit} className="space-y-3.5">
            <div>
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
                Meeting Title / Topic
              </label>
              <input
                type="text"
                required
                value={eventTitle}
                onChange={(e) => setEventTitle(e.target.value)}
                placeholder="Loan Disbursal Signing with HDFC Manager"
                className="w-full px-3.5 py-2 text-xs bg-slate-950 rounded-xl border border-slate-800 text-white focus:outline-none focus:border-cyan-500"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
                  Date
                </label>
                <input
                  type="text"
                  value={eventDate}
                  onChange={(e) => setEventDate(e.target.value)}
                  placeholder="Today"
                  className="w-full px-3.5 py-2 text-xs bg-slate-950 rounded-xl border border-slate-800 text-white focus:outline-none focus:border-cyan-500"
                />
              </div>

              <div>
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
                  Time
                </label>
                <input
                  type="text"
                  value={eventTime}
                  onChange={(e) => setEventTime(e.target.value)}
                  placeholder="03:00 PM"
                  className="w-full px-3.5 py-2 text-xs bg-slate-950 rounded-xl border border-slate-800 text-white focus:outline-none focus:border-cyan-500"
                />
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-800">
              <button
                type="button"
                onClick={closeQuickActionModal}
                className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 text-xs font-semibold"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-xl bg-gradient-to-r from-indigo-500 to-cyan-600 text-white text-xs font-semibold shadow-md cursor-pointer"
              >
                Schedule Meeting
              </button>
            </div>
          </form>
        )}

        {/* Site Visit Form */}
        {action === "new_site_visit" && (
          <form onSubmit={handleVisitSubmit} className="space-y-3.5">
            <div>
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
                Property
              </label>
              <input
                type="text"
                required
                value={visitProperty}
                onChange={(e) => setVisitProperty(e.target.value)}
                className="w-full px-3.5 py-2 text-xs bg-slate-950 rounded-xl border border-slate-800 text-white focus:outline-none focus:border-cyan-500"
              />
            </div>

            <div>
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
                Client Name
              </label>
              <input
                type="text"
                required
                value={visitClient}
                onChange={(e) => setVisitClient(e.target.value)}
                placeholder="Ramesh Gupta"
                className="w-full px-3.5 py-2 text-xs bg-slate-950 rounded-xl border border-slate-800 text-white focus:outline-none focus:border-cyan-500"
              />
            </div>

            <div>
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
                Client Phone Number
              </label>
              <input
                type="tel"
                value={visitPhone}
                onChange={(e) => setVisitPhone(e.target.value)}
                placeholder="+91 98765 43210"
                className="w-full px-3.5 py-2 text-xs bg-slate-950 rounded-xl border border-slate-800 text-white focus:outline-none focus:border-cyan-500"
              />
            </div>

            <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-800">
              <button
                type="button"
                onClick={closeQuickActionModal}
                className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 text-xs font-semibold"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-xl bg-gradient-to-r from-purple-500 to-indigo-600 text-white text-xs font-semibold shadow-md cursor-pointer"
              >
                Confirm Site Visit
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
