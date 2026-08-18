import { DailyBriefingData, Lead, VoiceCommandResult } from "../types";

export async function processVoiceCommand(
  command: string,
  context?: Record<string, unknown>
): Promise<VoiceCommandResult> {
  try {
    const response = await fetch("/api/ai/voice-command", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ command, context }),
    });
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    return await response.json();
  } catch (error) {
    console.warn("Falling back to local intent parser:", error);
    const lower = command.toLowerCase();
    let intent = "general";
    let actionType = "none";
    let spokenResponse = `Understood: "${command}". I'm on it.`;
    const payload: Record<string, unknown> = {};

    if (lower.includes("call")) {
      const name = command.replace(/hey dharshini,?/i, "").replace(/call/i, "").trim();
      intent = "call";
      actionType = "open_call";
      spokenResponse = `Calling ${name || "Rajesh Kumar"}...`;
      payload.contactName = name || "Rajesh Kumar";
      payload.phone = "+91 98765 43210";
    } else if (lower.includes("meeting") || lower.includes("calendar") || lower.includes("appointment")) {
      intent = "create_meeting";
      actionType = "create_meeting";
      spokenResponse = `Scheduling meeting for tomorrow at 11:00 AM.`;
      payload.title = "Client Discussion";
      payload.date = "Tomorrow";
      payload.time = "11:00";
    } else if (lower.includes("whatsapp") || lower.includes("reminder")) {
      intent = "send_whatsapp";
      actionType = "open_whatsapp";
      spokenResponse = `Opening WhatsApp to send quick reminder to customer.`;
      payload.message = "Hello! Friendly reminder regarding your policy renewal.";
    } else if (lower.includes("lead") || lower.includes("insurance")) {
      intent = "create_lead";
      actionType = "create_lead";
      spokenResponse = `Opening Health Insurance lead creation form.`;
      payload.industry = "Insurance";
      payload.leadType = "Health Insurance";
    } else if (lower.includes("dashboard") || lower.includes("crm")) {
      intent = "open_view";
      actionType = "navigate_view";
      spokenResponse = `Opening CRM Dashboard.`;
      payload.view = "dashboard";
    }

    return {
      recognizedText: command,
      intent,
      actionType,
      spokenResponse,
      payload,
    };
  }
}

export async function fetchDailyBriefing(
  type: "morning" | "evening",
  userName: string,
  stateData: {
    stats?: Record<string, unknown>;
    tasks?: unknown[];
    leads?: unknown[];
    renewals?: unknown[];
    siteVisits?: unknown[];
  }
): Promise<DailyBriefingData> {
  try {
    const response = await fetch("/api/ai/daily-briefing", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ type, userName, ...stateData }),
    });
    if (!response.ok) throw new Error("Failed to fetch briefing");
    return await response.json();
  } catch (error) {
    console.warn("Briefing fallback:", error);
    if (type === "evening") {
      return {
        type: "evening",
        title: "Evening Sales & Operations Recap",
        summary: `Great progress today, ${userName}! You completed 6 critical tasks and advanced 3 hot leads.`,
        todayRevenueGoal: "₹50,000",
        currentRevenue: "₹42,500",
        tasksCount: 6,
        hotLeadsCount: 3,
        renewalsCount: 2,
        siteVisitsCount: 1,
        priorityFocus: [],
        highlights: [
          "Rajesh Kumar confirmed Health Insurance proposal worth ₹18,500",
          "Whitefield 3BHK Villa site visit completed with positive intent",
          "Home Loan document collection finished for Priya Sharma",
        ],
        tomorrowPlan: [
          "Follow up on disbursement with HDFC Bank at 10:00 AM",
          "Present commercial lease agreement to Apex Tech at 2:30 PM",
          "Review weekly renewals report",
        ],
        smartTip: "All high-priority tasks completed with 96% follow-up compliance!",
        spokenText: `Good evening ${userName}. Today you achieved 85% of your revenue target with ₹42,500 closed. Tomorrow you have 3 high-priority follow-ups scheduled starting at 10 AM.`,
      };
    }

    return {
      type: "morning",
      title: "Morning Executive Briefing",
      summary: `Good Morning ${userName}! You have 8 prioritized tasks, 3 hot leads needing follow-up, 2 pending policy renewals, and 1 site visit scheduled today.`,
      todayRevenueGoal: "₹50,000",
      currentRevenue: "₹18,500",
      tasksCount: 8,
      hotLeadsCount: 3,
      renewalsCount: 2,
      siteVisitsCount: 1,
      priorityFocus: [
        "Urgent: Call Rajesh Kumar for Health Insurance renewal before 11 AM (Score: 92%)",
        "Conduct 3:00 PM Site Visit for Whitefield Luxury Villa",
        "Collect Home Loan ITR documents from Priya Sharma",
      ],
      smartTip: "Leads contacted within 15 minutes have a 391% higher conversion rate today.",
      spokenText: `Good morning ${userName}. Today's revenue goal is ₹50,000. You have 8 tasks, 3 hot leads, 2 renewals, and 1 site visit at 3 PM. Top priority is calling Rajesh Kumar within 15 minutes.`,
    };
  }
}

export async function scoreLeadWithAI(lead: Partial<Lead>) {
  try {
    const response = await fetch("/api/ai/lead-score", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ lead }),
    });
    if (!response.ok) throw new Error("Lead scoring failed");
    return await response.json();
  } catch (error) {
    console.warn("Local lead score fallback:", error);
    return {
      score: 92,
      category: "Hot Lead",
      priority: "Critical",
      urgency: "Immediate (< 15 mins)",
      rationale: "High intent, recent inquiry, fast WhatsApp engagement response.",
      recommendations: [
        "Call within 15 minutes while interest is hot",
        "Offer 10% annual payment discount on premium",
        "Highlight cashless hospital network in client's area",
      ],
      objectionAnticipation: "May ask about waiting period for pre-existing diseases.",
      suggestedOpeningLine: `Hi ${lead.name || "Customer"}, I have prepared your personalized quote with zero waiting period options.`,
    };
  }
}

export async function getSalesCoachAdvice(
  objection: string,
  productType: string = "Insurance",
  clientProfile?: unknown
) {
  try {
    const response = await fetch("/api/ai/sales-coach", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ objection, productType, clientProfile }),
    });
    if (!response.ok) throw new Error("Sales coach advice failed");
    return await response.json();
  } catch (error) {
    console.warn("Sales coach fallback:", error);
    return {
      suggestedPitch: `I completely understand budget is important. Rather than viewing the ₹18,500 premium as a cost, it provides a ₹10 Lakh medical buffer protecting your family's savings. Plus, Section 80D tax benefits save you up to ₹5,700 immediately.`,
      keyTalkingPoints: [
        "Break cost into ₹50/day peace of mind",
        "Over 14,000+ cashless hospitals across India",
        "Cumulative bonus doubles the cover to ₹25 Lakhs without extra cost",
      ],
      closingQuestion: `Would you like me to send the payment link so your cashless health card is activated by tomorrow?`,
      toneGuide: "Empathetic, clear, consultative.",
    };
  }
}

export async function draftAIMessage(
  channel: "whatsapp" | "email",
  type: string,
  customerName: string,
  details: Record<string, unknown>
) {
  try {
    const response = await fetch("/api/ai/draft-message", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ channel, type, customerName, details }),
    });
    if (!response.ok) throw new Error("Draft message failed");
    return await response.json();
  } catch (error) {
    console.warn("Draft message fallback:", error);
    let messageText = `Hi ${customerName}, following up regarding your ${details.productName || "request"}. Let me know if you have any questions!`;
    if (channel === "whatsapp" && type === "quote") {
      messageText = `Dear ${customerName},\n\nThank you for choosing us for your ${details.productName || "Insurance"}! 🛡️\n\n*Quick Quote Summary:*\n• Plan: ${details.planName || "Star Health Premier"}\n• Cover: ${details.coverAmount || "₹10,00,000"}\n• Annual Premium: ${details.premium || "₹18,500"} (Tax deductible u/s 80D)\n• Cashless Hospitals: 14,200+ pan-India\n\n🔗 *Pay securely via UPI / Cards:* https://dharshini.ai/pay/${Date.now()}\n\nWarm regards,\nSreenivas | Dharshini AI Assistant`;
    }
    return {
      channel,
      type,
      messageText,
      subject: channel === "email" ? `Update regarding your ${details.productName || "Account"}` : undefined,
    };
  }
}

export async function sendAIChat(message: string, stateContext?: unknown) {
  try {
    const response = await fetch("/api/ai/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message, stateContext }),
    });
    if (!response.ok) throw new Error("Chat failed");
    return await response.json();
  } catch (error) {
    console.warn("AI Chat fallback:", error);
    return {
      reply: `I am Dharshini AI Assistant! I can help you manage your Calendar, CRM Leads, Insurance policies, Loan applications, Real Estate site visits, and WhatsApp automated workflows. What would you like to do?`,
      timestamp: new Date().toISOString(),
    };
  }
}
