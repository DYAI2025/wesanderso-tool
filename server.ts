/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express from 'express';
import path from 'path';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Share-ready endpoint to query Gemini server-side using modern SDK
app.post('/api/gemini/generate', async (req, res) => {
  try {
    const { prompt } = req.body;
    
    if (!prompt) {
      return res.status(400).json({ error: 'Missing prompt parameter' });
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
      // Return a graceful matching auteur mock payload if key is unconfigured
      return res.json({
        text: `[OFFLINE PROTOCOL FAILURE]: Keine gültige API-Verbindung detektiert.
        
        System-Ordnungsempfehlung für Ihre Eingabe: Ostentativ parallel ausgerichtete Kamera (Abweichung < 0.2 Grad). Reißpapier und staubige Kartons symmetrisch anordnen (Knolling). Im Offtext auf unruhige Adjektive verzichten. Richten Sie Ihr Stativ flach auf Höhe der Tischkante aus.`
      });
    }

    // Lazy load generative client
    const ai = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });

    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: prompt,
      config: {
        systemInstruction: `Du bist der "Andersonian Practical Film Advisor". Du berätst Filmemacher dabei, ihre Alltagszenarien in eine geordnete, zentrierte, melancholisch-komische und visuell präzise Gestaltungsbahn zu bändigen (anderson-artig, aber OHNE jemals Wes Anderson namentlich zu imitieren oder Klischees wie "gelbe Ferngläser", "rote Mützen" oder Kopien aus "Grand Budapest Hotel" zu nutzen). 
        Antworte TROCKEN, prozedural, bürokratisch-präzise wie ein distanzierter Chronist. Nenne Messwerte, Uhrzeiten, konkrete Stativ- und Kompositionsgesetze (0-Grad horizontal parallel zur Wand, Grid und Gitterlinien einschalten, hoher Tiefenschärfe f/5.6 statt verschwommenes f/1.2). Baue am Ende deiner Vorschläge immer einen kleinen menschlichen Makel ein, um die Perfektion tröstlich zu brechen.`,
        temperature: 0.7,
      },
    });

    res.json({ text: response.text });
  } catch (error: any) {
    console.error('Gemini API Error:', error);
    res.status(500).json({ error: error.message || 'Internal Server Error' });
  }
});

// Vite Middleware Injection for Dev Mode vs Production Serving
async function startServer() {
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
    console.log(`[ANDERSONIAN OPERATOR]: Server listening on port ${PORT}`);
  });
}

startServer();
