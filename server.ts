import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());

// In-Memory Database for Submissions (Newsletter & Inquiries)
const inquiries: any[] = [
  {
    id: "inq-initial",
    parentName: "Sarah Kemigisha",
    email: "sarah.k@gmail.com",
    phone: "0772-556633",
    childName: "Ethan Katende",
    childAge: "4",
    gradeInterest: "Pre-Primary",
    message: "Hello admissions. I am interested in scheduling a school tour for next Wednesday around 10:00 AM. Does the school shuttle pick up near Ggaba landing site?",
    type: "tour",
    date: new Date(Date.now() - 3600000 * 48).toISOString(), // 2 days ago
    status: "Scheduled"
  },
  {
    id: "inq-initial-2",
    parentName: "Robert Muyanja",
    email: "robert.m@gmail.com",
    phone: "0701-334411",
    childName: "Clara Nakato",
    childAge: "7",
    gradeInterest: "Primary 2",
    message: "We are relocating from Entebbe to Munyonyo. I request details about requirements for children entering Primary 2. Thank you.",
    type: "admission",
    date: new Date(Date.now() - 3600000 * 12).toISOString(), // 12 hours ago
    status: "Received"
  }
];

const newsletterSubscribers: any[] = [
  { id: "sub-1", email: "info@kampalaparents.co.ug", date: new Date().toISOString() },
  { id: "sub-2", email: "mugasha.grace@yahoo.com", date: new Date().toISOString() }
];

// Lazy initialization of Gemini API
let aiClient: GoogleGenAI | null = null;
function getGemini(): GoogleGenAI {
  if (!aiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (!key) {
      throw new Error("GEMINI_API_KEY is not defined in the environment secrets.");
    }
    aiClient = new GoogleGenAI({
      apiKey: key,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

// System Instruction for AI Admissions Assistant
const AI_SYSTEM_INSTRUCTION = `
You are the official AI Admissions Assistant for Mild Care Parents School Munyonyo, Kampala, Uganda. 
Your goal is to assist parents with detailed, reassuring, clear, and high-converting answers.
Always speak with warmth, professional confidence, local awareness, and empathy.

Key School Information to Use (Strictly adhere to these facts):
- Location: Ggaba-Munyonyo Road, near Speke Resort, Munyonyo, Kampala, Uganda. It is near famous landmarks like the Speke Resort Munyonyo and the Lake Victoria coastline.
- Programs Offered:
  1. Nursery Section (Ages 2-3) - Play-rich environment, potty training support, Montessori touch, 1:8 teacher-to-student ratio. Tuition: UGX 950,000 per term.
  2. Pre-Primary Section (Ages 4-5) - Focus on early phonics, arithmetic tracing, global confidence, 1:12 teacher ratio. Tuition: UGX 1,150,000 per term.
  3. Primary Section (Grades 1-6) - Focus on analytical mathematics, English reading, Integrated Science, Social Studies, ICT coding, computer lab, swimming, debate. 1:18 teacher ratio, max 24 students per classroom. Tuition: UGX 1,350,000 per term.
- Nutrition: Meals are fully included in tuition (healthy morning porridge with milk, fruits, and a heavy three-course cooked lunch with local foods like matooke, g-nuts base, beef, chicken, watermelon). No toxic chemical additives.
- Transportation: School shuttle vans are available covering surrounding suburbs (Munyonyo, Ggaba, Buziga, Bunga, Kansanga, Kabalagala, Makindye).
- Sibling Discounts: 10% on tuition for the 2nd sibling, 15% for the 3rd and subsequent siblings enrolled concurrently.
- CTAs to encourage: Recommend they "Schedule a Tour" using our online portal, or fill out the "Online Enrollment Application" in the Admissions section, or submit their details to speak to our Registrar, Arthur Ssemwogerere.

Structure your responses using clear bullet points. Avoid mentioning internal implementation details or technical jargon. Keep replies digestible for a busy Ugandan or international parent. Be encouraging about tours and the nursery's high-standard hygiene! When asked about other schools, emphasize our play-based early foundation and low teacher-student ratios.
`;

// API routes FIRST
app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

// GET custom info for UI
app.get("/api/school-info", (req, res) => {
  res.json({
    name: "Mild Care Parents School Munyonyo",
    location: "Kampala, Uganda",
    contacts: {
      phone: "+256 701 445588",
      email: "admissions@mildcareparents.ug",
      hours: "Monday - Friday: 7:30 AM - 5:00 PM"
    }
  });
});

// GET all inquiries
app.get("/api/inquiries", (req, res) => {
  res.json(inquiries);
});

// POST inquiry
app.post("/api/inquiries", (req, res) => {
  const { parentName, email, phone, childName, childAge, gradeInterest, message, type } = req.body;
  if (!parentName || !email || !phone) {
    return res.status(400).json({ error: "Name, email, and phone number are required." });
  }

  const newInquiry = {
    id: `inq-${Date.now()}`,
    parentName,
    email,
    phone,
    childName: childName || "Not scheduled yet",
    childAge: childAge || "Not specified",
    gradeInterest: gradeInterest || "General Inquiry",
    message: message || "No message.",
    type: type || "general",
    date: new Date().toISOString(),
    status: "Received"
  };

  inquiries.unshift(newInquiry);
  res.status(201).json({ success: true, data: newInquiry });
});

// Get/post newsletters
app.get("/api/newsletter", (req, res) => {
  res.json(newsletterSubscribers);
});

app.post("/api/newsletter", (req, res) => {
  const { email } = req.body;
  if (!email || !email.includes("@")) {
    return res.status(400).json({ error: "Please apply a valid email address." });
  }

  const newSub = {
    id: `sub-${Date.now()}`,
    email,
    date: new Date().toISOString()
  };

  newsletterSubscribers.unshift(newSub);
  res.status(201).json({ success: true, data: newSub });
});

// AI Chatbot endpoint proxying Gemini
app.post("/api/chat", async (req, res) => {
  try {
    const { message, history } = req.body;
    if (!message) {
      return res.status(400).json({ error: "Prompt message is empty." });
    }

    const ai = getGemini();

    const formattedContents: any[] = [];
    if (history && history.length > 0) {
      history.forEach((h: any) => {
        formattedContents.push({
          role: h.role === "user" ? "user" : "model",
          parts: [{ text: h.content }]
        });
      });
    }

    formattedContents.push({
      role: "user",
      parts: [{ text: message }]
    });

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: formattedContents,
      config: {
        systemInstruction: AI_SYSTEM_INSTRUCTION,
        temperature: 0.7,
        topP: 0.9,
      }
    });

    const reply = response.text || "Our Admissions Desk is online. Let us know how we can support you.";
    res.json({ success: true, response: reply });
  } catch (err: any) {
    console.error("Gemini Chat API Error:", err.message);
    res.json({
      success: false,
      response: "Hello! Our Gemini-powered system is resolving details. You can speak to Director Florence immediately at +256 701 445588 or schedule a physical school tour on our admissions tab! " + (err.message || "")
    });
  }
});

// Vite middleware setup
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
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Express custom server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
