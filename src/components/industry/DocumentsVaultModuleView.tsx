import React, { useState } from "react";
import { useApp } from "../../context/AppContext";
import { VaultDocument } from "../../types";
import {
  FileText,
  Upload,
  Search,
  Filter,
  Download,
  Share2,
  Lock,
  Sparkles,
  Shield,
  FileCheck,
  Building,
  User,
  Calendar,
  Eye,
  Plus,
  Trash2,
  MessageCircle,
} from "lucide-react";

export const DocumentsVaultModuleView: React.FC = () => {
  const { vaultDocuments, addDocument, setActiveTab } = useApp();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [isUploadOpen, setIsUploadOpen] = useState(false);

  // Upload Form
  const [docTitle, setDocTitle] = useState("");
  const [docCategory, setDocCategory] = useState<VaultDocument["category"]>("Insurance Policy");
  const [clientName, setClientName] = useState("");
  const [fileSize, setFileSize] = useState("2.4 MB");

  const categories = ["all", "Insurance Policy", "Loan Agreement", "Property Deed", "KYC", "ITR / Salary Slip", "Tax Certificate"];

  const filteredDocs = vaultDocuments.filter((doc) => {
    if (selectedCategory !== "all" && doc.category !== selectedCategory) return false;
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      return (
        doc.name.toLowerCase().includes(q) ||
        doc.category.toLowerCase().includes(q)
      );
    }
    return true;
  });

  const handleUpload = (e: React.FormEvent) => {
    e.preventDefault();
    if (!docTitle) return;

    addDocument({
      name: docTitle.endsWith(".pdf") ? docTitle : `${docTitle}.pdf`,
      category: docCategory,
      size: fileSize,
      fileType: "PDF",
      verified: true,
    });

    setDocTitle("");
    setIsUploadOpen(false);
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12" id="document-vault-root">
      {/* Header */}
      <div className="bg-slate-900/60 backdrop-blur-md p-5 rounded-3xl border border-slate-800/50 shadow-lg flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <Lock className="w-5 h-5 text-cyan-400" />
            <h2 className="text-xl font-bold text-white">Document Vault & Encrypted Storage</h2>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            256-bit AES encrypted client KYC, policy bonds, loan sanction letters & title deeds
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsUploadOpen(true)}
            className="flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-white text-xs font-semibold shadow-[0_0_15px_rgba(6,182,212,0.3)] transition-all cursor-pointer"
          >
            <Upload className="w-4 h-4" />
            <span>Upload Document</span>
          </button>
        </div>
      </div>

      {/* Security & Storage Overview */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-slate-900/60 backdrop-blur-md p-4 rounded-3xl border border-slate-800/50 shadow-lg">
          <p className="text-xs font-semibold text-slate-400">Total Encrypted Files</p>
          <div className="mt-2 flex items-baseline justify-between">
            <span className="text-2xl font-bold text-white">{vaultDocuments.length} Documents</span>
            <span className="text-xs font-bold text-cyan-400">12.8 MB</span>
          </div>
        </div>

        <div className="bg-slate-900/60 backdrop-blur-md p-4 rounded-3xl border border-slate-800/50 shadow-lg">
          <p className="text-xs font-semibold text-slate-400">KYC Verified Rate</p>
          <div className="mt-2 flex items-baseline justify-between">
            <span className="text-2xl font-bold text-emerald-400">100% Secure</span>
            <span className="text-xs font-bold text-slate-400">Aadhaar / PAN</span>
          </div>
        </div>

        <div className="bg-slate-900/60 backdrop-blur-md p-4 rounded-3xl border border-slate-800/50 shadow-lg">
          <p className="text-xs font-semibold text-slate-400">Instant WhatsApp Share</p>
          <div className="mt-2 flex items-baseline justify-between">
            <span className="text-2xl font-bold text-cyan-400">1-Tap Ready</span>
            <span className="text-xs font-bold text-slate-400">Signed PDF</span>
          </div>
        </div>

        <div className="bg-slate-900/60 backdrop-blur-md p-4 rounded-3xl border border-slate-800/50 shadow-lg">
          <p className="text-xs font-semibold text-slate-400">OCR AI Extraction</p>
          <div className="mt-2 flex items-baseline justify-between">
            <span className="text-2xl font-bold text-indigo-400">Active</span>
            <span className="text-xs font-bold text-cyan-400">Auto Autofill</span>
          </div>
        </div>
      </div>

      {/* Controls & Categories */}
      <div className="flex flex-col sm:flex-row gap-3 items-center justify-between">
        <div className="relative w-full sm:w-80">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search documents by client, type or title..."
            className="w-full pl-9 pr-3 py-2 text-xs bg-slate-950/70 text-white rounded-xl border border-slate-800 focus:outline-none focus:border-cyan-500 placeholder-slate-500"
          />
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-1.5 text-xs font-semibold rounded-xl capitalize transition-all whitespace-nowrap ${
                selectedCategory === cat
                  ? "bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 shadow-[0_0_10px_rgba(6,182,212,0.2)]"
                  : "text-slate-400 hover:text-white bg-slate-900/60 border border-slate-800"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Documents Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredDocs.map((doc) => (
          <div
            key={doc.id}
            className="bg-slate-900/60 backdrop-blur-md rounded-3xl border border-slate-800/50 p-5 flex flex-col justify-between shadow-lg hover:border-cyan-500/30 transition-all group"
          >
            <div>
              <div className="flex items-start justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-2xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 flex items-center justify-center">
                    <FileText className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-slate-800 text-slate-300">
                      {doc.category}
                    </span>
                    <h4 className="text-xs font-bold text-white mt-1 group-hover:text-cyan-300 transition-colors">
                      {doc.name}
                    </h4>
                  </div>
                </div>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-medium">
                  {doc.verified ? "Verified" : "Pending"}
                </span>
              </div>

              <div className="mt-4 p-3 rounded-2xl bg-slate-950/60 border border-slate-800 text-xs space-y-1.5">
                <div className="flex justify-between text-slate-400">
                  <span>File Format:</span>
                  <span className="font-semibold text-white">{doc.fileType}</span>
                </div>
                <div className="flex justify-between text-slate-400">
                  <span>Uploaded:</span>
                  <span className="text-slate-300">{doc.uploadDate}</span>
                </div>
                <div className="flex justify-between text-slate-400">
                  <span>Size:</span>
                  <span className="font-mono text-cyan-400">{doc.size}</span>
                </div>
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-slate-800 flex items-center justify-between gap-2">
              <button
                onClick={() => setActiveTab("whatsapp")}
                className="flex-1 py-1.5 rounded-xl bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-300 border border-emerald-500/20 text-xs font-semibold transition-all flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>Send WhatsApp</span>
              </button>

              <button
                onClick={() => alert(`Downloading signed copy of ${doc.name}`)}
                className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition-colors"
                title="Download"
              >
                <Download className="w-3.5 h-3.5 text-cyan-400" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Upload Modal */}
      {isUploadOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="bg-slate-900 border border-slate-700/80 rounded-3xl p-6 max-w-md w-full text-slate-200 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center space-x-2">
                <Upload className="w-5 h-5 text-cyan-400" />
                <h3 className="font-bold text-white text-base">Upload to Vault</h3>
              </div>
              <button
                onClick={() => setIsUploadOpen(false)}
                className="text-slate-400 hover:text-white"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleUpload} className="space-y-3.5">
              <div>
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
                  Document Title / File Name
                </label>
                <input
                  type="text"
                  required
                  value={docTitle}
                  onChange={(e) => setDocTitle(e.target.value)}
                  placeholder="Health Shield Policy Schedule"
                  className="w-full px-3.5 py-2 text-xs bg-slate-950 rounded-xl border border-slate-800 text-white focus:outline-none focus:border-cyan-500"
                />
              </div>

              <div>
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
                  Category / Module
                </label>
                <select
                  value={docCategory}
                  onChange={(e) => setDocCategory(e.target.value as VaultDocument["category"])}
                  className="w-full px-3.5 py-2 text-xs bg-slate-950 rounded-xl border border-slate-800 text-white focus:outline-none focus:border-cyan-500"
                >
                  <option value="Insurance Policy">Insurance Policy / Renewal</option>
                  <option value="Loan Agreement">Loan Sanction / Agreement</option>
                  <option value="Property Deed">Property Deed / Title Plan</option>
                  <option value="KYC">KYC (Aadhaar / PAN)</option>
                  <option value="ITR / Salary Slip">ITR / Salary Slip</option>
                  <option value="Tax Certificate">Tax Certificate</option>
                </select>
              </div>

              <div>
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
                  Client / Lead Name
                </label>
                <input
                  type="text"
                  required
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  placeholder="Rajesh Kumar"
                  className="w-full px-3.5 py-2 text-xs bg-slate-950 rounded-xl border border-slate-800 text-white focus:outline-none focus:border-cyan-500"
                />
              </div>

              <div className="p-6 rounded-2xl border-2 border-dashed border-slate-800 hover:border-cyan-500/50 bg-slate-950/50 text-center space-y-2 cursor-pointer transition-colors">
                <Upload className="w-6 h-6 text-cyan-400 mx-auto" />
                <p className="text-xs text-slate-300 font-medium">
                  Drag and drop PDF, PNG, JPG or browse
                </p>
                <p className="text-[10px] text-slate-500">Up to 25 MB encrypted per file</p>
              </div>

              <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setIsUploadOpen(false)}
                  className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 hover:bg-slate-700 text-xs font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-white text-xs font-semibold shadow-[0_0_15px_rgba(6,182,212,0.3)] cursor-pointer"
                >
                  Encrypt & Save
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
