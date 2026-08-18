import React, { useState } from "react";
import { useApp } from "../../context/AppContext";
import { EmailMessage } from "../../types";
import {
  Mail,
  Send,
  Star,
  Trash2,
  Search,
  Plus,
  Paperclip,
  CheckCircle2,
  Sparkles,
  Inbox,
  SendHorizontal,
  Archive,
  RefreshCw,
  X,
  FileText,
  User,
} from "lucide-react";

export const EmailModuleView: React.FC = () => {
  const { emails, sendEmail, toggleStarEmail, markEmailAsRead } = useApp();

  const [activeFolder, setActiveFolder] = useState<"inbox" | "sent" | "starred" | "templates">("inbox");
  const [selectedEmailId, setSelectedEmailId] = useState<string>(emails[0]?.id || "");
  const [searchQuery, setSearchQuery] = useState("");
  const [isComposeOpen, setIsComposeOpen] = useState(false);

  // Compose State
  const [composeTo, setComposeTo] = useState("");
  const [composeSubject, setComposeSubject] = useState("");
  const [composeBody, setComposeBody] = useState("");
  const [isGeneratingAI, setIsGeneratingAI] = useState(false);

  const selectedEmail = emails.find((e) => e.id === selectedEmailId) || emails[0];

  const filteredEmails = emails.filter((e) => {
    if (activeFolder === "starred" && !e.starred) return false;
    if (activeFolder === "sent" && e.direction !== "outgoing") return false;
    if (activeFolder === "inbox" && e.direction === "outgoing") return false;

    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      return (
        e.subject.toLowerCase().includes(q) ||
        e.senderName.toLowerCase().includes(q) ||
        e.body.toLowerCase().includes(q)
      );
    }
    return true;
  });

  const handleSelectEmail = (id: string) => {
    setSelectedEmailId(id);
    markEmailAsRead(id);
  };

  const handleSendEmail = (e: React.FormEvent) => {
    e.preventDefault();
    if (!composeTo || !composeSubject) return;

    sendEmail(composeTo, composeSubject, composeBody);
    setComposeTo("");
    setComposeSubject("");
    setComposeBody("");
    setIsComposeOpen(false);
  };

  const generateAIEmailDraft = (templateType: string) => {
    setIsGeneratingAI(true);
    setTimeout(() => {
      if (templateType === "insurance_quote") {
        setComposeSubject("Exclusive Health Shield Pro Quotation - ₹10 Lakhs Coverage");
        setComposeBody(
          `Dear Client,\n\nThank you for choosing Dharshini Financial Services. As discussed, please find attached the proposal for Health Shield Pro with ₹10,00,000 Sum Insured covering 14,000+ cashless hospitals.\n\nAnnual Premium: ₹18,500\nNo Claim Bonus: 20% guaranteed per claim-free year\nTax Benefit: Under Section 80D up to ₹25,000.\n\nTo activate your policy before renewal lapse, simply reply to this email or reach us on WhatsApp.\n\nWarm regards,\nSreenivas Rao\nDharshini Financial & Insurance Services`
        );
      } else if (templateType === "loan_sanction") {
        setComposeSubject("Pre-Approved Home Loan Offer - 8.40% Special Rate");
        setComposeBody(
          `Dear Valued Customer,\n\nWe are pleased to inform you that your Home Loan application for ₹45,00,000 has received in-principle sanction from HDFC Bank at an attractive ROI of 8.40% per annum.\n\nTenor: 20 Years\nEstimated EMI: ₹38,771 / month\n\nPlease submit your KYC and property document copy to complete instant disbursement.\n\nBest regards,\nDharshini Business Copilot`
        );
      } else {
        setComposeSubject("Site Visit Confirmation - Green Valley Heights");
        setComposeBody(
          `Hi Rajesh,\n\nConfirming our scheduled luxury 3BHK villa site visit at Green Valley Heights, Jubilee Hills for tomorrow at 4:30 PM.\n\nOur property consultant will meet you at the site gate. GPS Location coordinates have been sent to your registered WhatsApp number.\n\nLooking forward to seeing you,\nDharshini Real Estate Hub`
        );
      }
      setIsGeneratingAI(false);
    }, 600);
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12" id="email-module-root">
      {/* Header */}
      <div className="bg-slate-900/60 backdrop-blur-md p-5 rounded-3xl border border-slate-800/50 shadow-lg flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <Mail className="w-5 h-5 text-cyan-400" />
            <h2 className="text-xl font-bold text-white">Email Automation Hub</h2>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Real-time client correspondence, smart quotes, automated renewals & AI draft generator
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            onClick={() => setIsComposeOpen(true)}
            className="flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-white text-xs font-semibold shadow-[0_0_15px_rgba(6,182,212,0.3)] transition-all cursor-pointer"
            id="btn-compose-email"
          >
            <Plus className="w-4 h-4" />
            <span>Compose Email</span>
          </button>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 min-h-[600px]">
        {/* Sidebar Folders (3 cols) */}
        <div className="lg:col-span-3 bg-slate-900/60 backdrop-blur-md rounded-3xl border border-slate-800/50 p-4 flex flex-col justify-between shadow-lg space-y-4">
          <div className="space-y-1">
            <button
              onClick={() => setActiveFolder("inbox")}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-2xl text-xs font-medium transition-all ${
                activeFolder === "inbox"
                  ? "bg-cyan-500/15 text-cyan-400 border border-cyan-500/30 font-semibold shadow-[0_0_10px_rgba(34,211,238,0.2)]"
                  : "text-slate-400 hover:text-white hover:bg-slate-800/50"
              }`}
            >
              <div className="flex items-center space-x-2.5">
                <Inbox className="w-4 h-4" />
                <span>Inbox</span>
              </div>
              <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-slate-800 text-slate-300">
                {emails.filter((e) => e.direction === "incoming").length}
              </span>
            </button>

            <button
              onClick={() => setActiveFolder("sent")}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-2xl text-xs font-medium transition-all ${
                activeFolder === "sent"
                  ? "bg-cyan-500/15 text-cyan-400 border border-cyan-500/30 font-semibold shadow-[0_0_10px_rgba(34,211,238,0.2)]"
                  : "text-slate-400 hover:text-white hover:bg-slate-800/50"
              }`}
            >
              <div className="flex items-center space-x-2.5">
                <SendHorizontal className="w-4 h-4" />
                <span>Sent Quotes</span>
              </div>
              <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-slate-800 text-slate-300">
                {emails.filter((e) => e.direction === "outgoing").length}
              </span>
            </button>

            <button
              onClick={() => setActiveFolder("starred")}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-2xl text-xs font-medium transition-all ${
                activeFolder === "starred"
                  ? "bg-cyan-500/15 text-cyan-400 border border-cyan-500/30 font-semibold shadow-[0_0_10px_rgba(34,211,238,0.2)]"
                  : "text-slate-400 hover:text-white hover:bg-slate-800/50"
              }`}
            >
              <div className="flex items-center space-x-2.5">
                <Star className="w-4 h-4 text-amber-400" />
                <span>Important / Starred</span>
              </div>
              <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30">
                {emails.filter((e) => e.starred).length}
              </span>
            </button>
          </div>

          {/* Quick AI Templates Box */}
          <div className="bg-slate-950/60 p-3.5 rounded-2xl border border-slate-800/80 space-y-2.5">
            <div className="flex items-center gap-1.5 text-xs font-bold text-cyan-400">
              <Sparkles className="w-3.5 h-3.5" />
              <span>1-Click AI Templates</span>
            </div>
            <div className="space-y-1.5">
              <button
                onClick={() => {
                  setIsComposeOpen(true);
                  generateAIEmailDraft("insurance_quote");
                }}
                className="w-full text-left text-[11px] p-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-cyan-300 transition-colors flex items-center justify-between cursor-pointer"
              >
                <span>Health Quote Proposal</span>
                <span className="text-[10px] text-cyan-400 font-mono">⚡ Auto</span>
              </button>
              <button
                onClick={() => {
                  setIsComposeOpen(true);
                  generateAIEmailDraft("loan_sanction");
                }}
                className="w-full text-left text-[11px] p-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-cyan-300 transition-colors flex items-center justify-between cursor-pointer"
              >
                <span>Loan Sanction Letter</span>
                <span className="text-[10px] text-cyan-400 font-mono">⚡ Auto</span>
              </button>
              <button
                onClick={() => {
                  setIsComposeOpen(true);
                  generateAIEmailDraft("site_visit");
                }}
                className="w-full text-left text-[11px] p-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-cyan-300 transition-colors flex items-center justify-between cursor-pointer"
              >
                <span>Site Visit Confirmation</span>
                <span className="text-[10px] text-cyan-400 font-mono">⚡ Auto</span>
              </button>
            </div>
          </div>
        </div>

        {/* Email List (4 cols) */}
        <div className="lg:col-span-4 bg-slate-900/60 backdrop-blur-md rounded-3xl border border-slate-800/50 p-4 flex flex-col shadow-lg space-y-3">
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search subject, client, notes..."
              className="w-full pl-9 pr-3 py-2 text-xs bg-slate-950/70 text-white rounded-xl border border-slate-800 focus:outline-none focus:border-cyan-500 placeholder-slate-500"
            />
          </div>

          {/* Email Items List */}
          <div className="flex-1 overflow-y-auto space-y-2 pr-1 max-h-[500px]">
            {filteredEmails.length === 0 ? (
              <div className="p-8 text-center text-slate-500 text-xs">No emails found</div>
            ) : (
              filteredEmails.map((email) => (
                <div
                  key={email.id}
                  onClick={() => handleSelectEmail(email.id)}
                  className={`p-3.5 rounded-2xl border transition-all cursor-pointer ${
                    selectedEmail?.id === email.id
                      ? "bg-cyan-500/10 border-cyan-500/40 shadow-[0_0_10px_rgba(34,211,238,0.15)]"
                      : !email.read
                      ? "bg-slate-800/60 border-slate-700/80"
                      : "bg-slate-950/40 border-slate-800/40 hover:bg-slate-800/40"
                  }`}
                >
                  <div className="flex items-center justify-between text-[11px] text-slate-400">
                    <div className="flex items-center space-x-1.5 font-semibold text-white">
                      <span>{email.senderName}</span>
                      {!email.read && (
                        <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse"></span>
                      )}
                    </div>
                    <span>{email.date}</span>
                  </div>
                  <h4 className="text-xs font-semibold text-slate-200 mt-1 truncate">
                    {email.subject}
                  </h4>
                  <p className="text-[11px] text-slate-400 mt-0.5 line-clamp-2 leading-relaxed">
                    {email.body}
                  </p>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Email Reading Pane (5 cols) */}
        <div className="lg:col-span-5 bg-slate-900/60 backdrop-blur-md rounded-3xl border border-slate-800/50 p-6 flex flex-col justify-between shadow-lg">
          {selectedEmail ? (
            <div className="space-y-4">
              <div className="flex items-start justify-between border-b border-slate-800 pb-4">
                <div>
                  <h3 className="text-base font-bold text-white">{selectedEmail.subject}</h3>
                  <div className="flex items-center gap-2 mt-1 text-xs text-slate-400">
                    <span className="text-cyan-400 font-medium">{selectedEmail.senderName}</span>
                    <span>•</span>
                    <span>{selectedEmail.senderEmail}</span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => toggleStarEmail(selectedEmail.id)}
                    className="p-2 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-slate-300 transition-colors"
                  >
                    <Star
                      className={`w-4 h-4 ${
                        selectedEmail.starred ? "text-amber-400 fill-amber-400" : "text-slate-400"
                      }`}
                    />
                  </button>
                </div>
              </div>

              {/* Email Content Body */}
              <div className="p-4 rounded-2xl bg-slate-950/60 border border-slate-800 text-xs text-slate-300 whitespace-pre-wrap leading-relaxed max-h-[340px] overflow-y-auto">
                {selectedEmail.body}
              </div>

              {/* Attachments if any */}
              {selectedEmail.hasAttachment && (
                <div className="p-3 rounded-2xl bg-slate-950/40 border border-slate-800 flex items-center justify-between">
                  <div className="flex items-center space-x-2 text-xs text-slate-300">
                    <Paperclip className="w-4 h-4 text-cyan-400" />
                    <span>Insurance_Proposal_Health_Shield.pdf</span>
                  </div>
                  <span className="text-[10px] text-slate-400">1.4 MB</span>
                </div>
              )}

              {/* Quick Reply Box */}
              <div className="pt-2">
                <button
                  onClick={() => {
                    setComposeTo(selectedEmail.senderEmail);
                    setComposeSubject(`Re: ${selectedEmail.subject}`);
                    setIsComposeOpen(true);
                  }}
                  className="w-full py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-semibold border border-slate-700 transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Quick Reply to {selectedEmail.senderName}</span>
                </button>
              </div>
            </div>
          ) : (
            <div className="h-full flex items-center justify-center text-slate-500 text-xs">
              Select an email from the list to view
            </div>
          )}
        </div>
      </div>

      {/* Compose Email Modal */}
      {isComposeOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="bg-slate-900 border border-slate-700/80 rounded-3xl p-6 max-w-xl w-full text-slate-200 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center space-x-2">
                <Mail className="w-5 h-5 text-cyan-400" />
                <h3 className="font-bold text-white text-base">Compose Client Email</h3>
              </div>
              <button
                onClick={() => setIsComposeOpen(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSendEmail} className="space-y-3.5">
              <div>
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
                  To (Recipient Email)
                </label>
                <input
                  type="email"
                  required
                  value={composeTo}
                  onChange={(e) => setComposeTo(e.target.value)}
                  placeholder="rajesh.kumar@example.com"
                  className="w-full px-3.5 py-2 text-xs bg-slate-950 rounded-xl border border-slate-800 text-white focus:outline-none focus:border-cyan-500"
                />
              </div>

              <div>
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
                  Subject Line
                </label>
                <input
                  type="text"
                  required
                  value={composeSubject}
                  onChange={(e) => setComposeSubject(e.target.value)}
                  placeholder="Health Insurance Renewal Notice - Policy #POL-10492"
                  className="w-full px-3.5 py-2 text-xs bg-slate-950 rounded-xl border border-slate-800 text-white focus:outline-none focus:border-cyan-500"
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                    Message Body
                  </label>
                  <button
                    type="button"
                    onClick={() => generateAIEmailDraft("insurance_quote")}
                    disabled={isGeneratingAI}
                    className="text-[10px] text-cyan-400 hover:text-cyan-300 font-semibold flex items-center gap-1"
                  >
                    <Sparkles className="w-3 h-3" />
                    <span>Auto-Draft with Dharshini AI</span>
                  </button>
                </div>
                <textarea
                  required
                  rows={8}
                  value={composeBody}
                  onChange={(e) => setComposeBody(e.target.value)}
                  placeholder="Type your message or use Dharshini AI quick-draft templates..."
                  className="w-full px-3.5 py-2 text-xs bg-slate-950 rounded-xl border border-slate-800 text-white focus:outline-none focus:border-cyan-500 leading-relaxed font-sans"
                />
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-slate-800">
                <div className="flex items-center space-x-2">
                  <button
                    type="button"
                    className="p-2 rounded-xl bg-slate-800 text-slate-300 hover:text-white text-xs flex items-center gap-1.5"
                  >
                    <Paperclip className="w-3.5 h-3.5 text-cyan-400" />
                    <span>Attach Proposal PDF</span>
                  </button>
                </div>

                <div className="flex items-center space-x-2">
                  <button
                    type="button"
                    onClick={() => setIsComposeOpen(false)}
                    className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 hover:bg-slate-700 text-xs font-semibold"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-white text-xs font-semibold shadow-[0_0_15px_rgba(6,182,212,0.3)] flex items-center gap-1.5 cursor-pointer"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Send Email</span>
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
