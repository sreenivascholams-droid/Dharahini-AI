import React, { useState } from "react";
import { useApp } from "../../context/AppContext";
import { PropertyListing, SiteVisit, PropertyType } from "../../types";
import {
  Building2,
  Plus,
  MapPin,
  Calendar,
  PhoneCall,
  MessageCircle,
  Eye,
  CheckCircle2,
  Clock,
  DollarSign,
  TrendingUp,
  Sparkles,
  Home,
  Navigation,
} from "lucide-react";

export const RealEstateModuleView: React.FC = () => {
  const {
    propertyListings,
    siteVisits,
    addSiteVisit,
    startCall,
    setActiveTab,
  } = useApp();

  const [activeSubTab, setActiveSubTab] = useState<"listings" | "visits">("listings");
  const [selectedType, setSelectedType] = useState<string>("All");
  const [isScheduleVisitModalOpen, setIsScheduleVisitModalOpen] = useState(false);

  const [newVisit, setNewVisit] = useState<{
    propertyTitle: string;
    clientName: string;
    clientPhone: string;
    scheduledDate: string;
    scheduledTime: string;
    location: string;
    notes: string;
  }>({
    propertyTitle: "Prestige Golfshire Villa #12",
    clientName: "",
    clientPhone: "",
    scheduledDate: "2026-08-18",
    scheduledTime: "15:00",
    location: "Nandi Hills Road, Bangalore",
    notes: "Client interested in east-facing plot with pool view",
  });

  const propertyTypes: PropertyType[] = [
    "Apartment",
    "Villa",
    "Commercial",
    "Plot / Land",
    "Penthouse",
  ];

  const filteredListings = propertyListings.filter((p) => {
    if (selectedType !== "All" && p.propertyType !== selectedType) return false;
    return true;
  });

  const totalInventoryValue = propertyListings.reduce((acc, p) => acc + p.price, 0);

  const handleScheduleVisit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newVisit.clientName.trim() || !newVisit.clientPhone.trim()) return;

    addSiteVisit({
      ...newVisit,
      propertyId: "prop-1",
      assignedExecutive: "Sreenivas Ch.",
      status: "Scheduled",
    });

    setIsScheduleVisitModalOpen(false);
    setNewVisit({
      propertyTitle: "Prestige Golfshire Villa #12",
      clientName: "",
      clientPhone: "",
      scheduledDate: "2026-08-18",
      scheduledTime: "15:00",
      location: "Nandi Hills Road, Bangalore",
      notes: "",
    });
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12" id="real-estate-module-root">
      {/* Header */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <Building2 className="w-5 h-5 text-purple-600" />
            <h2 className="text-xl font-bold text-slate-900">Real Estate & Site Visit Hub</h2>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Luxury villas, commercial units • ₹{(totalInventoryValue / 10000000).toFixed(2)} Cr Inventory • GPS Site Navigation
          </p>
        </div>

        <div className="flex items-center space-x-2">
          {/* Sub Tab Switcher */}
          <div className="flex items-center bg-slate-100 p-1 rounded-xl border border-slate-200">
            <button
              onClick={() => setActiveSubTab("listings")}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                activeSubTab === "listings"
                  ? "bg-white text-purple-700 shadow-xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              Properties ({propertyListings.length})
            </button>
            <button
              onClick={() => setActiveSubTab("visits")}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                activeSubTab === "visits"
                  ? "bg-white text-purple-700 shadow-xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              Site Visits ({siteVisits.length})
            </button>
          </div>

          <button
            onClick={() => setIsScheduleVisitModalOpen(true)}
            className="flex items-center space-x-1.5 px-4 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-xs font-semibold shadow-xs transition-colors self-start sm:self-auto"
            id="btn-schedule-site-visit"
          >
            <Plus className="w-4 h-4" />
            <span>Schedule Visit</span>
          </button>
        </div>
      </div>

      {/* Property Listings Sub-view */}
      {activeSubTab === "listings" && (
        <div className="space-y-4">
          {/* Filter Chips */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-thin">
            {["All", ...propertyTypes].map((t) => (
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

          {/* Listings Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredListings.map((prop) => (
              <div
                key={prop.id}
                className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs hover:border-purple-300 transition-all flex flex-col justify-between"
              >
                <div className="p-5 space-y-3">
                  <div className="flex items-start justify-between">
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-purple-50 text-purple-700 border border-purple-200">
                      {prop.propertyType}
                    </span>
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800">
                      {prop.status}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-bold text-base text-slate-900 leading-tight">
                      {prop.title}
                    </h3>
                    <p className="text-xs text-slate-500 flex items-center space-x-1 mt-1">
                      <MapPin className="w-3.5 h-3.5 text-slate-400" />
                      <span>{prop.location}, {prop.city}</span>
                    </p>
                  </div>

                  <div className="flex items-baseline justify-between pt-2 border-t border-slate-100">
                    <div>
                      <span className="text-[11px] text-slate-400 block">Listing Price</span>
                      <span className="text-lg font-bold text-purple-900">
                        ₹{(prop.price / 10000000).toFixed(2)} Cr
                      </span>
                    </div>
                    <div className="text-right">
                      <span className="text-[11px] text-slate-400 block">Built-up Area</span>
                      <span className="text-xs font-semibold text-slate-800">{prop.areaSqFt} Sq Ft</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-xs text-slate-600 bg-slate-50 p-2.5 rounded-xl">
                    <span>Brokerage Commission:</span>
                    <span className="font-bold text-emerald-700">
                      {prop.commissionPercentage}% (₹{((prop.price * prop.commissionPercentage) / 100).toLocaleString("en-IN")})
                    </span>
                  </div>
                </div>

                <div className="p-4 bg-slate-50/70 border-t border-slate-100 flex items-center justify-between">
                  <button
                    onClick={() => {
                      setNewVisit((prev) => ({
                        ...prev,
                        propertyTitle: prop.title,
                        location: `${prop.location}, ${prop.city}`,
                      }));
                      setIsScheduleVisitModalOpen(true);
                    }}
                    className="text-xs font-semibold text-purple-700 hover:text-purple-900 flex items-center space-x-1"
                  >
                    <Calendar className="w-3.5 h-3.5" />
                    <span>Book Site Visit</span>
                  </button>

                  <button
                    onClick={() => setActiveTab("whatsapp")}
                    className="p-2 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-700"
                    title="Share Brochure on WhatsApp"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Site Visits Sub-view */}
      {activeSubTab === "visits" && (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden divide-y divide-slate-100">
          <div className="p-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
            <h3 className="font-bold text-sm text-slate-800">Scheduled Client Site Visits</h3>
            <span className="text-xs text-slate-500 font-medium">{siteVisits.length} Visits</span>
          </div>

          {siteVisits.map((visit) => (
            <div key={visit.id} className="p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="space-y-1.5">
                <div className="flex items-center space-x-2">
                  <span className="px-2.5 py-0.5 rounded text-xs font-bold bg-purple-100 text-purple-800">
                    {visit.scheduledTime}
                  </span>
                  <h4 className="font-bold text-sm text-slate-900">{visit.propertyTitle}</h4>
                </div>

                <p className="text-xs text-slate-600">
                  Client: <strong>{visit.clientName}</strong> ({visit.clientPhone})
                </p>

                <p className="text-xs text-slate-500 flex items-center space-x-1">
                  <MapPin className="w-3.5 h-3.5 text-slate-400" />
                  <span>{visit.location}</span>
                </p>

                {visit.notes && (
                  <p className="text-xs text-slate-500 italic pt-1">{visit.notes}</p>
                )}
              </div>

              <div className="flex items-center space-x-2 self-start md:self-center">
                <button
                  onClick={() => startCall(visit.clientName, visit.clientPhone)}
                  className="flex items-center space-x-1 px-3 py-2 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 rounded-xl text-xs font-semibold"
                >
                  <PhoneCall className="w-3.5 h-3.5" />
                  <span>Call</span>
                </button>
                <button
                  onClick={() => setActiveTab("gps")}
                  className="flex items-center space-x-1 px-3 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-xl text-xs font-semibold"
                >
                  <Navigation className="w-3.5 h-3.5" />
                  <span>GPS Route</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Schedule Visit Modal */}
      {isScheduleVisitModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4">
          <div className="bg-white rounded-2xl shadow-xl border border-slate-200 w-full max-w-lg overflow-hidden">
            <div className="flex items-center justify-between px-6 py-4 bg-slate-900 text-white">
              <h3 className="font-bold text-base">Schedule Site Visit</h3>
              <button
                onClick={() => setIsScheduleVisitModalOpen(false)}
                className="p-1 rounded-lg hover:bg-white/10 text-slate-300"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleScheduleVisit} className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Property Name *
                </label>
                <input
                  type="text"
                  required
                  value={newVisit.propertyTitle}
                  onChange={(e) => setNewVisit({ ...newVisit, propertyTitle: e.target.value })}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:ring-2 focus:ring-purple-500 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Client Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={newVisit.clientName}
                    onChange={(e) => setNewVisit({ ...newVisit, clientName: e.target.value })}
                    placeholder="e.g. Vikram Malhotra"
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:ring-2 focus:ring-purple-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Phone Number *
                  </label>
                  <input
                    type="text"
                    required
                    value={newVisit.clientPhone}
                    onChange={(e) => setNewVisit({ ...newVisit, clientPhone: e.target.value })}
                    placeholder="+91 98765 43210"
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:ring-2 focus:ring-purple-500 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Visit Date</label>
                  <input
                    type="date"
                    value={newVisit.scheduledDate}
                    onChange={(e) => setNewVisit({ ...newVisit, scheduledDate: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:ring-2 focus:ring-purple-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Visit Time</label>
                  <input
                    type="time"
                    value={newVisit.scheduledTime}
                    onChange={(e) => setNewVisit({ ...newVisit, scheduledTime: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:ring-2 focus:ring-purple-500 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Site Location</label>
                <input
                  type="text"
                  value={newVisit.location}
                  onChange={(e) => setNewVisit({ ...newVisit, location: e.target.value })}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:ring-2 focus:ring-purple-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Notes & Objectives</label>
                <textarea
                  rows={2}
                  value={newVisit.notes}
                  onChange={(e) => setNewVisit({ ...newVisit, notes: e.target.value })}
                  placeholder="Specific requirements, plot preferences..."
                  className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:ring-2 focus:ring-purple-500 focus:outline-none"
                />
              </div>

              <div className="flex items-center justify-end space-x-2 pt-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsScheduleVisitModalOpen(false)}
                  className="px-4 py-2 text-xs font-medium text-slate-600 hover:bg-slate-100 rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 text-xs font-semibold bg-purple-600 hover:bg-purple-700 text-white rounded-xl shadow-xs"
                >
                  Confirm & Sync Calendar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
