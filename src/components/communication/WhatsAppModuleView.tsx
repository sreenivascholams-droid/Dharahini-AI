import React, { useState } from "react";
import { useApp } from "../../context/AppContext";
import { WhatsAppChat } from "../../types";
import {
  MessageCircle,
  Send,
  Sparkles,
  Paperclip,
  Check,
  CheckCheck,
  PhoneCall,
  Search,
  FileText,
  MapPin,
  Calendar,
  CreditCard,
  Building,
  Shield,
  Bot,
} from "lucide-react";

export const WhatsAppModuleView: React.FC = () => {
  const {
    whatsappChats,
    sendWhatsAppMessage,
    startCall,
    draftAIMessage,
  } = useApp();

  const [selectedChatId, setSelectedChatId] = useState<string>(whatsappChats[0]?.id || "chat-1");
  const [inputText, setInputText] = useState("");
  const [isAiDrafting, setIsAiDrafting] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const activeChat = whatsappChats.find((c) => c.id === selectedChatId) || whatsappChats[0];

  const handleSendMessage = (textToSend?: string) => {
    const text = (textToSend || inputText).trim();
    if (!text || !activeChat) return;

    sendWhatsAppMessage(activeChat.id, text);
    setInputText("");
  };

  const handleTriggerQuickAction = async (actionType: "quote" | "reminder" | "location" | "brochure" | "payment_link" | "site_visit") => {
    if (!activeChat) return;
    setIsAiDrafting(true);

    let prompt = "";
    if (actionType === "quote") {
      prompt = `Draft a formal WhatsApp quote for ${activeChat.contactName} regarding their inquiry. Include summary of benefits and ₹25,000 annual premium.`;
    } else if (actionType === "reminder") {
      prompt = `Draft a polite WhatsApp reminder for ${activeChat.contactName} about their policy renewal due on Aug 28.`;
    } else if (actionType === "location") {
      prompt = `Draft a location share message with Google Maps pin for Prestige Golfshire Villa site visit today at 3:00 PM.`;
    } else if (actionType === "brochure") {
      prompt = `Draft a message sending the complete digital PDF brochure and specifications for 3BHK Luxury Lakeview Apartments.`;
    } else if (actionType === "payment_link") {
      prompt = `Draft a secure UPI/Netbanking payment link for ₹18,500 renewal with instant policy copy generation.`;
    } else if (actionType === "site_visit") {
      prompt = `Draft a site visit confirmation message for tomorrow 11:00 AM with executive details.`;
    }

    try {
      const drafted = await draftAIMessage(prompt, activeChat.contactName, actionType);
      setInputText(drafted);
    } catch (err) {
      console.warn(err);
      if (actionType === "quote") {
        setInputText(`Dear ${activeChat.contactName}, here is your customized proposal. Total Premium: ₹18,500/year covering cashless hospitalization across 14,000+ network hospitals.`);
      } else if (actionType === "reminder") {
        setInputText(`Hi ${activeChat.contactName}, this is a gentle reminder that your Star Health Insurance policy is due for renewal. Please let me know if you would like me to assist with payment.`);
      } else if (actionType === "payment_link") {
        setInputText(`Hi ${activeChat.contactName}, you can renew your policy directly via this secure payment link: https://pay.dharshini.ai/renew/POL-98421. Instant receipt will be shared.`);
      }
    } finally {
      setIsAiDrafting(false);
    }
  };

  const filteredChats = whatsappChats.filter((c) =>
    c.contactName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.phone.includes(searchQuery)
  );

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12" id="whatsapp-module-root">
      {/* Header */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <MessageCircle className="w-5 h-5 text-emerald-600" />
            <h2 className="text-xl font-bold text-slate-900">WhatsApp Business CRM & Auto-Pilot</h2>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Instant quote generation, payment links, brochure delivery, and AI conversation responder
          </p>
        </div>

        <div className="flex items-center space-x-2">
          <span className="px-3 py-1.5 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200 flex items-center space-x-1.5">
            <Bot className="w-4 h-4 text-emerald-600" />
            <span>AI Auto-Responder Active</span>
          </span>
        </div>
      </div>

      {/* Main WhatsApp Window Container */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden grid grid-cols-1 lg:grid-cols-12 h-[680px]">
        {/* Left: Chat Contacts (4 cols) */}
        <div className="lg:col-span-4 border-r border-slate-200 flex flex-col h-full bg-slate-50/50">
          <div className="p-3 border-b border-slate-200 bg-white">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search chats or phone..."
                className="w-full pl-9 pr-3 py-1.5 text-xs rounded-xl bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>
          </div>

          <div className="flex-1 overflow-y-auto divide-y divide-slate-100">
            {filteredChats.map((chat) => {
              const isSelected = chat.id === selectedChatId;
              const lastMsg = chat.messages[chat.messages.length - 1];

              return (
                <div
                  key={chat.id}
                  onClick={() => setSelectedChatId(chat.id)}
                  className={`p-3.5 cursor-pointer transition-colors flex items-start space-x-3 ${
                    isSelected ? "bg-emerald-50/80 border-l-4 border-emerald-600" : "hover:bg-slate-100/70"
                  }`}
                >
                  <div className="w-10 h-10 rounded-full bg-emerald-600 text-white font-bold text-xs flex items-center justify-center flex-shrink-0">
                    {chat.contactName
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <h4 className="font-bold text-xs text-slate-900 truncate">
                        {chat.contactName}
                      </h4>
                      <span className="text-[10px] text-slate-400">{chat.lastInteraction}</span>
                    </div>

                    <p className="text-xs text-slate-500 truncate mt-0.5">
                      {lastMsg ? lastMsg.text : "No messages yet"}
                    </p>

                    <div className="flex items-center justify-between mt-1">
                      <span className="text-[10px] text-slate-400 font-medium">{chat.phone}</span>
                      {chat.unreadCount > 0 && (
                        <span className="px-1.5 py-0.5 bg-emerald-600 text-white font-bold text-[9px] rounded-full">
                          {chat.unreadCount}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: Active Chat & Quick Actions (8 cols) */}
        <div className="lg:col-span-8 flex flex-col h-full bg-[#efeae2]/30">
          {activeChat ? (
            <>
              {/* Chat Top Bar */}
              <div className="p-3.5 bg-white border-b border-slate-200 flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-9 h-9 rounded-full bg-emerald-600 text-white font-bold text-xs flex items-center justify-center">
                    {activeChat.contactName
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </div>
                  <div>
                    <h3 className="font-bold text-xs text-slate-900">{activeChat.contactName}</h3>
                    <p className="text-[10px] text-slate-500">{activeChat.phone} • WhatsApp Business</p>
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => startCall(activeChat.contactName, activeChat.phone)}
                    className="p-2 rounded-xl bg-slate-100 hover:bg-indigo-50 text-indigo-700 transition-colors"
                    title="Switch to Phone Call"
                  >
                    <PhoneCall className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Quick Action Tray for WhatsApp */}
              <div className="px-3 py-2 bg-white border-b border-slate-200 flex items-center gap-1.5 overflow-x-auto scrollbar-none">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mr-1 flex-shrink-0">
                  AI Quick Trays:
                </span>
                <button
                  onClick={() => handleTriggerQuickAction("quote")}
                  disabled={isAiDrafting}
                  className="px-2.5 py-1 text-xs rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 font-medium flex items-center space-x-1 flex-shrink-0"
                >
                  <FileText className="w-3 h-3 text-emerald-600" />
                  <span>Send Quote</span>
                </button>

                <button
                  onClick={() => handleTriggerQuickAction("reminder")}
                  disabled={isAiDrafting}
                  className="px-2.5 py-1 text-xs rounded-lg bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200 font-medium flex items-center space-x-1 flex-shrink-0"
                >
                  <Calendar className="w-3 h-3 text-amber-600" />
                  <span>Renewal Reminder</span>
                </button>

                <button
                  onClick={() => handleTriggerQuickAction("payment_link")}
                  disabled={isAiDrafting}
                  className="px-2.5 py-1 text-xs rounded-lg bg-indigo-50 hover:bg-indigo-100 text-indigo-800 border border-indigo-200 font-medium flex items-center space-x-1 flex-shrink-0"
                >
                  <CreditCard className="w-3 h-3 text-indigo-600" />
                  <span>Payment Link</span>
                </button>

                <button
                  onClick={() => handleTriggerQuickAction("brochure")}
                  disabled={isAiDrafting}
                  className="px-2.5 py-1 text-xs rounded-lg bg-purple-50 hover:bg-purple-100 text-purple-800 border border-purple-200 font-medium flex items-center space-x-1 flex-shrink-0"
                >
                  <Building className="w-3 h-3 text-purple-600" />
                  <span>Send Brochure</span>
                </button>

                <button
                  onClick={() => handleTriggerQuickAction("location")}
                  disabled={isAiDrafting}
                  className="px-2.5 py-1 text-xs rounded-lg bg-sky-50 hover:bg-sky-100 text-sky-800 border border-sky-200 font-medium flex items-center space-x-1 flex-shrink-0"
                >
                  <MapPin className="w-3 h-3 text-sky-600" />
                  <span>Send Location</span>
                </button>
              </div>

              {/* Message History Bubble Stream */}
              <div className="flex-1 p-4 overflow-y-auto space-y-3">
                {activeChat.messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex flex-col ${msg.sender === "me" ? "items-end" : "items-start"}`}
                  >
                    <div
                      className={`max-w-[78%] rounded-2xl px-3.5 py-2.5 text-xs shadow-2xs leading-relaxed ${
                        msg.sender === "me"
                          ? "bg-[#d9fdd3] text-slate-900 rounded-tr-none"
                          : "bg-white text-slate-800 rounded-tl-none border border-slate-200/80"
                      }`}
                    >
                      <p className="whitespace-pre-wrap">{msg.text}</p>
                      <div className="flex items-center justify-end space-x-1 mt-1 text-[10px] text-slate-400">
                        <span>{msg.timestamp}</span>
                        {msg.sender === "me" && <CheckCheck className="w-3 h-3 text-sky-600" />}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Chat Input Bar */}
              <div className="p-3 bg-white border-t border-slate-200">
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    handleSendMessage();
                  }}
                  className="flex items-center space-x-2"
                >
                  <button
                    type="button"
                    onClick={() => handleTriggerQuickAction("quote")}
                    className="p-2 rounded-xl text-slate-400 hover:text-emerald-600 hover:bg-slate-50"
                    title="Generate AI response"
                  >
                    <Sparkles className={`w-4 h-4 ${isAiDrafting ? "animate-spin text-emerald-600" : ""}`} />
                  </button>

                  <input
                    type="text"
                    value={inputText}
                    onChange={(e) => setInputText(e.target.value)}
                    placeholder="Type a WhatsApp message or click an AI Quick Tray above..."
                    className="flex-1 px-4 py-2.5 text-xs rounded-xl bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    id="whatsapp-chat-input"
                  />

                  <button
                    type="submit"
                    disabled={!inputText.trim()}
                    className="p-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white shadow-xs transition-colors"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </form>
              </div>
            </>
          ) : (
            <div className="p-12 text-center text-slate-400 text-xs">
              Select a conversation to open WhatsApp CRM.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
