import React, { useState } from "react";
import { useApp } from "../../context/AppContext";
import { CalendarEvent, EventCategory } from "../../types";
import {
  Calendar as CalendarIcon,
  ChevronLeft,
  ChevronRight,
  Plus,
  Clock,
  MapPin,
  User,
  Shield,
  Landmark,
  Building2,
  Gift,
  FileText,
  CreditCard,
  CheckCircle2,
  X,
  Download,
} from "lucide-react";

export const CalendarView: React.FC = () => {
  const {
    calendarEvents,
    addCalendarEvent,
    deleteCalendarEvent,
    updateCalendarEvent,
    openQuickActionModal,
  } = useApp();

  const [calendarView, setCalendarView] = useState<"day" | "week" | "month">("day");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [isNewEventModalOpen, setIsNewEventModalOpen] = useState(false);

  // Form State for new event
  const [newEvent, setNewEvent] = useState<{
    title: string;
    date: string;
    time: string;
    durationMinutes: number;
    category: EventCategory;
    attendeeName: string;
    location: string;
    notes: string;
  }>({
    title: "",
    date: "2026-08-18",
    time: "10:00",
    durationMinutes: 45,
    category: "Meeting Reminder",
    attendeeName: "",
    location: "",
    notes: "",
  });

  const categories: EventCategory[] = [
    "Insurance Renewal",
    "Loan EMI",
    "Site Visit",
    "Lead Follow-Up",
    "Customer Birthday",
    "Document Collection",
    "Premium Payment",
    "Personal Reminder",
    "Meeting Reminder",
  ];

  const categoryColorMap: Record<EventCategory, { bg: string; text: string; border: string }> = {
    "Insurance Renewal": { bg: "bg-emerald-50", text: "text-emerald-700", border: "border-emerald-200" },
    "Loan EMI": { bg: "bg-amber-50", text: "text-amber-700", border: "border-amber-200" },
    "Site Visit": { bg: "bg-purple-50", text: "text-purple-700", border: "border-purple-200" },
    "Lead Follow-Up": { bg: "bg-rose-50", text: "text-rose-700", border: "border-rose-200" },
    "Customer Birthday": { bg: "bg-pink-50", text: "text-pink-700", border: "border-pink-200" },
    "Document Collection": { bg: "bg-blue-50", text: "text-blue-700", border: "border-blue-200" },
    "Premium Payment": { bg: "bg-teal-50", text: "text-teal-700", border: "border-teal-200" },
    "Personal Reminder": { bg: "bg-slate-100", text: "text-slate-700", border: "border-slate-300" },
    "Meeting Reminder": { bg: "bg-indigo-50", text: "text-indigo-700", border: "border-indigo-200" },
  };

  const filteredEvents = calendarEvents.filter((ev) => {
    if (selectedCategory !== "All" && ev.category !== selectedCategory) return false;
    return true;
  });

  const handleCreateEvent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newEvent.title.trim()) return;

    addCalendarEvent({
      ...newEvent,
      completed: false,
    });

    setIsNewEventModalOpen(false);
    setNewEvent({
      title: "",
      date: "2026-08-18",
      time: "10:00",
      durationMinutes: 45,
      category: "Meeting Reminder",
      attendeeName: "",
      location: "",
      notes: "",
    });
  };

  const exportICS = () => {
    const icsContent = `BEGIN:VCALENDAR\nVERSION:2.0\nPRODID:-//Dharshini AI Assistant//Calendar//EN\n${filteredEvents
      .map(
        (e) =>
          `BEGIN:VEVENT\nSUMMARY:${e.title}\nDESCRIPTION:${e.notes || ""}\nLOCATION:${
            e.location || ""
          }\nEND:VEVENT`
      )
      .join("\n")}\nEND:VCALENDAR`;

    const blob = new Blob([icsContent], { type: "text/calendar;charset=utf-8" });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", `Dharshini_Agenda_${Date.now()}.ics`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12" id="calendar-view-root">
      {/* Calendar Header & Controls */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <CalendarIcon className="w-5 h-5 text-indigo-600" />
            <h2 className="text-xl font-bold text-slate-900">Smart Executive Calendar</h2>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Tuesday, August 18, 2026 • Real-time AI synced with WhatsApp, CRM & Calls
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* View Switcher: Day, Week, Month */}
          <div className="flex items-center bg-slate-100 p-1 rounded-xl border border-slate-200">
            <button
              onClick={() => setCalendarView("day")}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                calendarView === "day"
                  ? "bg-white text-indigo-700 shadow-xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              Day View
            </button>
            <button
              onClick={() => setCalendarView("week")}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                calendarView === "week"
                  ? "bg-white text-indigo-700 shadow-xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              Week View
            </button>
            <button
              onClick={() => setCalendarView("month")}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                calendarView === "month"
                  ? "bg-white text-indigo-700 shadow-xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              Month View
            </button>
          </div>

          {/* Export ICS */}
          <button
            onClick={exportICS}
            className="flex items-center space-x-1.5 px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-medium transition-colors"
            title="Export Agenda to Google/Apple Calendar (.ics)"
          >
            <Download className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Export ICS</span>
          </button>

          {/* Add Event Button */}
          <button
            onClick={() => setIsNewEventModalOpen(true)}
            className="flex items-center space-x-1.5 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold shadow-xs transition-colors"
            id="btn-add-calendar-event"
          >
            <Plus className="w-4 h-4" />
            <span>Schedule Event</span>
          </button>
        </div>
      </div>

      {/* Reminder Categories Filter Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-thin">
        <button
          onClick={() => setSelectedCategory("All")}
          className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all flex-shrink-0 ${
            selectedCategory === "All"
              ? "bg-slate-900 text-white"
              : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-50"
          }`}
        >
          All Categories ({calendarEvents.length})
        </button>

        {categories.map((cat) => {
          const count = calendarEvents.filter((e) => e.category === cat).length;
          const colors = categoryColorMap[cat];
          const isSelected = selectedCategory === cat;

          return (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-all flex-shrink-0 border ${
                isSelected
                  ? "bg-indigo-600 text-white border-indigo-600 font-semibold"
                  : `${colors.bg} ${colors.text} ${colors.border} hover:opacity-90`
              }`}
            >
              <span>{cat}</span>
              {count > 0 && <span className="ml-1.5 opacity-80 font-bold">({count})</span>}
            </button>
          );
        })}
      </div>

      {/* Main View Area */}
      {calendarView === "day" && (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
          <div className="p-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
            <h3 className="font-bold text-sm text-slate-800">
              Today's Schedule — Tuesday, August 18, 2026
            </h3>
            <span className="text-xs text-slate-500 font-medium">
              {filteredEvents.length} Events Scheduled
            </span>
          </div>

          <div className="divide-y divide-slate-100 p-2 sm:p-4">
            {filteredEvents.map((event) => {
              const colors = categoryColorMap[event.category];
              return (
                <div
                  key={event.id}
                  className={`p-4 rounded-xl my-2 border transition-all ${
                    event.completed
                      ? "bg-slate-50/60 border-slate-200 opacity-60"
                      : "bg-white border-slate-200 hover:border-indigo-300 hover:shadow-xs"
                  }`}
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div className="flex items-start space-x-3">
                      <div className="flex flex-col items-center justify-center p-2 rounded-xl bg-indigo-50 border border-indigo-100 text-indigo-700 min-w-[64px]">
                        <Clock className="w-4 h-4 mb-0.5" />
                        <span className="text-xs font-bold">{event.time}</span>
                        <span className="text-[10px] text-slate-500">{event.durationMinutes}m</span>
                      </div>

                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <h4 className="font-bold text-sm text-slate-900">{event.title}</h4>
                          <span
                            className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${colors.bg} ${colors.text} ${colors.border}`}
                          >
                            {event.category}
                          </span>
                        </div>

                        {event.attendeeName && (
                          <div className="flex items-center space-x-1.5 text-xs text-slate-600">
                            <User className="w-3.5 h-3.5 text-slate-400" />
                            <span>Attendee: <strong>{event.attendeeName}</strong></span>
                          </div>
                        )}

                        {event.location && (
                          <div className="flex items-center space-x-1.5 text-xs text-slate-600">
                            <MapPin className="w-3.5 h-3.5 text-slate-400" />
                            <span>{event.location}</span>
                          </div>
                        )}

                        {event.notes && (
                          <p className="text-xs text-slate-500 leading-relaxed pt-1">
                            {event.notes}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center space-x-2 self-end sm:self-center">
                      <button
                        onClick={() => updateCalendarEvent(event.id, { completed: !event.completed })}
                        className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                          event.completed
                            ? "bg-emerald-100 text-emerald-800"
                            : "bg-slate-100 hover:bg-emerald-50 text-slate-700 hover:text-emerald-700"
                        }`}
                      >
                        {event.completed ? "✓ Completed" : "Mark Done"}
                      </button>
                      <button
                        onClick={() => deleteCalendarEvent(event.id)}
                        className="p-1.5 text-slate-400 hover:text-rose-600 rounded-lg"
                        title="Delete Event"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Week View */}
      {calendarView === "week" && (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-4 overflow-x-auto">
          <div className="grid grid-cols-7 gap-3 min-w-[700px]">
            {["Mon 17", "Tue 18", "Wed 19", "Thu 20", "Fri 21", "Sat 22", "Sun 23"].map((day, idx) => (
              <div
                key={day}
                className={`p-3 rounded-xl border ${
                  idx === 1 ? "bg-indigo-50/50 border-indigo-200" : "bg-slate-50/50 border-slate-200"
                }`}
              >
                <p className="font-bold text-xs text-slate-700 mb-2">{day}</p>
                <div className="space-y-2 min-h-[160px]">
                  {filteredEvents
                    .filter((e) => (idx === 1 && (e.date.includes("18") || e.date === "2026-08-18")) || (idx === 2 && e.date.includes("19")))
                    .map((ev) => (
                      <div
                        key={ev.id}
                        className="p-2 bg-white rounded-lg border border-slate-200 text-left shadow-2xs space-y-0.5"
                      >
                        <span className="text-[10px] font-bold text-indigo-600 block">{ev.time}</span>
                        <p className="text-xs font-semibold text-slate-800 truncate">{ev.title}</p>
                        <span className="text-[9px] text-slate-500 block truncate">{ev.category}</span>
                      </div>
                    ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Month View Grid */}
      {calendarView === "month" && (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-base text-slate-900">August 2026</h3>
            <div className="flex items-center space-x-2 text-xs text-slate-500 font-medium">
              <span className="flex items-center">
                <span className="w-2 h-2 rounded-full bg-indigo-600 mr-1" />
                Active Day (Aug 18)
              </span>
            </div>
          </div>

          <div className="grid grid-cols-7 gap-2 text-center text-xs">
            {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
              <div key={day} className="font-bold text-slate-400 py-1">
                {day}
              </div>
            ))}

            {Array.from({ length: 31 }).map((_, index) => {
              const dayNum = index + 1;
              const isToday = dayNum === 18;
              const hasEvents = dayNum === 18 || dayNum === 19 || dayNum === 20;

              return (
                <div
                  key={index}
                  className={`min-h-[72px] p-1.5 rounded-xl border text-left transition-all ${
                    isToday
                      ? "bg-indigo-50 border-indigo-300 ring-2 ring-indigo-500/20"
                      : "bg-slate-50/50 border-slate-200/80 hover:bg-slate-100/60"
                  }`}
                >
                  <span
                    className={`inline-block text-xs font-bold px-1.5 py-0.5 rounded ${
                      isToday ? "bg-indigo-600 text-white" : "text-slate-700"
                    }`}
                  >
                    {dayNum}
                  </span>

                  {hasEvents && (
                    <div className="mt-1 space-y-1">
                      <div className="px-1 py-0.5 text-[9px] font-semibold bg-white border border-slate-200 rounded truncate text-slate-700">
                        {dayNum === 18 ? "5 Agenda Events" : dayNum === 19 ? "Priya SBI Loan" : "Meenakshi B'day"}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* New Event Modal */}
      {isNewEventModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4">
          <div className="bg-white rounded-2xl shadow-xl border border-slate-200 w-full max-w-lg overflow-hidden">
            <div className="flex items-center justify-between px-6 py-4 bg-slate-900 text-white">
              <h3 className="font-bold text-base">Schedule New Calendar Event</h3>
              <button
                onClick={() => setIsNewEventModalOpen(false)}
                className="p-1 rounded-lg hover:bg-white/10 text-slate-300"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateEvent} className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Event Title *
                </label>
                <input
                  type="text"
                  required
                  value={newEvent.title}
                  onChange={(e) => setNewEvent({ ...newEvent, title: e.target.value })}
                  placeholder="e.g. Health Insurance Policy Discussion"
                  className="w-full px-3.5 py-2 text-xs rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Category *
                  </label>
                  <select
                    value={newEvent.category}
                    onChange={(e) =>
                      setNewEvent({ ...newEvent, category: e.target.value as EventCategory })
                    }
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 focus:outline-none bg-white"
                  >
                    {categories.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Time *</label>
                  <input
                    type="time"
                    required
                    value={newEvent.time}
                    onChange={(e) => setNewEvent({ ...newEvent, time: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Attendee Name
                  </label>
                  <input
                    type="text"
                    value={newEvent.attendeeName}
                    onChange={(e) => setNewEvent({ ...newEvent, attendeeName: e.target.value })}
                    placeholder="e.g. Rajesh Kumar"
                    className="w-full px-3.5 py-2 text-xs rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Location / Meeting Link
                  </label>
                  <input
                    type="text"
                    value={newEvent.location}
                    onChange={(e) => setNewEvent({ ...newEvent, location: e.target.value })}
                    placeholder="e.g. Prestige Lakeside / Google Meet"
                    className="w-full px-3.5 py-2 text-xs rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Notes</label>
                <textarea
                  rows={2}
                  value={newEvent.notes}
                  onChange={(e) => setNewEvent({ ...newEvent, notes: e.target.value })}
                  placeholder="Key agenda items or discussion objectives..."
                  className="w-full px-3.5 py-2 text-xs rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                />
              </div>

              <div className="flex items-center justify-end space-x-2 pt-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsNewEventModalOpen(false)}
                  className="px-4 py-2 text-xs font-medium text-slate-600 hover:bg-slate-100 rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 text-xs font-semibold bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl shadow-xs"
                >
                  Save Event
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
