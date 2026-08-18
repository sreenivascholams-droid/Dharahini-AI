import express from "express";
import path from "path";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";
import { createServer as createViteServer } from "vite";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json({ limit: "10mb" }));

// Initialize Google GenAI client
const apiKey = process.env.GEMINI_API_KEY;
const ai = apiKey
  ? new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    })
  : null;

// Health check
app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", aiEnabled: Boolean(ai), timestamp: new Date().toISOString() });
});

// Helper for calling Gemini safely
async function generateAIResponse(prompt: string, systemInstruction?: string, isJson: boolean = false) {
  if (!ai) {
    throw new Error("GEMINI_API_KEY is not configured on the server");
  }
  const config: Record<string, unknown> = {};
  if (systemInstruction) {
    config.systemInstruction = systemInstruction;
  }
  if (isJson) {
    config.responseMimeType = "application/json";
  }

  const response = await ai.models.generateContent({
    model: "gemini-3.7-flash",
    contents: prompt,
    config,
  });

  return response.text;
}

// 1. AI Voice Command Processing
app.post("/api/ai/voice-command", async (req, res) => {
  try {
    const { command, context } = req.body;
    if (!command) {
      return res.status(400).json({ error: "Command is required" });
    }

    if (!ai) {
      // Fallback intent parser when no API key
      const lower = command.toLowerCase();
      let intent = "general";
      let spokenResponse = `Understood: "${command}". I'm ready to assist you.`;
      let actionType = "none";
      let payload: Record<string, unknown> = {};

      if (lower.includes("call")) {
        const name = command.replace(/hey dharshini,?/i, "").replace(/call/i, "").trim();
        intent = "call";
        actionType = "open_call";
        spokenResponse = `Initiating call to ${name || "Rajesh"}...`;
        payload = { contactName: name || "Rajesh Kumar", phone: "+91 98765 43210" };
      } else if (lower.includes("meeting") || lower.includes("calendar") || lower.includes("appointment")) {
        intent = "calendar";
        actionType = "create_meeting";
        spokenResponse = `Creating meeting in your calendar for tomorrow at 11:00 AM.`;
        payload = { title: "Client Strategy Meeting", date: "Tomorrow", time: "11:00 AM", category: "Meeting Reminder" };
      } else if (lower.includes("lead") || lower.includes("insurance")) {
        intent = "lead";
        actionType = "create_lead";
        spokenResponse = `Opening new Health Insurance lead form. Ready for details.`;
        payload = { industry: "Insurance", leadType: "Health Insurance", score: 90 };
      } else if (lower.includes("whatsapp") || lower.includes("message")) {
        intent = "whatsapp";
        actionType = "open_whatsapp";
        spokenResponse = `Opening WhatsApp to send quick reminder to the customer.`;
        payload = { message: "Hello! Quick reminder regarding your pending policy renewal." };
      } else if (lower.includes("dashboard") || lower.includes("crm")) {
        intent = "navigation";
        actionType = "navigate_view";
        spokenResponse = `Switching to CRM Dashboard.`;
        payload = { view: "dashboard" };
      }

      return res.json({
        recognizedText: command,
        intent,
        actionType,
        payload,
        spokenResponse,
      });
    }

    const systemPrompt = `You are DHARSHINI, a high-performance Executive AI Voice Assistant for Business, CRM, Insurance, Loans, Real Estate, Productivity & Sales Automation.
Analyze the user's voice command and extract structured action and a natural, crisp spoken audio response.
Return ONLY valid JSON matching this schema:
{
  "recognizedText": string,
  "intent": "call" | "create_meeting" | "show_calendar" | "create_lead" | "create_task" | "send_whatsapp" | "open_view" | "briefing" | "sales_coach" | "general",
  "actionType": "open_call" | "create_meeting" | "navigate_view" | "create_lead" | "create_task" | "open_whatsapp" | "open_email" | "speak_briefing" | "none",
  "spokenResponse": string (concise, warm, professional, suitable for speech synthesis),
  "payload": {
    "view"?: string ("dashboard" | "calendar" | "tasks" | "leads" | "customers" | "insurance" | "loans" | "realestate" | "whatsapp" | "email" | "calls" | "coach" | "reports"),
    "contactName"?: string,
    "phoneNumber"?: string,
    "title"?: string,
    "date"?: string,
    "time"?: string,
    "leadType"?: string,
    "industry"?: string,
    "message"?: string,
    "notes"?: string
  }
}`;

    const prompt = `Current Context: ${JSON.stringify(context || {})}
User Voice Command: "${command}"`;

    const aiResult = await generateAIResponse(prompt, systemPrompt, true);
    let parsed = {};
    try {
      parsed = JSON.parse(aiResult || "{}");
    } catch {
      parsed = {
        recognizedText: command,
        intent: "general",
        actionType: "none",
        spokenResponse: aiResult || `I processed your request: ${command}`,
        payload: {},
      };
    }

    res.json(parsed);
  } catch (error) {
    console.error("Voice command error:", error);
    res.status(500).json({
      error: "Failed to process voice command",
      details: error instanceof Error ? error.message : String(error),
    });
  }
});

// 2. AI Daily Briefing Generator (Morning & Evening)
app.post("/api/ai/daily-briefing", async (req, res) => {
  try {
    const { type, userName = "Sreenivas", stats, tasks = [], leads = [], renewals = [], siteVisits = [] } = req.body;

    if (!ai) {
      if (type === "evening") {
        return res.json({
          title: "Evening Sales & Operations Recap",
          summary: `Great progress today, ${userName}! You completed 6 critical tasks and advanced 3 hot leads.`,
          metrics: {
            completedTasks: 6,
            closedRevenue: "₹42,500",
            targetAchievement: "85%",
            leadsContacted: 5,
          },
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
          spokenText: `Good evening ${userName}. Today you achieved 85% of your revenue target with ₹42,500 closed. Tomorrow you have 3 high-priority follow-ups scheduled starting at 10 AM.`,
        });
      }

      return res.json({
        title: "Morning Executive Briefing",
        summary: `Good Morning ${userName}! You have 8 prioritized tasks, 3 hot leads needing follow-up, 2 pending policy renewals, and 1 site visit scheduled today.`,
        metrics: {
          todayRevenueGoal: "₹50,000",
          tasksCount: 8,
          hotLeadsCount: 3,
          renewalsCount: 2,
          siteVisitsCount: 1,
        },
        priorityFocus: [
          "Urgent: Call Rajesh Kumar for Health Insurance renewal before 11 AM (Score: 92%)",
          "Conduct 3:00 PM Site Visit for Whitefield Luxury Villa",
          "Collect Home Loan ITR documents from Priya Sharma",
        ],
        smartTip: "Leads contacted within 15 minutes have a 391% higher conversion rate today.",
        spokenText: `Good morning ${userName}. Today's revenue goal is ₹50,000. You have 8 tasks, 3 hot leads, 2 renewals, and 1 site visit at 3 PM. Your top priority is calling Rajesh Kumar within 15 minutes.`,
      });
    }

    const systemPrompt = `You are DHARSHINI AI ASSISTANT, generating an executive daily briefing (type: ${type || "morning"}) for a business owner/sales leader.
Output strictly valid JSON with this format:
{
  "title": string,
  "summary": string,
  "metrics": object,
  "priorityFocus"?: string[],
  "highlights"?: string[],
  "tomorrowPlan"?: string[],
  "smartTip"?: string,
  "spokenText": string (a concise 3-sentence audio briefing for Dharshini to speak aloud)
}`;

    const prompt = `User: ${userName}
Briefing Type: ${type}
Stats: ${JSON.stringify(stats || {})}
Tasks: ${JSON.stringify(tasks.slice(0, 8))}
Hot Leads: ${JSON.stringify(leads.slice(0, 5))}
Renewals: ${JSON.stringify(renewals.slice(0, 5))}
Site Visits: ${JSON.stringify(siteVisits.slice(0, 3))}`;

    const result = await generateAIResponse(prompt, systemPrompt, true);
    const parsed = JSON.parse(result || "{}");
    res.json(parsed);
  } catch (error) {
    console.error("Daily briefing error:", error);
    res.status(500).json({ error: "Failed to generate briefing" });
  }
});

// 3. AI Lead Scoring & Sales Recommendation
app.post("/api/ai/lead-score", async (req, res) => {
  try {
    const { lead } = req.body;
    if (!lead) return res.status(400).json({ error: "Lead details required" });

    if (!ai) {
      const budget = lead.budget || lead.estimatedValue || 25000;
      return res.json({
        score: 92,
        category: "Hot Lead",
        priority: "Critical",
        urgency: "Immediate (Within 15 mins)",
        rationale: "High budget commitment, recent inquiry timestamp, active WhatsApp engagement.",
        recommendations: [
          "Call within 15 minutes while interest is at peak",
          "Send personalized quote with 2 tenure options (1-yr vs 3-yr)",
          "Highlight zero-claim bonus and cashless hospital network",
        ],
        objectionAnticipation: "May inquire about waiting period for pre-existing conditions.",
        suggestedOpeningLine: `Hi ${lead.name || "Customer"}, this is Sreenivas regarding the health insurance plan you requested. I have pre-calculated the maximum tax-saving quote for your family.`,
      });
    }

    const systemPrompt = `You are an elite Sales AI Engine. Analyze the given Lead and compute an accurate score (0-100), Priority tier (Hot, Warm, Cold), and tactical step-by-step recommendation.
Return ONLY valid JSON:
{
  "score": number,
  "category": "Hot Lead" | "Warm Lead" | "Cold Lead",
  "priority": "Critical" | "Important" | "Normal" | "Low",
  "urgency": string,
  "rationale": string,
  "recommendations": string[],
  "objectionAnticipation": string,
  "suggestedOpeningLine": string
}`;

    const result = await generateAIResponse(JSON.stringify(lead), systemPrompt, true);
    const parsed = JSON.parse(result || "{}");
    res.json(parsed);
  } catch (error) {
    console.error("Lead scoring error:", error);
    res.status(500).json({ error: "Failed to score lead" });
  }
});

// 4. AI Sales Coach & Objection Handler
app.post("/api/ai/sales-coach", async (req, res) => {
  try {
    const { clientQuery, objection, productType = "Insurance", clientProfile } = req.body;

    if (!ai) {
      return res.json({
        suggestedPitch: `I completely understand budget is top of mind. Rather than looking at the ₹15,000 premium as an expense, think of it as securing a ₹10 Lakh financial shield so a sudden medical emergency never dents your savings. Plus, you get up to ₹75,000 tax deduction under Section 80D.`,
        keyTalkingPoints: [
          "Explain 100% Cashless hospital network nearby",
          "Break down cost into ₹41/day mindset",
          "Offer flexible quarterly or monthly payment schedule",
        ],
        closingQuestion: `Would you like me to reserve the cashless family floater policy today so the waiting period starts immediately?`,
        toneGuide: "Consultative, empathetic, assertive on value.",
      });
    }

    const systemPrompt = `You are DHARSHINI AI Sales Coach. You train sales professionals and business owners to close deals in Insurance, Loans, and Real Estate.
Provide actionable objection handling, pitch scripts, and closing closing questions.
Return ONLY valid JSON:
{
  "suggestedPitch": string,
  "keyTalkingPoints": string[],
  "closingQuestion": string,
  "toneGuide": string,
  "competitorDifferentiator"?: string
}`;

    const prompt = `Product / Industry: ${productType}
Client Objection: "${objection || clientQuery}"
Client Profile: ${JSON.stringify(clientProfile || {})}`;

    const result = await generateAIResponse(prompt, systemPrompt, true);
    const parsed = JSON.parse(result || "{}");
    res.json(parsed);
  } catch (error) {
    console.error("Sales coach error:", error);
    res.status(500).json({ error: "Failed to get coach advice" });
  }
});

// 5. AI Message / WhatsApp / Email Drafter
app.post("/api/ai/draft-message", async (req, res) => {
  try {
    const { channel = "whatsapp", type = "quote", customerName = "Rajesh", details = {} } = req.body;

    if (!ai) {
      let draft = "";
      if (type === "quote") {
        draft = `Dear ${customerName},\n\nThank you for choosing us for your ${details.productName || "Insurance"} requirements! 🛡️\n\n*Quick Summary:*\n• Plan: ${details.planName || "Comprehensive Health Shield"}\n• Cover: ${details.coverAmount || "₹10,00,000"}\n• Annual Premium: ${details.premium || "₹14,999"} (Tax deductible u/s 80D)\n• Cashless Hospitals: 12,000+ pan-India\n\n🔗 Click here to review & approve: https://dharshini.ai/quote/${Date.now()}\n\nBest regards,\nSreenivas | Dharshini Business Solutions`;
      } else if (type === "reminder") {
        draft = `Hi ${customerName}, gentle reminder that your ${details.policyName || "Policy"} renewal of ${details.amount || "₹12,500"} is due on ${details.dueDate || "tomorrow"}. Renew today to maintain uninterrupted cashless coverage! 🌟`;
      } else if (type === "location") {
        draft = `Hello ${customerName}, here is the GPS pin & details for our scheduled site visit today at ${details.time || "3:00 PM"}:\n📍 Location: Prestige Lakeside Habitat, Whitefield\n🚗 Google Maps: https://maps.google.com/?q=12.9698,77.7499\nLooking forward to meeting you!`;
      } else {
        draft = `Hi ${customerName}, hope you are doing well! Following up regarding our discussion on ${details.topic || "your financial plan"}. Let me know if you have any questions.`;
      }

      return res.json({
        channel,
        type,
        messageText: draft,
        subject: channel === "email" ? `Follow-up: ${details.productName || "Your Customized Plan"} - Dharshini AI` : undefined,
      });
    }

    const systemPrompt = `You are DHARSHINI AI Assistant message generator. Craft highly professional, persuasive, and perfectly formatted messages for ${channel.toUpperCase()} (e.g. bolding key terms with asterisks for WhatsApp, or clean email with subject line).
Return ONLY valid JSON:
{
  "subject"?: string,
  "messageText": string,
  "callToAction": string
}`;

    const prompt = `Channel: ${channel}
Type: ${type}
Customer: ${customerName}
Details: ${JSON.stringify(details)}`;

    const result = await generateAIResponse(prompt, systemPrompt, true);
    const parsed = JSON.parse(result || "{}");
    res.json(parsed);
  } catch (error) {
    console.error("Draft message error:", error);
    res.status(500).json({ error: "Failed to draft message" });
  }
});

// 6. AI Interactive Chat Assistant
app.post("/api/ai/chat", async (req, res) => {
  try {
    const { message, history = [], stateContext } = req.body;
    if (!message) return res.status(400).json({ error: "Message is required" });

    if (!ai) {
      return res.json({
        reply: `I am Dharshini AI Assistant! I can help you manage your Calendar, CRM Leads, Insurance policies, Loan applications, Real Estate site visits, and WhatsApp automated workflows. How can I assist you with your operations today?`,
        suggestedActions: [
          "Show Hot Leads",
          "Schedule Meeting Tomorrow",
          "Check Pending Renewals",
          "Calculate Loan EMI",
        ],
      });
    }

    const systemInstruction = `You are DHARSHINI AI ASSISTANT, an intelligent copilot powering personal productivity, CRM, voice AI, business automation, insurance, loans, and real estate management.
You communicate in a warm, polite, highly professional executive tone.
You have real-time visibility into the user's CRM and productivity state.
Context: ${JSON.stringify(stateContext || {})}`;

    const chat = ai.chats.create({
      model: "gemini-3.7-flash",
      config: { systemInstruction },
    });

    const response = await chat.sendMessage({ message });
    res.json({
      reply: response.text,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error("Chat error:", error);
    res.status(500).json({ error: "Failed to process chat" });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`DHARSHINI AI ASSISTANT server listening on port ${PORT}`);
  });
}

startServer();
