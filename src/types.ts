export type UserRole =
  | "Super Admin"
  | "Business Owner"
  | "Sales Manager"
  | "Telecaller"
  | "Insurance Executive"
  | "Insurance Agent"
  | "Loan Executive"
  | "Loan Officer"
  | "Real Estate Executive"
  | "Real Estate Consultant"
  | "Team Leader"
  | "Admin"
  | "Customer";

export type NavigationTab =
  | "dashboard"
  | "calendar"
  | "tasks"
  | "leads"
  | "customers"
  | "insurance"
  | "loans"
  | "realestate"
  | "whatsapp"
  | "email"
  | "calls"
  | "documents"
  | "gps"
  | "coach"
  | "reports"
  | "team"
  | "integrations"
  | "settings";

export type LeadIndustry = "Insurance" | "Loans" | "Real Estate" | "General";
export type IndustryType = LeadIndustry;

export type LeadStatus =
  | "New"
  | "New Lead"
  | "Contacted"
  | "Qualified"
  | "Interested"
  | "Proposal Sent"
  | "Negotiating"
  | "Negotiation"
  | "Won"
  | "Lost";
export type LeadStage = LeadStatus;

export type PriorityLevel = "Critical" | "Important" | "Normal" | "Low";

export interface LeadNote {
  id: string;
  author: string;
  text: string;
  createdAt: string;
}

export interface FollowUpRecord {
  id: string;
  date: string;
  notes: string;
  outcome: string;
  nextFollowUp?: string;
}

export interface Lead {
  id: string;
  name: string;
  phone: string;
  email: string;
  industry: LeadIndustry;
  leadType: string;
  status: LeadStatus;
  score: number;
  priority: PriorityLevel;
  budget: number;
  estimatedValue: number;
  lastContactDate: string;
  noFollowUpDays: number;
  aiRecommendation: string;
  urgency: string;
  assignedTo: string;
  notes: LeadNote[];
  followups: FollowUpRecord[];
  createdAt: string;
  city: string;
}

export interface VaultDocument {
  id: string;
  name: string;
  category: "KYC" | "Insurance Policy" | "Loan Agreement" | "Property Deed" | "ITR / Salary Slip" | "Tax Certificate";
  type?: string;
  uploadDate: string;
  expiryDate?: string;
  size: string;
  fileType: string;
  verified: boolean;
  customerId?: string;
  downloadUrl?: string;
}

export interface Customer {
  id: string;
  name: string;
  phone: string;
  email: string;
  company?: string;
  city: string;
  address: string;
  avatar: string;
  totalSpend: number;
  lifetimeValue: number;
  activePolicies: number;
  activeLoans: number;
  activeProperties: number;
  tags: string[];
  status: "Active" | "VIP" | "Inactive";
  notes: string[];
  documents: VaultDocument[];
  lastInteraction: string;
  joinedDate: string;
}

export type InsuranceCategory =
  | "Health Insurance"
  | "Life Insurance"
  | "Motor Insurance"
  | "Travel Insurance"
  | "Property Insurance"
  | "Commercial Insurance"
  | "Health"
  | "Life"
  | "Motor"
  | "Travel"
  | "Property"
  | "Commercial";
export type InsuranceType = InsuranceCategory;

export type PolicyStatus = "Active" | "Grace Period" | "Due Soon" | "Lapsed" | "Claim in Progress" | "Claim In Progress";

export interface InsurancePolicy {
  id: string;
  policyNumber: string;
  customerId: string;
  customerName: string;
  phone: string;
  category: InsuranceCategory;
  insurer: string;
  planName: string;
  sumInsured: number;
  premiumAmount: number;
  frequency: "Annual" | "Half-Yearly" | "Quarterly" | "Monthly";
  startDate: string;
  renewalDate: string;
  status: PolicyStatus;
  nomineeName: string;
  nomineeRelation: string;
  cashlessHospitalNetworkCount: number;
  documentsCount: number;
}

export type LoanType =
  | "Home Loan"
  | "Personal Loan"
  | "Business Loan"
  | "Vehicle Loan"
  | "Loan Against Property";

export type LoanStatus = "Application" | "Documents" | "Approval" | "Disbursement" | "EMI Active" | "Rejected";

export interface LoanApplication {
  id: string;
  applicationNumber: string;
  customerId: string;
  customerName: string;
  phone: string;
  loanType: LoanType;
  bankName: string;
  requestedAmount: number;
  approvedAmount?: number;
  interestRate: number;
  tenureMonths: number;
  monthlyEMI: number;
  status: LoanStatus;
  progressPercent: number;
  appliedDate: string;
  disbursementDate?: string;
  documentsSubmitted: string[];
}

export type PropertyType = "Villa" | "Apartment" | "Commercial" | "Plot" | "Penthouse" | "Plot / Land" | "Commercial Space" | "Residential Plot";

export interface PropertyListing {
  id: string;
  title: string;
  propertyType: PropertyType;
  roleType: "Buyer" | "Seller" | "Investor";
  clientName: string;
  phone: string;
  location: string;
  city: string;
  coordinates: { lat: number; lng: number };
  budget: number;
  areaSqft: number;
  bedrooms?: number;
  commissionPercent: number;
  expectedCommission: number;
  status: "Available" | "Site Visit Scheduled" | "Under Negotiation" | "Booked" | "Sold";
  imageUrl: string;
  siteVisitsCount: number;
}

export interface SiteVisit {
  id: string;
  propertyId: string;
  propertyTitle: string;
  clientName: string;
  clientPhone: string;
  scheduledDate: string;
  scheduledTime: string;
  status: "Scheduled" | "Completed" | "Rescheduled" | "Cancelled";
  locationAddress: string;
  coordinates: { lat: number; lng: number };
  notes: string;
  feedback?: string;
}

export type EventCategory =
  | "Insurance Renewal"
  | "Loan EMI"
  | "Site Visit"
  | "Lead Follow-Up"
  | "Customer Birthday"
  | "Document Collection"
  | "Premium Payment"
  | "Personal Reminder"
  | "Meeting Reminder";

export interface CalendarEvent {
  id: string;
  title: string;
  date: string;
  time: string;
  durationMinutes: number;
  category: EventCategory;
  attendeeName?: string;
  location?: string;
  notes?: string;
  completed?: boolean;
  linkId?: string;
}

export interface TaskItem {
  id: string;
  title: string;
  description?: string;
  dueDate: string;
  dueTime?: string;
  priority: PriorityLevel;
  category: "Leads" | "Insurance" | "Loans" | "Real Estate" | "Personal" | "Admin";
  completed: boolean;
  relatedEntityName?: string;
  reminderSet: boolean;
}

export interface WhatsAppMessage {
  id: string;
  sender: "me" | "customer" | "ai_assistant";
  text: string;
  time: string;
  status?: "sent" | "delivered" | "read";
  attachmentType?: "quote" | "brochure" | "location" | "payment_link";
  attachmentData?: Record<string, string>;
}

export interface WhatsAppChat {
  id: string;
  contactName: string;
  contactPhone: string;
  avatar: string;
  lastMessage: string;
  lastMessageTime: string;
  unreadCount: number;
  leadStage?: string;
  messages: WhatsAppMessage[];
}

export interface EmailDetectedEntity {
  id: string;
  type: "deadline" | "appointment" | "payment" | "request";
  text: string;
  date?: string;
  convertedToEvent?: boolean;
}

export interface EmailMessage {
  id: string;
  from: string;
  fromName: string;
  to: string;
  subject: string;
  snippet: string;
  body: string;
  date: string;
  time: string;
  folder: "inbox" | "sent" | "drafts" | "important" | "customer" | "lead";
  isRead: boolean;
  isStarred: boolean;
  detectedEntities?: EmailDetectedEntity[];
}

export type CallOutcome =
  | "Interested"
  | "Call Later"
  | "Send Quote"
  | "Converted"
  | "Not Interested";

export interface CallLog {
  id: string;
  contactName: string;
  phone: string;
  direction: "inbound" | "outbound" | "missed";
  durationSeconds: number;
  timestamp: string;
  notes: string;
  outcome?: CallOutcome;
  hasRecording: boolean;
  recordingDuration?: string;
  voiceSummary?: string;
  aiSuggestedNextStep?: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: UserRole;
  email: string;
  phone: string;
  avatar: string;
  dealsClosed: number;
  revenueGenerated: number;
  activeLeads: number;
  followupCompliance: number;
  status: "Active" | "On Call" | "Out of Office";
}

export interface DailyBriefingData {
  type: "morning" | "evening";
  title: string;
  summary: string;
  todayRevenueGoal: string;
  currentRevenue: string;
  tasksCount: number;
  hotLeadsCount: number;
  renewalsCount: number;
  siteVisitsCount: number;
  priorityFocus: string[];
  highlights?: string[];
  tomorrowPlan?: string[];
  smartTip?: string;
  spokenText: string;
}

export interface VoiceCommandResult {
  recognizedText: string;
  intent: string;
  actionType: string;
  spokenResponse: string;
  payload?: Record<string, unknown>;
}

export type IntegrationCategory = "email" | "messaging" | "calendar" | "telephony" | "storage";
export type IntegrationStatus = "connected" | "action_required" | "disconnected" | "testing";

export interface IntegrationConfigField {
  key: string;
  label: string;
  type: "text" | "password" | "select" | "checkbox" | "url";
  value: string | boolean;
  placeholder?: string;
  options?: string[];
  description?: string;
  required?: boolean;
}

export interface IntegrationLog {
  id: string;
  timestamp: string;
  event: string;
  status: "success" | "warning" | "error" | "info";
  details: string;
}

export interface IntegrationItem {
  id: string;
  name: string;
  provider: "gmail" | "outlook" | "whatsapp_waba" | "whatsapp_twilio" | "google_calendar" | "outlook_calendar" | "exotel_calling" | "digilocker_vault";
  category: IntegrationCategory;
  description: string;
  iconName: string;
  status: IntegrationStatus;
  statusMessage?: string;
  enabled: boolean;
  connectedAccount?: string;
  lastSyncedAt?: string;
  syncFrequency: "realtime" | "every_5_mins" | "every_15_mins" | "hourly" | "manual";
  healthPercent: number;
  config: Record<string, string | boolean>;
  fields: IntegrationConfigField[];
  logs: IntegrationLog[];
}
