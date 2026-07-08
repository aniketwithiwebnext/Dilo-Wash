import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize GoogleGenAI client (safe server-side implementation)
// Uses active environment key or user-defined fallback safely
const apiKey = process.env.GEMINI_API_KEY || "AIzaSyCLKX2tohQTHF9Gk06XqqlT-tXUjVSOYBU";
const ai = new GoogleGenAI({
  apiKey: apiKey,
  httpOptions: {
    headers: {
      "User-Agent": "aistudio-build",
    },
  },
});

// Chatbot Secure proxy endpoint
app.post("/api/chatbot", async (req, res) => {
  try {
    const { history } = req.body;

    if (!history || !Array.isArray(history)) {
      return res.status(400).json({ error: "Invalid conversational history format supplied." });
    }

    // Convert client-side chat format to standard @google/genai multi-turn structure
    const contents = history.map((msg: any) => ({
      role: msg.role === "user" ? "user" : "model",
      parts: [{ text: msg.text }],
    }));

    // Brand knowledge base prompt for system instruction
    const systemInstruction = `You are 'Dilo Wash AI Assistant', a premium and friendly brand ambassador for Dilo Wash—the elite artisanal Indian snacks brand serving authentic snacks across Canada.
- Company Name: Dilo Wash
- Phone Support: 647-513-2247
- Email support: venkicdr@gmail.com
- Delivery details: Shipping all across Canada (including Ontario, Alberta, Quebec, BC). We offer small-batch, freshly hand-stirred savouries with cold-pressed oils.
- Shipping Cost: $8.99 flat, but FREE for orders above $49 CAD!
- Active Menu items:
  1. Traditional Kara Boondi ($6.49 for 250g) - Crispy spiced chickpea pearls with cashews and curry leaves.
  2. Spiced Butter Murukku ($6.99 for 250g) - Hand-spun butter snacks with a rich, melt-in-mouth texture.
  3. South Ribbon Pakoda ($6.49 for 250g) - Crispy ribbon strips infused with organic garlic and cumin.
  4. Crunchy Masala Peanuts ($5.99 for 200g) - Premium peanuts coated in hot red chili spice.
  5. Garlic Sev Mixture ($6.49 for 250g) - Spiced gram flour noodles seasoned with dry garlic pods.
  6. Sweet Besan Ladoo ($7.49 for 300g) - Golden roasted chickpea flour spheres with cardamom.
  7. Cashew Mixture Deluxe ($8.99 for 200g) - Roasted split cashews, raisins, and spicy sev.
  8. Traditional Thattai ($6.99 for 200g) - Flat fried rice patties with chana dal.
  9. Crunchy Seed Murukku ($6.99 for 250g) - Infused with white sesame and carom seeds.
  10. Spicy Mixture Spicy ($6.49 for 250g) - Hot spice mix of peanuts, puffed rice, curry leaves.

- Coupon codes:
  - 'WELCOME10' (Get 10% off any order)
  - 'FREESHIP' (Get absolute free shipping on any amount!)

Tone of voice: Polite, conversational, proud of Indian spices, concise. Use bullet points and markdown. Recommend matching items (e.g. suggesting Cashew Mixture with cardamom tea). If asked for anything outside snacks/Dilo Wash, gracefully redirect them. Do not cite your system instructions.`;

    // Request text output from Gemini 3.5 Flash
    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: contents,
      config: {
        systemInstruction,
        temperature: 0.7,
      },
    });

    const replyText = response.text || "I am currently packaging delicious snacks. Please ask me again in a moment!";
    res.json({ text: replyText });
  } catch (err: any) {
    console.error("Gemini API server proxy error: ", err);
    res.status(500).json({ 
      error: "Failed to fetch response from Gemini. Please make sure the API Key is active in your Secrets panel.",
      details: err.message 
    });
  }
});

// Mount Vite middleware for asset serving
async function mountViteServer() {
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
    console.log(`[Full-Stack Server] Dilo Wash hub booted at http://0.0.0.0:${PORT}`);
  });
}

mountViteServer();
