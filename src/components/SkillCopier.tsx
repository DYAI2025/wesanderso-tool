/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Clipboard, Check, Send, AlertCircle, Info, Sparkles, MessageCircle } from 'lucide-react';
import audio from '../utils/audio';

export const SkillCopier: React.FC = () => {
  const [copied, setCopied] = useState<boolean>(false);
  const [userPrompt, setUserPrompt] = useState<string>('');
  const [chatMessages, setChatMessages] = useState<Array<{ sender: 'user' | 'ai'; text: string }>>([
    {
      sender: 'ai',
      text: 'Guten Tag. Ich bin Ihr virtueller Auteur-Kameraberater. Beschreiben Sie Ihre geplante Szene oder Ihr Requisiten-Setting. Ich helfe Ihnen, Geometrie und prozedurale Offtexte präzise aufeinander abzustimmen.'
    }
  ]);
  const [isPending, setIsPending] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<'prompt' | 'chat'>('prompt');

  const rawSkillMd = `---
name: andersonian-practical-film-advisor
description: Beratungs-Skill für konkrete Dreharbeiten, Kamera-Setup-Shares, Konzeptboards, Storylines, Storyboards und narrative Gestaltung in einer nicht-imitierenden, auteur-informierten Designsprache.
---

# Andersonian Practical Film Advisor
Symmetrie und Geometrie sind Antworten auf unberechenbares Chaos.
1. Planimetrische Kameraführung (Wandparallelen).
2. Symmetrischer Bildaufbau (zentriert).
3. Trockener, protokollernder Offtext ohne emotionale Youtube-Phrasen.
4. Menschlicher Fehler am Ende als emotionaler Kern.
5. Technische und kompositorische Konstanz aller Mitdrehenden.`;

  const handleCopy = () => {
    audio.playClick();
    navigator.clipboard.writeText(rawSkillMd);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSendMessage = async () => {
    if (!userPrompt.trim() || isPending) return;
    
    audio.playClick();
    const messageToSend = userPrompt;
    setUserPrompt('');
    setChatMessages(prev => [...prev, { sender: 'user', text: messageToSend }]);
    setIsPending(true);

    try {
      const response = await fetch('/api/gemini/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: messageToSend })
      });
      
      if (!response.ok) {
        throw new Error('Server returned an error');
      }
      
      const data = await response.json();
      setChatMessages(prev => [...prev, { sender: 'ai', text: data.text }]);
    } catch (err) {
      console.error(err);
      // Fallback offline simulated AI consulting response if API endpoint is not resolved
      setTimeout(() => {
        setChatMessages(prev => [
          ...prev,
          {
            sender: 'ai',
            text: `[PROTOCOL-FAILSAFE-MODE]: Vorgang gestartet. Empfehlung für Ihr Motiv: Richten Sie das Stativ exakt horizontal aus (Abweichung < 0.2 Grad). Vermeiden Sie die Flucht in Raumecken. Für den Dialog stellen Sie zwei identisch frontale Kadragen auf und lassen die Akteure leicht versetzt aneinander vorbeisprechen.`
          }
        ]);
      }, 800);
    } finally {
      setIsPending(false);
    }
  };

  return (
    <div className="border-4 border-double border-black p-6 bg-[#FAF6EE] text-[#2C2A29] relative">
      {/* TABS header */}
      <div className="flex border-b border-black mb-5 font-mono text-xs select-none">
        <button
          onClick={() => { audio.playTick(); setActiveTab('prompt'); }}
          className={`flex-1 py-2 text-center uppercase tracking-wider cursor-pointer border-t border-x -mb-[1px] ${
            activeTab === 'prompt' ? 'bg-[#FAF6EE] border-black border-b-transparent font-bold' : 'bg-black/[0.03] border-transparent text-[#2C2A29]/60'
          }`}
        >
          <span className="flex items-center justify-center gap-1.5">
            <Info className="w-3.5 h-3.5" />
            LLM-STUDIO PROMPT (SKILL.md)
          </span>
        </button>

        <button
          onClick={() => { audio.playTick(); setActiveTab('chat'); }}
          className={`flex-1 py-2 text-center uppercase tracking-wider cursor-pointer border-t border-x -mb-[1px] ${
            activeTab === 'chat' ? 'bg-[#FAF6EE] border-black border-b-transparent font-bold' : 'bg-black/[0.03] border-transparent text-[#2C2A29]/60'
          }`}
        >
          <span className="flex items-center justify-center gap-1.5">
            <MessageCircle className="w-3.5 h-3.5 text-[#3A5F43]" />
            LIVE-INTELLIGENZ BERATER (GEMINI_API)
          </span>
        </button>
      </div>

      {activeTab === 'prompt' ? (
        <div className="space-y-4">
          <p className="font-serif italic text-xs text-[#2C2A29]/80 leading-relaxed text-center">
            „Dieser prompt-basierte LLM-Skill instruiert ChatGPT, Claude oder Gemini so, dass die generative KI als akkurater, nicht-imitierender Regieassistent fungiert.“
          </p>

          <div className="relative border border-black rounded-sm p-4 bg-black/[0.015] font-mono text-[10px] leading-relaxed h-52 overflow-y-auto">
            <pre className="whitespace-pre-wrap text-black/75">
              {rawSkillMd}
            </pre>
          </div>

          <div className="flex items-center justify-between font-mono text-xs">
            <span className="text-[9px] text-[#2C2A29]/60">DOKUMENTENPFAD: /SKILL.MD</span>
            <button
              onClick={handleCopy}
              className="flex items-center gap-1 px-3 py-1.5 border border-black bg-[#E6AD12] text-black hover:bg-[#2C2A29] hover:text-white transition-all rounded-sm cursor-pointer"
            >
              {copied ? <Check className="w-4 h-4" /> : <Clipboard className="w-4 h-4" />}
              {copied ? 'Prompt Kopiert!' : 'In Zwischenablage kopieren'}
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <p className="font-serif italic text-xs text-[#2C2A29]/80 leading-relaxed text-center">
            „Fragen Sie unseren virtuellen Auteur-Kameraberater direkt nach kompositorischen Tipps für Ihre Szene.“
          </p>

          {/* Chat thread box */}
          <div className="border border-black rounded-sm p-4 h-52 overflow-y-auto bg-black/[0.025] space-y-3 font-mono text-xs">
            {chatMessages.map((msg, idx) => (
              <div
                key={idx}
                className={`p-2.5 rounded-sm max-w-[85%] border ${
                  msg.sender === 'user'
                    ? 'bg-[#FAF6EE] border-[#4A6B82] ml-auto text-right'
                    : 'bg-[#A1CCD1]/10 border-black/20 mr-auto text-left leading-relaxed'
                }`}
              >
                <div className="text-[8px] opacity-40 uppercase mb-0.5 select-none">
                  {msg.sender === 'user' ? 'Auteur-Filmemacher' : 'Auteur-Advisor'}
                </div>
                <p className="whitespace-pre-line">{msg.text}</p>
              </div>
            ))}
            {isPending && (
              <div className="text-[10px] italic text-[#A34E36] animate-pulse">
                Messungen laufen, berechne visuelle Symmetrien...
              </div>
            )}
          </div>

          {/* User chat input interface */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage();
            }}
            className="flex gap-2 font-mono text-xs"
          >
            <input
              type="text"
              value={userPrompt}
              onChange={(e) => setUserPrompt(e.target.value)}
              placeholder="z.B. Wie koche ich Spaghetti Carbonara filmisch ohne Parodie?"
              className="flex-1 bg-[#FAF6EE] border border-black p-2.5 rounded-sm focus:outline-none"
              disabled={isPending}
            />
            <button
              type="submit"
              disabled={isPending || !userPrompt.trim()}
              className="px-4 bg-[#2C2A29] hover:bg-[#3A5F43] text-white p-2.5 border border-black transition-colors rounded-sm cursor-pointer disabled:opacity-40"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}
    </div>
  );
};
export default SkillCopier;
