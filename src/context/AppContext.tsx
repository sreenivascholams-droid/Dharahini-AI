import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";
import {
  UserRole,
  NavigationTab,
  Lead,
  Customer,
  InsurancePolicy,
  LoanApplication,
  PropertyListing,
  SiteVisit,
  CalendarEvent,
  TaskItem,
  WhatsAppChat,
  WhatsAppMessage,
  EmailMessage,
  CallLog,
  TeamMember,
  VaultDocument,
  DailyBriefingData,
  VoiceCommandResult,
  IntegrationItem,
  IntegrationStatus,
} from "../types";
import {
  initialLeads,
  initialCustomers,
  initialInsurancePolicies,
  initialLoanApplications,
  initialPropertyListings,
  initialSiteVisits,
  initialCalendarEvents,
  initialTasks,
  initialWhatsAppChats,
  initialEmails,
  initialCallLogs,
  initialTeamMembers,
  initialVaultDocuments,
  initialMorningBriefing,
} from "../data/initialData";
import { initialIntegrations } from "../data/initialIntegrationsData";
import { processVoiceCommand, fetchDailyBriefing } from "../services/aiService";

interface AppNotification {
  id: string;
  title: string;
  message: string;
  type: "critical" | "important" | "normal" | "low";
  timestamp: string;
  read: boolean;
  linkTab?: NavigationTab;
}

interface AppContextType {
  // Navigation & Role
  activeTab: NavigationTab;
  setActiveTab: (tab: NavigationTab) => void;
  currentRole: UserRole;
  setCurrentRole: (role: UserRole) => void;
  userName: string;
  setUserName: (name: string) => void;

  // Data Collections
  leads: Lead[];
  customers: Customer[];
  insurancePolicies: InsurancePolicy[];
  loanApplications: LoanApplication[];
  propertyListings: PropertyListing[];
  siteVisits: SiteVisit[];
  calendarEvents: CalendarEvent[];
  tasks: TaskItem[];
  whatsappChats: WhatsAppChat[];
  emails: EmailMessage[];
  callLogs: CallLog[];
  teamMembers: TeamMember[];
  vaultDocuments: VaultDocument[];

  // Briefing
  dailyBriefing: DailyBriefingData;
  briefingType: "morning" | "evening";
  setBriefingType: (type: "morning" | "evening") => void;
  refreshDailyBriefing: (type?: "morning" | "evening") => Promise<void>;
  isBriefingLoading: boolean;

  // Voice Assistant
  isVoiceAssistantOpen: boolean;
  setIsVoiceAssistantOpen: (open: boolean) => void;
  isListening: boolean;
  setIsListening: (listening: boolean) => void;
  isSpeaking: boolean;
  setIsSpeaking: (speaking: boolean) => void;
  lastVoiceResult: VoiceCommandResult | null;
  executeVoiceCommand: (text: string) => Promise<VoiceCommandResult>;
  speakText: (text: string) => void;
  stopSpeaking: () => void;

  // Active Call State
  activeCall: {
    isOpen: boolean;
    contactName: string;
    phone: string;
    direction: "inbound" | "outbound";
    duration: number;
    status: "ringing" | "connected" | "ended";
    leadId?: string;
  } | null;
  startCall: (contactName: string, phone: string, leadId?: string) => void;
  endCall: (outcome?: string, notes?: string) => void;

  // Action Helpers
  addLead: (lead: Omit<Lead, "id" | "createdAt">) => void;
  updateLead: (id: string, updates: Partial<Lead>) => void;
  deleteLead: (id: string) => void;
  addLeadNote: (leadId: string, text: string) => void;

  addCustomer: (cust: Omit<Customer, "id" | "joinedDate">) => void;
  updateCustomer: (id: string, updates: Partial<Customer>) => void;

  addPolicy: (policy: Omit<InsurancePolicy, "id">) => void;
  updatePolicy: (id: string, updates: Partial<InsurancePolicy>) => void;

  addLoan: (loan: Omit<LoanApplication, "id" | "appliedDate">) => void;
  updateLoan: (id: string, updates: Partial<LoanApplication>) => void;

  addProperty: (prop: Omit<PropertyListing, "id" | "siteVisitsCount">) => void;
  updateProperty: (id: string, updates: Partial<PropertyListing>) => void;

  addSiteVisit: (visit: Omit<SiteVisit, "id">) => void;
  updateSiteVisit: (id: string, updates: Partial<SiteVisit>) => void;

  addCalendarEvent: (event: Omit<CalendarEvent, "id">) => void;
  updateCalendarEvent: (id: string, updates: Partial<CalendarEvent>) => void;
  deleteCalendarEvent: (id: string) => void;

  addTask: (task: Omit<TaskItem, "id">) => void;
  toggleTask: (id: string) => void;
  deleteTask: (id: string) => void;

  sendWhatsAppMessage: (chatId: string, text: string, attachmentType?: WhatsAppMessage["attachmentType"], attachmentData?: Record<string, string>) => void;
  markChatAsRead: (chatId: string) => void;

  sendEmail: (to: string, subject: string, body: string) => void;
  toggleStarEmail: (id: string) => void;
  markEmailAsRead: (id: string) => void;

  addCallLog: (log: Omit<CallLog, "id">) => void;
  addDocument: (doc: Omit<VaultDocument, "id" | "uploadDate">) => void;

  // Integrations Hub
  integrations: IntegrationItem[];
  toggleIntegration: (id: string) => void;
  updateIntegrationConfig: (id: string, newConfig: Record<string, string | boolean>, status?: IntegrationStatus, statusMessage?: string) => void;
  testIntegrationConnection: (id: string) => Promise<{ success: boolean; message: string; latencyMs: number }>;
  syncIntegrationNow: (id: string) => Promise<void>;
  reconnectIntegration: (id: string) => void;

  // Notifications
  notifications: AppNotification[];
  unreadNotificationCount: number;
  markNotificationAsRead: (id: string) => void;
  clearAllNotifications: () => void;

  // Global Quick Actions
  openQuickActionModal: (action: string, payload?: unknown) => void;
  quickActionState: { isOpen: boolean; action: string; payload?: unknown };
  closeQuickActionModal: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const LOCAL_STORAGE_KEY = "dharshini_ai_assistant_state_v1";

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  // Navigation & Role
  const [activeTab, setActiveTab] = useState<NavigationTab>("dashboard");
  const [currentRole, setCurrentRole] = useState<UserRole>("Business Owner");
  const [userName, setUserName] = useState<string>("Sreenivas");

  // State Collections
  const [leads, setLeads] = useState<Lead[]>(() => {
    const saved = localStorage.getItem(`${LOCAL_STORAGE_KEY}_leads`);
    return saved ? JSON.parse(saved) : initialLeads;
  });

  const [customers, setCustomers] = useState<Customer[]>(() => {
    const saved = localStorage.getItem(`${LOCAL_STORAGE_KEY}_customers`);
    return saved ? JSON.parse(saved) : initialCustomers;
  });

  const [insurancePolicies, setInsurancePolicies] = useState<InsurancePolicy[]>(() => {
    const saved = localStorage.getItem(`${LOCAL_STORAGE_KEY}_policies`);
    return saved ? JSON.parse(saved) : initialInsurancePolicies;
  });

  const [loanApplications, setLoanApplications] = useState<LoanApplication[]>(() => {
    const saved = localStorage.getItem(`${LOCAL_STORAGE_KEY}_loans`);
    return saved ? JSON.parse(saved) : initialLoanApplications;
  });

  const [propertyListings, setPropertyListings] = useState<PropertyListing[]>(() => {
    const saved = localStorage.getItem(`${LOCAL_STORAGE_KEY}_properties`);
    return saved ? JSON.parse(saved) : initialPropertyListings;
  });

  const [siteVisits, setSiteVisits] = useState<SiteVisit[]>(() => {
    const saved = localStorage.getItem(`${LOCAL_STORAGE_KEY}_sitevisits`);
    return saved ? JSON.parse(saved) : initialSiteVisits;
  });

  const [calendarEvents, setCalendarEvents] = useState<CalendarEvent[]>(() => {
    const saved = localStorage.getItem(`${LOCAL_STORAGE_KEY}_events`);
    return saved ? JSON.parse(saved) : initialCalendarEvents;
  });

  const [tasks, setTasks] = useState<TaskItem[]>(() => {
    const saved = localStorage.getItem(`${LOCAL_STORAGE_KEY}_tasks`);
    return saved ? JSON.parse(saved) : initialTasks;
  });

  const [whatsappChats, setWhatsappChats] = useState<WhatsAppChat[]>(() => {
    const saved = localStorage.getItem(`${LOCAL_STORAGE_KEY}_chats`);
    return saved ? JSON.parse(saved) : initialWhatsAppChats;
  });

  const [emails, setEmails] = useState<EmailMessage[]>(() => {
    const saved = localStorage.getItem(`${LOCAL_STORAGE_KEY}_emails`);
    return saved ? JSON.parse(saved) : initialEmails;
  });

  const [callLogs, setCallLogs] = useState<CallLog[]>(() => {
    const saved = localStorage.getItem(`${LOCAL_STORAGE_KEY}_calls`);
    return saved ? JSON.parse(saved) : initialCallLogs;
  });

  const [teamMembers] = useState<TeamMember[]>(initialTeamMembers);

  const [vaultDocuments, setVaultDocuments] = useState<VaultDocument[]>(() => {
    const saved = localStorage.getItem(`${LOCAL_STORAGE_KEY}_docs`);
    return saved ? JSON.parse(saved) : initialVaultDocuments;
  });

  const [integrations, setIntegrations] = useState<IntegrationItem[]>(() => {
    const saved = localStorage.getItem(`${LOCAL_STORAGE_KEY}_integrations`);
    return saved ? JSON.parse(saved) : initialIntegrations;
  });

  // Daily Briefing
  const [dailyBriefing, setDailyBriefing] = useState<DailyBriefingData>(initialMorningBriefing);
  const [briefingType, setBriefingType] = useState<"morning" | "evening">("morning");
  const [isBriefingLoading, setIsBriefingLoading] = useState<boolean>(false);

  // Voice Assistant state
  const [isVoiceAssistantOpen, setIsVoiceAssistantOpen] = useState<boolean>(false);
  const [isListening, setIsListening] = useState<boolean>(false);
  const [isSpeaking, setIsSpeaking] = useState<boolean>(false);
  const [lastVoiceResult, setLastVoiceResult] = useState<VoiceCommandResult | null>(null);

  // Call state
  const [activeCall, setActiveCall] = useState<AppContextType["activeCall"]>(null);

  // Quick Action Modal
  const [quickActionState, setQuickActionState] = useState<{
    isOpen: boolean;
    action: string;
    payload?: unknown;
  }>({
    isOpen: false,
    action: "",
  });

  // Notifications
  const [notifications, setNotifications] = useState<AppNotification[]>([
    {
      id: "notif-1",
      title: "Hot Lead Escalation (7 Days)",
      message: "Karthik Reddy (Business Loan ₹1.5 Cr) has not been contacted for 7 days. Immediate action required.",
      type: "critical",
      timestamp: "10 mins ago",
      read: false,
      linkTab: "leads",
    },
    {
      id: "notif-2",
      title: "Policy Renewal Due Soon",
      message: "Rajesh Kumar's Star Health policy renewal of ₹18,500 is due in 2 days.",
      type: "important",
      timestamp: "45 mins ago",
      read: false,
      linkTab: "insurance",
    },
    {
      id: "notif-3",
      title: "Site Visit Scheduled Today",
      message: "Prestige Lakeside 4BHK Villa walkthrough with Vikram Malhotra at 3:00 PM.",
      type: "important",
      timestamp: "1 hour ago",
      read: false,
      linkTab: "calendar",
    },
    {
      id: "notif-4",
      title: "WhatsApp Response Received",
      message: "Rajesh Kumar requested payment link on WhatsApp.",
      type: "normal",
      timestamp: "2 hours ago",
      read: false,
      linkTab: "whatsapp",
    },
  ]);

  // Sync to local storage
  useEffect(() => {
    localStorage.setItem(`${LOCAL_STORAGE_KEY}_leads`, JSON.stringify(leads));
  }, [leads]);
  useEffect(() => {
    localStorage.setItem(`${LOCAL_STORAGE_KEY}_customers`, JSON.stringify(customers));
  }, [customers]);
  useEffect(() => {
    localStorage.setItem(`${LOCAL_STORAGE_KEY}_policies`, JSON.stringify(insurancePolicies));
  }, [insurancePolicies]);
  useEffect(() => {
    localStorage.setItem(`${LOCAL_STORAGE_KEY}_loans`, JSON.stringify(loanApplications));
  }, [loanApplications]);
  useEffect(() => {
    localStorage.setItem(`${LOCAL_STORAGE_KEY}_properties`, JSON.stringify(propertyListings));
  }, [propertyListings]);
  useEffect(() => {
    localStorage.setItem(`${LOCAL_STORAGE_KEY}_sitevisits`, JSON.stringify(siteVisits));
  }, [siteVisits]);
  useEffect(() => {
    localStorage.setItem(`${LOCAL_STORAGE_KEY}_events`, JSON.stringify(calendarEvents));
  }, [calendarEvents]);
  useEffect(() => {
    localStorage.setItem(`${LOCAL_STORAGE_KEY}_tasks`, JSON.stringify(tasks));
  }, [tasks]);
  useEffect(() => {
    localStorage.setItem(`${LOCAL_STORAGE_KEY}_chats`, JSON.stringify(whatsappChats));
  }, [whatsappChats]);
  useEffect(() => {
    localStorage.setItem(`${LOCAL_STORAGE_KEY}_emails`, JSON.stringify(emails));
  }, [emails]);
  useEffect(() => {
    localStorage.setItem(`${LOCAL_STORAGE_KEY}_calls`, JSON.stringify(callLogs));
  }, [callLogs]);
  useEffect(() => {
    localStorage.setItem(`${LOCAL_STORAGE_KEY}_docs`, JSON.stringify(vaultDocuments));
  }, [vaultDocuments]);
  useEffect(() => {
    localStorage.setItem(`${LOCAL_STORAGE_KEY}_integrations`, JSON.stringify(integrations));
  }, [integrations]);

  // Active call timer
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (activeCall && activeCall.status === "connected") {
      timer = setInterval(() => {
        setActiveCall((prev) => (prev ? { ...prev, duration: prev.duration + 1 } : null));
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [activeCall?.status]);

  // Text to Speech
  const speakText = (text: string) => {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 1.0;
      utterance.pitch = 1.05;
      // Try to find a warm natural female voice if available
      const voices = window.speechSynthesis.getVoices();
      const preferred = voices.find(
        (v) =>
          v.name.includes("Female") ||
          v.name.includes("Google") ||
          v.name.includes("Samantha") ||
          v.name.includes("Zira") ||
          v.name.includes("India")
      );
      if (preferred) utterance.voice = preferred;

      utterance.onstart = () => setIsSpeaking(true);
      utterance.onend = () => setIsSpeaking(false);
      utterance.onerror = () => setIsSpeaking(false);
      window.speechSynthesis.speak(utterance);
    }
  };

  const stopSpeaking = () => {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
  };

  // Execute Voice Command
  const executeVoiceCommand = async (text: string): Promise<VoiceCommandResult> => {
    const result = await processVoiceCommand(text, {
      activeTab,
      currentRole,
      leadsCount: leads.length,
      tasksCount: tasks.length,
      userName,
    });

    setLastVoiceResult(result);
    if (result.spokenResponse) {
      speakText(result.spokenResponse);
    }

    // Execute corresponding action in the app state
    if (result.actionType === "open_call" && result.payload?.contactName) {
      startCall(
        String(result.payload.contactName),
        String(result.payload.phoneNumber || "+91 98765 43210")
      );
    } else if (result.actionType === "create_meeting" && result.payload?.title) {
      addCalendarEvent({
        title: String(result.payload.title),
        date: "2026-08-19",
        time: String(result.payload.time || "11:00"),
        durationMinutes: 45,
        category: "Meeting Reminder",
        location: "Dharshini Executive Meeting Room",
        notes: "Scheduled via Hey Dharshini voice command.",
      });
      setActiveTab("calendar");
    } else if (result.actionType === "navigate_view" && result.payload?.view) {
      const targetView = String(result.payload.view) as NavigationTab;
      setActiveTab(targetView);
    } else if (result.actionType === "open_whatsapp") {
      setActiveTab("whatsapp");
    } else if (result.actionType === "create_lead") {
      setActiveTab("leads");
      openQuickActionModal("new_lead", result.payload);
    } else if (result.actionType === "speak_briefing") {
      refreshDailyBriefing("morning");
    }

    return result;
  };

  // Refresh Daily Briefing
  const refreshDailyBriefing = async (type?: "morning" | "evening") => {
    const selectedType = type || briefingType;
    setIsBriefingLoading(true);
    try {
      const data = await fetchDailyBriefing(selectedType, userName, {
        stats: { totalLeads: leads.length, revenueGoal: "₹50,000" },
        tasks: tasks.filter((t) => !t.completed),
        leads: leads.filter((l) => l.score >= 80),
        renewals: insurancePolicies.filter((p) => p.status === "Due Soon"),
        siteVisits: siteVisits.filter((s) => s.status === "Scheduled"),
      });
      setDailyBriefing(data);
      if (data.spokenText) {
        speakText(data.spokenText);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsBriefingLoading(false);
    }
  };

  // Call actions
  const startCall = (contactName: string, phone: string, leadId?: string) => {
    setActiveCall({
      isOpen: true,
      contactName,
      phone,
      direction: "outbound",
      duration: 0,
      status: "connected",
      leadId,
    });
  };

  const endCall = (outcome: string = "Interested", notes: string = "") => {
    if (activeCall) {
      addCallLog({
        contactName: activeCall.contactName,
        phone: activeCall.phone,
        direction: activeCall.direction,
        durationSeconds: activeCall.duration,
        timestamp: new Date().toLocaleString("en-US", { hour12: false }),
        notes: notes || "Call completed with Dharshini Assistant.",
        outcome: outcome as CallLog["outcome"],
        hasRecording: true,
        recordingDuration: `${Math.floor(activeCall.duration / 60)}:${(activeCall.duration % 60)
          .toString()
          .padStart(2, "0")}`,
        voiceSummary: `Call lasted ${activeCall.duration} seconds. Outcome logged as ${outcome}.`,
      });
    }
    setActiveCall(null);
  };

  // CRUD Implementations
  const addLead = (lead: Omit<Lead, "id" | "createdAt">) => {
    const newLead: Lead = {
      ...lead,
      id: `lead-${Date.now()}`,
      createdAt: new Date().toISOString().split("T")[0],
    };
    setLeads((prev) => [newLead, ...prev]);
  };

  const updateLead = (id: string, updates: Partial<Lead>) => {
    setLeads((prev) => prev.map((l) => (l.id === id ? { ...l, ...updates } : l)));
  };

  const deleteLead = (id: string) => {
    setLeads((prev) => prev.filter((l) => l.id !== id));
  };

  const addLeadNote = (leadId: string, text: string) => {
    setLeads((prev) =>
      prev.map((l) =>
        l.id === leadId
          ? {
              ...l,
              notes: [
                ...l.notes,
                {
                  id: `n-${Date.now()}`,
                  author: userName,
                  text,
                  createdAt: new Date().toLocaleString("en-GB", { hour12: false }),
                },
              ],
            }
          : l
      )
    );
  };

  const addCustomer = (cust: Omit<Customer, "id" | "joinedDate">) => {
    const newCust: Customer = {
      ...cust,
      id: `cust-${Date.now()}`,
      joinedDate: new Date().toISOString().split("T")[0],
    };
    setCustomers((prev) => [newCust, ...prev]);
  };

  const updateCustomer = (id: string, updates: Partial<Customer>) => {
    setCustomers((prev) => prev.map((c) => (c.id === id ? { ...c, ...updates } : c)));
  };

  const addPolicy = (policy: Omit<InsurancePolicy, "id">) => {
    const newPol: InsurancePolicy = {
      ...policy,
      id: `pol-${Date.now()}`,
    };
    setInsurancePolicies((prev) => [newPol, ...prev]);
  };

  const updatePolicy = (id: string, updates: Partial<InsurancePolicy>) => {
    setInsurancePolicies((prev) => prev.map((p) => (p.id === id ? { ...p, ...updates } : p)));
  };

  const addLoan = (loan: Omit<LoanApplication, "id" | "appliedDate">) => {
    const newLoan: LoanApplication = {
      ...loan,
      id: `loan-${Date.now()}`,
      appliedDate: new Date().toISOString().split("T")[0],
    };
    setLoanApplications((prev) => [newLoan, ...prev]);
  };

  const updateLoan = (id: string, updates: Partial<LoanApplication>) => {
    setLoanApplications((prev) => prev.map((l) => (l.id === id ? { ...l, ...updates } : l)));
  };

  const addProperty = (prop: Omit<PropertyListing, "id" | "siteVisitsCount">) => {
    const newProp: PropertyListing = {
      ...prop,
      id: `prop-${Date.now()}`,
      siteVisitsCount: 0,
    };
    setPropertyListings((prev) => [newProp, ...prev]);
  };

  const updateProperty = (id: string, updates: Partial<PropertyListing>) => {
    setPropertyListings((prev) => prev.map((p) => (p.id === id ? { ...p, ...updates } : p)));
  };

  const addSiteVisit = (visit: Omit<SiteVisit, "id">) => {
    const newVisit: SiteVisit = {
      ...visit,
      id: `visit-${Date.now()}`,
    };
    setSiteVisits((prev) => [newVisit, ...prev]);
  };

  const updateSiteVisit = (id: string, updates: Partial<SiteVisit>) => {
    setSiteVisits((prev) => prev.map((v) => (v.id === id ? { ...v, ...updates } : v)));
  };

  const addCalendarEvent = (event: Omit<CalendarEvent, "id">) => {
    const newEvent: CalendarEvent = {
      ...event,
      id: `ev-${Date.now()}`,
    };
    setCalendarEvents((prev) => [newEvent, ...prev]);
  };

  const updateCalendarEvent = (id: string, updates: Partial<CalendarEvent>) => {
    setCalendarEvents((prev) => prev.map((e) => (e.id === id ? { ...e, ...updates } : e)));
  };

  const deleteCalendarEvent = (id: string) => {
    setCalendarEvents((prev) => prev.filter((e) => e.id !== id));
  };

  const addTask = (task: Omit<TaskItem, "id">) => {
    const newTask: TaskItem = {
      ...task,
      id: `task-${Date.now()}`,
    };
    setTasks((prev) => [newTask, ...prev]);
  };

  const toggleTask = (id: string) => {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)));
  };

  const deleteTask = (id: string) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  const sendWhatsAppMessage = (
    chatId: string,
    text: string,
    attachmentType?: WhatsAppMessage["attachmentType"],
    attachmentData?: Record<string, string>
  ) => {
    const newMsg: WhatsAppMessage = {
      id: `m-${Date.now()}`,
      sender: "me",
      text,
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      status: "delivered",
      attachmentType,
      attachmentData,
    };

    setWhatsappChats((prev) =>
      prev.map((c) =>
        c.id === chatId
          ? {
              ...c,
              lastMessage: text,
              lastMessageTime: "Just now",
              messages: [...c.messages, newMsg],
            }
          : c
      )
    );
  };

  const markChatAsRead = (chatId: string) => {
    setWhatsappChats((prev) => prev.map((c) => (c.id === chatId ? { ...c, unreadCount: 0 } : c)));
  };

  const sendEmail = (to: string, subject: string, body: string) => {
    const newEmail: EmailMessage = {
      id: `em-${Date.now()}`,
      from: `${userName.toLowerCase()}@dharshini.ai`,
      fromName: `${userName} | Dharshini AI Assistant`,
      to,
      subject,
      snippet: body.slice(0, 80),
      body,
      date: new Date().toISOString().split("T")[0],
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      folder: "sent",
      isRead: true,
      isStarred: false,
    };
    setEmails((prev) => [newEmail, ...prev]);
  };

  const toggleStarEmail = (id: string) => {
    setEmails((prev) => prev.map((e) => (e.id === id ? { ...e, isStarred: !e.isStarred } : e)));
  };

  const markEmailAsRead = (id: string) => {
    setEmails((prev) => prev.map((e) => (e.id === id ? { ...e, isRead: true } : e)));
  };

  const addCallLog = (log: Omit<CallLog, "id">) => {
    const newLog: CallLog = {
      ...log,
      id: `call-${Date.now()}`,
    };
    setCallLogs((prev) => [newLog, ...prev]);
  };

  const addDocument = (doc: Omit<VaultDocument, "id" | "uploadDate">) => {
    const newDoc: VaultDocument = {
      ...doc,
      id: `vdoc-${Date.now()}`,
      uploadDate: new Date().toISOString().split("T")[0],
    };
    setVaultDocuments((prev) => [newDoc, ...prev]);
  };

  // Integration Hub Actions
  const toggleIntegration = (id: string) => {
    setIntegrations((prev) =>
      prev.map((item) => {
        if (item.id === id) {
          const nextEnabled = !item.enabled;
          const nextStatus: IntegrationStatus = nextEnabled
            ? item.status === "disconnected"
              ? "connected"
              : item.status
            : "disconnected";
          return {
            ...item,
            enabled: nextEnabled,
            status: nextStatus,
            statusMessage: nextEnabled
              ? "Active & Synchronizing"
              : "Disabled by administrator",
          };
        }
        return item;
      })
    );
  };

  const updateIntegrationConfig = (
    id: string,
    newConfig: Record<string, string | boolean>,
    status?: IntegrationStatus,
    statusMessage?: string
  ) => {
    setIntegrations((prev) =>
      prev.map((item) => {
        if (item.id === id) {
          return {
            ...item,
            config: { ...item.config, ...newConfig },
            status: status || item.status,
            statusMessage: statusMessage || item.statusMessage,
            lastSyncedAt: "Just now",
            logs: [
              {
                id: `log-${Date.now()}`,
                timestamp: "Just now",
                event: "Configuration Updated",
                status: "info",
                details: "Settings updated and saved successfully.",
              },
              ...item.logs,
            ],
          };
        }
        return item;
      })
    );
  };

  const testIntegrationConnection = async (
    id: string
  ): Promise<{ success: boolean; message: string; latencyMs: number }> => {
    const startTime = Date.now();
    
    // Simulate handshake ping with realistic latency
    await new Promise((resolve) => setTimeout(resolve, 800 + Math.random() * 400));
    const latencyMs = Date.now() - startTime;

    const integration = integrations.find((i) => i.id === id);
    const isErrorCase =
      integration?.provider === "outlook" &&
      !integration?.config.clientId;

    if (isErrorCase) {
      return {
        success: false,
        message: "HTTP 401 Unauthorized: Invalid Client ID or expired secret token.",
        latencyMs,
      };
    }

    // Update integration health and log on successful ping
    setIntegrations((prev) =>
      prev.map((item) => {
        if (item.id === id) {
          return {
            ...item,
            status: item.status === "action_required" ? "connected" : item.status,
            statusMessage: `Handshake verified (${latencyMs}ms latency). SSL 256-bit active.`,
            healthPercent: 100,
            lastSyncedAt: "Just now",
            logs: [
              {
                id: `log-${Date.now()}`,
                timestamp: "Just now",
                event: "Connection Ping Test",
                status: "success",
                details: `Live API ping successful. Response 200 OK (${latencyMs}ms).`,
              },
              ...item.logs,
            ],
          };
        }
        return item;
      })
    );

    return {
      success: true,
      message: `Status 200 OK — Handshake verified in ${latencyMs}ms. Connection healthy.`,
      latencyMs,
    };
  };

  const syncIntegrationNow = async (id: string): Promise<void> => {
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setIntegrations((prev) =>
      prev.map((item) => {
        if (item.id === id) {
          return {
            ...item,
            lastSyncedAt: "Just now",
            healthPercent: 100,
            logs: [
              {
                id: `log-${Date.now()}`,
                timestamp: "Just now",
                event: "Manual Sync Triggered",
                status: "success",
                details: "Full two-way synchronization cycle completed without conflicts.",
              },
              ...item.logs,
            ],
          };
        }
        return item;
      })
    );
  };

  const reconnectIntegration = (id: string) => {
    setIntegrations((prev) =>
      prev.map((item) => {
        if (item.id === id) {
          return {
            ...item,
            status: "connected",
            statusMessage: "Re-authenticated successfully. Active & synchronizing.",
            healthPercent: 100,
            lastSyncedAt: "Just now",
            logs: [
              {
                id: `log-${Date.now()}`,
                timestamp: "Just now",
                event: "OAuth Re-authentication",
                status: "success",
                details: "Fresh authorization token granted and secured in vault.",
              },
              ...item.logs,
            ],
          };
        }
        return item;
      })
    );
  };

  const markNotificationAsRead = (id: string) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));
  };

  const clearAllNotifications = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const openQuickActionModal = (action: string, payload?: unknown) => {
    setQuickActionState({ isOpen: true, action, payload });
  };

  const closeQuickActionModal = () => {
    setQuickActionState({ isOpen: false, action: "" });
  };

  const unreadNotificationCount = notifications.filter((n) => !n.read).length;

  return (
    <AppContext.Provider
      value={{
        activeTab,
        setActiveTab,
        currentRole,
        setCurrentRole,
        userName,
        setUserName,

        leads,
        customers,
        insurancePolicies,
        loanApplications,
        propertyListings,
        siteVisits,
        calendarEvents,
        tasks,
        whatsappChats,
        emails,
        callLogs,
        teamMembers,
        vaultDocuments,

        dailyBriefing,
        briefingType,
        setBriefingType,
        refreshDailyBriefing,
        isBriefingLoading,

        isVoiceAssistantOpen,
        setIsVoiceAssistantOpen,
        isListening,
        setIsListening,
        isSpeaking,
        setIsSpeaking,
        lastVoiceResult,
        executeVoiceCommand,
        speakText,
        stopSpeaking,

        activeCall,
        startCall,
        endCall,

        addLead,
        updateLead,
        deleteLead,
        addLeadNote,

        addCustomer,
        updateCustomer,

        addPolicy,
        updatePolicy,

        addLoan,
        updateLoan,

        addProperty,
        updateProperty,

        addSiteVisit,
        updateSiteVisit,

        addCalendarEvent,
        updateCalendarEvent,
        deleteCalendarEvent,

        addTask,
        toggleTask,
        deleteTask,

        sendWhatsAppMessage,
        markChatAsRead,

        sendEmail,
        toggleStarEmail,
        markEmailAsRead,

        addCallLog,
        addDocument,

        // Integrations
        integrations,
        toggleIntegration,
        updateIntegrationConfig,
        testIntegrationConnection,
        syncIntegrationNow,
        reconnectIntegration,

        notifications,
        unreadNotificationCount,
        markNotificationAsRead,
        clearAllNotifications,

        openQuickActionModal,
        quickActionState,
        closeQuickActionModal,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useApp must be used within an AppProvider");
  }
  return context;
};
