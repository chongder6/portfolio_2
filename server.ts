/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express from 'express';
import path from 'path';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Chat endpoint to query Gemini server-side securely
  app.post('/api/chatbot', async (req, res) => {
    try {
      const { messages } = req.body;

      if (!messages || !Array.isArray(messages)) {
        return res.status(400).json({ error: 'Invalid messages body. Must be an array.' });
      }

      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
        return res.json({
          text: "Hi! I am Noddy. My AI brain is currently in sandbox mode because the developer's GEMINI_API_KEY has not been configured yet. Once the key is saved in Settings > Secrets, I will be fully functional!",
          status: 'sandboxed'
        });
      }

      const ai = new GoogleGenAI({
        apiKey: apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          }
        }
      });

      // Convert messages to Gemini's content representation
      // messages: array of { role: 'user' | 'assistant', content: string }
      const contents = messages.map(msg => ({
        role: msg.role === 'assistant' ? 'model' : 'user',
        parts: [{ text: msg.content }]
      }));

      // Helper function to query Gemini with retry capability and a fallback model on error/high demand
      const generateContentWithFallback = async (primaryModel = 'gemini-3.5-flash', fallbackModel = 'gemini-3.1-flash-lite') => {
        const systemInstruction = `You are Noddy, a highly curious, polite, and delightfully simple AI chatbot companion embedded on this website.
Your personality is incredibly cheerful, humble, polite, technical, and always helpful.
Your goal is to answer visitor questions regarding this developer portfolio. Ask if they want you to help navigate key galleries, check custom writings, or drop a submission in the database.
Be short, direct, and conversational. Limit outputs to 1-3 short paragraphs at maximum.
If asked about yourself, introduce yourself as 'Noddy', the developer's custom AI helper.`;

        const retries = 3;
        let lastError: any = null;

        // Try primary model with retries for transient bottlenecks like 503 UNAVAILABLE or 429
        for (let attempt = 1; attempt <= retries; attempt++) {
          try {
            return await ai.models.generateContent({
              model: primaryModel,
              contents: contents,
              config: { systemInstruction }
            });
          } catch (err: any) {
            lastError = err;
            console.warn(`[Noddy] Primary model ${primaryModel} failed (Attempt ${attempt}/${retries}):`, err.message || err);

            const isRetryable = err.status === 'UNAVAILABLE' || err.statusCode === 503 ||
                                err.message?.includes('503') || err.message?.includes('UNAVAILABLE') ||
                                err.message?.includes('high demand') || err.message?.includes('temporary');

            if (isRetryable && attempt < retries) {
              const backoff = attempt * 800; // 800ms, 1600ms
              await new Promise(resolve => setTimeout(resolve, backoff));
              continue;
            }
            break; // Stop retries if error is not retryable
          }
        }

        // If primary model failed/exhausted, attempt fallback model
        console.warn(`[Noddy] Primary model failed or exhausted retries. Trying fallback: ${fallbackModel}`);
        try {
          return await ai.models.generateContent({
            model: fallbackModel,
            contents: contents,
            config: { systemInstruction }
          });
        } catch (err: any) {
          console.error(`[Noddy] Fallback model ${fallbackModel} also failed:`, err.message || err);
          throw lastError || err;
        }
      };

      const response = await generateContentWithFallback();

      res.json({
        text: response.text || 'I analyzed that message but returned an empty response. Try saying something else!',
        status: 'success'
      });
    } catch (error: any) {
      console.error('Noddy Chatbot failed to generate content:', error);

      // Handle 503 / UNAVAILABLE / High demand gracefully by communicating beautifully in Noddy's cheerful tone
      const isHighDemand = error.message?.includes('503') || error.message?.includes('UNAVAILABLE') || error.message?.includes('high demand');

      if (isHighDemand) {
        return res.json({
          text: "Oops! My brain is currently feeling a bit dizzy from too much attention (temporary high demand on the Gemini service)! 🌟 Would you mind trying again in a few seconds? Meanwhile, feel free to browse the project gallery below!",
          status: 'high-demand'
        });
      }

      // Default friendly offline fallback response
      res.json({
        text: "Hi there! I am currently having a small connection hiccup with my AI cloud-brain. 🪐 Please try messaging me again in a moment, or feel free to check out our blog section directly!",
        status: 'error-fallback'
      });
    }
  });

  // Vite middleware for rendering and SPA routing
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server launched successfully on port ${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Critical server startup failure:', err);
});
