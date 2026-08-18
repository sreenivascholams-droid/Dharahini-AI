import React, { useState } from "react";
import { useApp } from "../../context/AppContext";
import { IntegrationItem, IntegrationStatus, IntegrationCategory } from "../../types";
import {
  Layers,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  RefreshCw,
  Sliders,
  Play,
  Mail,
  MailCheck,
  MessageSquare,
  Share2,
  Calendar,
  CalendarDays,
  PhoneCall,
  ShieldCheck,
  Copy,
  Check,
  Key,
  Globe,
  ExternalLink,
  Shield,
  Activity,
  Zap,
  Info,
  Clock,
  ArrowRight,
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export const IntegrationHubView: React.FC = () => {
  const {
    integrations,
    toggleIntegration,
    updateIntegrationConfig,
    testIntegrationConnection,
    syncIntegrationNow,
    reconnectIntegration,
  } = useApp();

  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [activeConfigItem, setActiveConfigItem] = useState<IntegrationItem | null>(null);
  const [testingId, setTestingId] = useState<string | null>(null);
  const [syncingId, setSyncingId] = useState<string | null>(null);
  const [testResult, setTestResult] = useState<{ id: string; success: boolean; message: string } | null>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  // Edit config form state
  const [configFormData, setConfigFormData] = useState<Record<string, string | boolean>>({});

  const categories = [
    { id: "all", label: "All Integrations", count: integrations.length },
    { id: "email", label: "Email (Gmail/Outlook)", count: integrations.filter((i) => i.category === "email").length },
    { id: "messaging", label: "WhatsApp Business API", count: integrations.filter((i) => i.category === "messaging").length },
    { id: "calendar", label: "Calendar Sync", count: integrations.filter((i) => i.category === "calendar").length },
    { id: "telephony", label: "VoIP & Calling", count: integrations.filter((i) => i.category === "telephony").length },
    { id: "storage", label: "KYC & Cloud Storage", count: integrations.filter((i) => i.category === "storage").length },
  ];

  const filteredIntegrations = integrations.filter((item) => {
    if (selectedCategory !== "all" && item.category !== selectedCategory) return false;
    return true;
  });

  const connectedCount = integrations.filter((i) => i.status === "connected").length;
  const actionRequiredCount = integrations.filter((i) => i.status === "action_required").length;
  const disconnectedCount = integrations.filter((i) => i.status === "disconnected").length;

  const handleOpenConfig = (item: IntegrationItem) => {
    setActiveConfigItem(item);
    setConfigFormData({ ...item.config });
    setTestResult(null);
  };

  const handleCloseConfig = () => {
    setActiveConfigItem(null);
    setTestResult(null);
  };

  const handleSaveConfig = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeConfigItem) return;
    updateIntegrationConfig(activeConfigItem.id, configFormData);
    setActiveConfigItem(null);
  };

  const handleTestConnection = async (id: string) => {
    setTestingId(id);
    setTestResult(null);
    try {
      const res = await testIntegrationConnection(id);
      setTestResult({ id, success: res.success, message: res.message });
    } catch (err: any) {
      setTestResult({ id, success: false, message: err?.message || "Connection failed." });
    } finally {
      setTestingId(null);
    }
  };

  const handleSyncNow = async (id: string) => {
    setSyncingId(id);
    await syncIntegrationNow(id);
    setSyncingId(null);
  };

  const handleCopy = (text: string, keyName: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(keyName);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const getIntegrationIcon = (iconName: string) => {
    switch (iconName) {
      case "Mail":
        return <Mail className="w-5 h-5 text-red-400" />;
      case "MailCheck":
        return <MailCheck className="w-5 h-5 text-blue-400" />;
      case "MessageSquare":
        return <MessageSquare className="w-5 h-5 text-emerald-400" />;
      case "Share2":
        return <Share2 className="w-5 h-5 text-purple-400" />;
      case "Calendar":
        return <Calendar className="w-5 h-5 text-amber-400" />;
      case "CalendarDays":
        return <CalendarDays className="w-5 h-5 text-cyan-400" />;
      case "PhoneCall":
        return <PhoneCall className="w-5 h-5 text-indigo-400" />;
      case "ShieldCheck":
        return <ShieldCheck className="w-5 h-5 text-teal-400" />;
      default:
        return <Globe className="w-5 h-5 text-cyan-400" />;
    }
  };

  const renderStatusBadge = (status: IntegrationStatus) => {
    switch (status) {
      case "connected":
        return (
          <span className="flex items-center space-x-1.5 px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 shadow-[0_0_10px_rgba(16,185,129,0.2)]">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>Connected</span>
          </span>
        );
      case "action_required":
        return (
          <span className="flex items-center space-x-1.5 px-3 py-1 rounded-full text-xs font-bold bg-amber-500/10 text-amber-300 border border-amber-500/30 shadow-[0_0_10px_rgba(245,158,11,0.2)]">
            <AlertTriangle className="w-3.5 h-3.5 text-amber-400" />
            <span>Action Required</span>
          </span>
        );
      case "testing":
        return (
          <span className="flex items-center space-x-1.5 px-3 py-1 rounded-full text-xs font-bold bg-cyan-500/10 text-cyan-300 border border-cyan-500/30">
            <RefreshCw className="w-3.5 h-3.5 text-cyan-400 animate-spin" />
            <span>Testing...</span>
          </span>
        );
      case "disconnected":
      default:
        return (
          <span className="flex items-center space-x-1.5 px-3 py-1 rounded-full text-xs font-bold bg-slate-800/80 text-slate-400 border border-slate-700">
            <XCircle className="w-3.5 h-3.5 text-slate-500" />
            <span>Disconnected</span>
          </span>
        );
    }
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12" id="integration-hub-root">
      {/* Top Banner */}
      <div className="bg-slate-900/60 backdrop-blur-md p-6 rounded-3xl border border-slate-800/60 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center space-x-2">
            <div className="p-2 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 shadow-[0_0_12px_rgba(6,182,212,0.3)]">
              <Layers className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white">Centralized Integration Hub</h2>
              <p className="text-xs text-slate-400">
                Connect and synchronize Email, WhatsApp Business API, Calendar sync, Cloud Telephony, and KYC services.
              </p>
            </div>
          </div>
        </div>

        {/* Global Connection Health Summary Chips */}
        <div className="flex items-center flex-wrap gap-2 self-start md:self-auto">
          <div className="px-3.5 py-1.5 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-xs font-semibold text-emerald-300 flex items-center space-x-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-400" />
            <span>{connectedCount} Connected</span>
          </div>
          {actionRequiredCount > 0 && (
            <div className="px-3.5 py-1.5 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-xs font-semibold text-amber-300 flex items-center space-x-1.5">
              <AlertTriangle className="w-3.5 h-3.5 text-amber-400" />
              <span>{actionRequiredCount} Action Required</span>
            </div>
          )}
          <div className="px-3.5 py-1.5 rounded-2xl bg-slate-950 border border-slate-800 text-xs font-semibold text-slate-400">
            {disconnectedCount} Inactive
          </div>
        </div>
      </div>

      {/* Category Filter Chips */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-thin">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setSelectedCategory(cat.id)}
            className={`px-4 py-2 rounded-2xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer flex items-center space-x-2 ${
              selectedCategory === cat.id
                ? "bg-gradient-to-r from-cyan-500 to-indigo-600 text-white shadow-[0_0_15px_rgba(6,182,212,0.3)]"
                : "bg-slate-900/60 text-slate-400 border border-slate-800/80 hover:text-white hover:border-slate-700"
            }`}
          >
            <span>{cat.label}</span>
            <span
              className={`px-1.5 py-0.2 rounded-full text-[10px] ${
                selectedCategory === cat.id ? "bg-white/20 text-white" : "bg-slate-800 text-slate-400"
              }`}
            >
              {cat.count}
            </span>
          </button>
        ))}
      </div>

      {/* Main Integrations Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredIntegrations.map((item) => (
          <div
            key={item.id}
            className={`bg-slate-900/60 backdrop-blur-md rounded-3xl border p-5 shadow-lg flex flex-col justify-between space-y-4 transition-all ${
              item.status === "action_required"
                ? "border-amber-500/40 shadow-[0_0_15px_rgba(245,158,11,0.15)]"
                : item.status === "connected"
                ? "border-slate-800/70 hover:border-cyan-500/40"
                : "border-slate-800/40 opacity-80"
            }`}
          >
            {/* Header: Icon, Name, Provider, Toggle Switch */}
            <div className="space-y-3">
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center space-x-3">
                  <div className="p-3 rounded-2xl bg-slate-950 border border-slate-800 shadow-inner">
                    {getIntegrationIcon(item.iconName)}
                  </div>
                  <div>
                    <h3 className="font-bold text-sm text-white leading-tight">{item.name}</h3>
                    <p className="text-[11px] text-slate-400 mt-0.5 capitalize">{item.category} Sync</p>
                  </div>
                </div>

                {/* 1-Click Active Toggle */}
                <label className="relative inline-flex items-center cursor-pointer shrink-0 mt-1">
                  <input
                    type="checkbox"
                    checked={item.enabled}
                    onChange={() => toggleIntegration(item.id)}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-slate-950 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-cyan-500 border border-slate-800"></div>
                </label>
              </div>

              {/* Status Badge and Status Text */}
              <div className="flex items-center justify-between pt-1">
                {renderStatusBadge(item.status)}
                <span className="text-[10px] text-slate-400 flex items-center space-x-1">
                  <Clock className="w-3 h-3" />
                  <span>{item.lastSyncedAt || "Not synced"}</span>
                </span>
              </div>

              {/* Description */}
              <p className="text-xs text-slate-300 leading-relaxed min-h-[36px]">
                {item.description}
              </p>

              {/* Status Alert if Action Required */}
              {item.status === "action_required" && (
                <div className="p-3 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-amber-200 text-xs space-y-1.5">
                  <div className="flex items-center space-x-1.5 font-bold text-amber-300">
                    <AlertTriangle className="w-4 h-4" />
                    <span>Attention Required</span>
                  </div>
                  <p className="text-[11px] text-amber-200/90">{item.statusMessage}</p>
                  <button
                    onClick={() => reconnectIntegration(item.id)}
                    className="w-full mt-1 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold transition-colors cursor-pointer shadow-xs"
                  >
                    Re-authenticate & Fix Scope
                  </button>
                </div>
              )}

              {/* Connected Account Details */}
              {item.connectedAccount && item.status === "connected" && (
                <div className="p-2.5 rounded-2xl bg-slate-950/80 border border-slate-800 text-[11px] flex items-center justify-between">
                  <span className="text-slate-400">Account:</span>
                  <span className="font-semibold text-cyan-300 truncate max-w-[190px]">
                    {item.connectedAccount}
                  </span>
                </div>
              )}
            </div>

            {/* Actions Bar */}
            <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between gap-2">
              <div className="flex items-center space-x-1.5">
                {/* Ping / Test button */}
                <button
                  onClick={() => handleTestConnection(item.id)}
                  disabled={testingId === item.id || !item.enabled}
                  className="px-2.5 py-1.5 rounded-xl bg-slate-950 hover:bg-slate-800 text-slate-300 border border-slate-800 text-xs font-semibold flex items-center space-x-1 transition-colors disabled:opacity-40 cursor-pointer"
                  title="Ping Connection"
                >
                  <Activity className={`w-3.5 h-3.5 ${testingId === item.id ? "animate-spin text-cyan-400" : "text-cyan-400"}`} />
                  <span>{testingId === item.id ? "Pinging..." : "Test"}</span>
                </button>

                {/* Sync Now button */}
                <button
                  onClick={() => handleSyncNow(item.id)}
                  disabled={syncingId === item.id || !item.enabled}
                  className="px-2.5 py-1.5 rounded-xl bg-slate-950 hover:bg-slate-800 text-slate-300 border border-slate-800 text-xs font-semibold flex items-center space-x-1 transition-colors disabled:opacity-40 cursor-pointer"
                  title="Manual Force Sync"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${syncingId === item.id ? "animate-spin text-emerald-400" : "text-emerald-400"}`} />
                  <span>{syncingId === item.id ? "Syncing..." : "Sync"}</span>
                </button>
              </div>

              {/* Configure Button */}
              <button
                onClick={() => handleOpenConfig(item)}
                className="px-3.5 py-1.5 rounded-xl bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 text-xs font-bold transition-all flex items-center space-x-1 cursor-pointer"
              >
                <Sliders className="w-3.5 h-3.5" />
                <span>Configure</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Global Webhook Callback Helper Card */}
      <div className="bg-slate-900/60 backdrop-blur-md rounded-3xl border border-slate-800/60 p-6 shadow-xl space-y-4">
        <div className="flex items-center space-x-2 border-b border-slate-800 pb-3">
          <Globe className="w-4 h-4 text-cyan-400" />
          <h3 className="font-bold text-white text-sm">Enterprise Webhook Endpoints & Security Callbacks</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-200">WhatsApp Business Webhook URL</span>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 font-bold">
                HTTPS Port 443
              </span>
            </div>
            <div className="flex items-center justify-between bg-slate-900 p-2.5 rounded-xl border border-slate-800 text-xs text-cyan-300 font-mono">
              <span className="truncate pr-2">
                https://ais-dev-57crimqlezut7zhghnvx4w-754609412784.asia-east1.run.app/api/webhooks/whatsapp
              </span>
              <button
                onClick={() =>
                  handleCopy(
                    "https://ais-dev-57crimqlezut7zhghnvx4w-754609412784.asia-east1.run.app/api/webhooks/whatsapp",
                    "webhook-url"
                  )
                }
                className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 shrink-0 cursor-pointer"
                title="Copy URL"
              >
                {copiedKey === "webhook-url" ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              </button>
            </div>
            <p className="text-[11px] text-slate-400">
              Paste this in Meta for Developers &gt; WhatsApp &gt; Configuration &gt; Callback URL.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-200">Webhook Verification Token</span>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 font-bold">
                SHA-256
              </span>
            </div>
            <div className="flex items-center justify-between bg-slate-900 p-2.5 rounded-xl border border-slate-800 text-xs text-indigo-300 font-mono">
              <span className="truncate pr-2">dharshini_waba_secure_verify_token_2026</span>
              <button
                onClick={() => handleCopy("dharshini_waba_secure_verify_token_2026", "verify-token")}
                className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 shrink-0 cursor-pointer"
                title="Copy Token"
              >
                {copiedKey === "verify-token" ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              </button>
            </div>
            <p className="text-[11px] text-slate-400">
              Matches your Meta webhook subscription handshake challenge.
            </p>
          </div>
        </div>
      </div>

      {/* Configuration Drawer / Modal */}
      {activeConfigItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4">
          <div className="bg-slate-900 rounded-3xl shadow-2xl border border-slate-800 w-full max-w-2xl max-h-[90vh] flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-200">
            {/* Modal Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-slate-950/60">
              <div className="flex items-center space-x-3">
                <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800">
                  {getIntegrationIcon(activeConfigItem.iconName)}
                </div>
                <div>
                  <h3 className="font-bold text-base text-white">{activeConfigItem.name}</h3>
                  <p className="text-xs text-slate-400">Configure parameters, scopes, tokens & automation flags</p>
                </div>
              </div>
              <button
                onClick={handleCloseConfig}
                className="p-1.5 rounded-xl hover:bg-white/10 text-slate-400 hover:text-white cursor-pointer"
              >
                ✕
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 overflow-y-auto space-y-6 flex-1 scrollbar-thin">
              {/* Test Connection Banner if tested */}
              {testResult && testResult.id === activeConfigItem.id && (
                <div
                  className={`p-4 rounded-2xl border text-xs flex items-start space-x-2.5 ${
                    testResult.success
                      ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-200"
                      : "bg-rose-500/10 border-rose-500/30 text-rose-200"
                  }`}
                >
                  {testResult.success ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  ) : (
                    <XCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                  )}
                  <div>
                    <span className="font-bold block">{testResult.success ? "Test Passed" : "Test Failed"}</span>
                    <span>{testResult.message}</span>
                  </div>
                </div>
              )}

              <form onSubmit={handleSaveConfig} id="integration-config-form" className="space-y-4">
                {activeConfigItem.fields.map((field) => (
                  <div key={field.key} className="space-y-1.5">
                    {field.type === "checkbox" ? (
                      <label className="flex items-center justify-between p-3 rounded-2xl bg-slate-950 border border-slate-800 cursor-pointer">
                        <div>
                          <span className="text-xs font-bold text-white block">{field.label}</span>
                          {field.description && (
                            <span className="text-[11px] text-slate-400">{field.description}</span>
                          )}
                        </div>
                        <input
                          type="checkbox"
                          checked={Boolean(configFormData[field.key])}
                          onChange={(e) =>
                            setConfigFormData({ ...configFormData, [field.key]: e.target.checked })
                          }
                          className="w-4 h-4 accent-cyan-400 rounded"
                        />
                      </label>
                    ) : field.type === "select" ? (
                      <div>
                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
                          {field.label} {field.required && "*"}
                        </label>
                        <select
                          value={String(configFormData[field.key] || "")}
                          onChange={(e) =>
                            setConfigFormData({ ...configFormData, [field.key]: e.target.value })
                          }
                          className="w-full px-3.5 py-2.5 text-xs bg-slate-950 rounded-xl border border-slate-800 text-white focus:outline-none focus:border-cyan-500"
                        >
                          {field.options?.map((opt) => (
                            <option key={opt} value={opt}>
                              {opt}
                            </option>
                          ))}
                        </select>
                        {field.description && (
                          <p className="text-[10px] text-slate-500 mt-1">{field.description}</p>
                        )}
                      </div>
                    ) : (
                      <div>
                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
                          {field.label} {field.required && "*"}
                        </label>
                        <input
                          type={field.type}
                          required={field.required}
                          placeholder={field.placeholder}
                          value={String(configFormData[field.key] || "")}
                          onChange={(e) =>
                            setConfigFormData({ ...configFormData, [field.key]: e.target.value })
                          }
                          className="w-full px-3.5 py-2.5 text-xs bg-slate-950 rounded-xl border border-slate-800 text-white focus:outline-none focus:border-cyan-500 font-mono"
                        />
                        {field.description && (
                          <p className="text-[10px] text-slate-500 mt-1">{field.description}</p>
                        )}
                      </div>
                    )}
                  </div>
                ))}
              </form>

              {/* Sync Event History Logs */}
              {activeConfigItem.logs && activeConfigItem.logs.length > 0 && (
                <div className="space-y-2 pt-4 border-t border-slate-800">
                  <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
                    Recent Integration Audit Logs
                  </span>
                  <div className="space-y-2 max-h-40 overflow-y-auto scrollbar-thin">
                    {activeConfigItem.logs.map((log) => (
                      <div
                        key={log.id}
                        className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs space-y-1"
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-slate-200">{log.event}</span>
                          <span className="text-[10px] text-slate-500">{log.timestamp}</span>
                        </div>
                        <p className="text-[11px] text-slate-400">{log.details}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Modal Footer */}
            <div className="flex items-center justify-between px-6 py-4 border-t border-slate-800 bg-slate-950/80">
              <button
                type="button"
                onClick={() => handleTestConnection(activeConfigItem.id)}
                disabled={testingId === activeConfigItem.id}
                className="flex items-center space-x-1.5 px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-800 text-xs font-semibold transition-colors cursor-pointer"
              >
                <Activity className={`w-3.5 h-3.5 text-cyan-400 ${testingId === activeConfigItem.id ? "animate-spin" : ""}`} />
                <span>{testingId === activeConfigItem.id ? "Testing Handshake..." : "Test Connection"}</span>
              </button>

              <div className="flex items-center space-x-2">
                <button
                  type="button"
                  onClick={handleCloseConfig}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-400 hover:bg-slate-800 transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  form="integration-config-form"
                  className="px-5 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-white text-xs font-bold shadow-[0_0_15px_rgba(6,182,212,0.3)] transition-all cursor-pointer"
                >
                  Save Configuration
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
