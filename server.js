import express from 'express';
import cors from 'cors'; // CRITICAL: Allow Angular to connect
import { GoogleGenAI } from "@google/genai";
import 'dotenv/config';

const app = express();
const port = process.env.PORT || 3000;

// Middleware
app.use(cors()); // Permits requests from http://localhost:4200
app.use(express.json());

const ai = new GoogleGenAI({
  apiKey: process.env.GOOGLE_API_KEY,
});

/**
 * Standard Chat Endpoint
 */
app.post('/api/chat', async (req, res) => {
  const { prompt } = req.body;

  if (!prompt) return res.status(400).json({ error: "Prompt is required" });

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash', 
      contents: [{ role: 'user', parts: [{ text: prompt }] }],
      generationConfig: {
        temperature: 0.7,
        maxOutputTokens: 1000,
      }
    });

    // Match the key 'message' used in your Angular PracticeService
    res.json({ message: response.text }); 

  } catch (error) {
    console.error("Gemini Error:", error);
    res.status(500).json({ message: "AI connection failed. Check backend logs." });
  }
});

app.listen(port, () => {
  console.log(`🚀 Node.js Backend active at http://localhost:${port}`);
});