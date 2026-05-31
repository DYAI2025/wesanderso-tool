/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Type, Sparkles, Clipboard, ArrowRightLeft, PenTool, CheckCircle } from 'lucide-react';
import audio from '../utils/audio';

interface NarrativeDryifierProps {
  initialDirtyText: string;
  initialDryText: string;
  onPushToStoryboard: (drytext: string) => void;
  activeShotNum: number;
}

export const NarrativeDryifier: React.FC<NarrativeDryifierProps> = ({
  initialDirtyText,
  initialDryText,
  onPushToStoryboard,
  activeShotNum
}) => {
  const [dirtyText, setDirtyText] = useState<string>('');
  const [dryText, setDryText] = useState<string>('');
  const [isTyping, setIsTyping] = useState<boolean>(false);
  const [visibleDryText, setVisibleDryText] = useState<string>('');
  const [copied, setCopied] = useState<boolean>(false);
  const [pushed, setPushed] = useState<boolean>(false);

  useEffect(() => {
    setDirtyText(initialDirtyText || '');
    setDryText(initialDryText || '');
    setVisibleDryText(initialDryText || '');
  }, [initialDirtyText, initialDryText]);

  // Handle Typewriter effect
  const startTypewriterEffect = (fullText: string) => {
    setIsTyping(true);
    setVisibleDryText('');
    let idx = 0;
    
    // speed adjusted for faster typing but noticeable mechanical tick
    const interval = setInterval(() => {
      if (idx < fullText.length) {
        const char = fullText.charAt(idx);
        setVisibleDryText(prev => prev + char);
        if (idx % 2 === 0) {
          audio.playTick();
        }
        idx++;
      } else {
        clearInterval(interval);
        setIsTyping(false);
      }
    }, 20);
  };

  const handleDryifyText = () => {
    audio.playClick();
    if (!dirtyText.trim()) return;

    // Direct translation logic based on rule-based auteur vocabulary when offline
    // Let's create a solid algorithmic translator for instant high-quality, hilarious translations!
    const text = dirtyText.toLowerCase();
    let result = '';

    if (text.includes('schrecklich') || text.includes('katastrophe') || text.includes('hässlich') || text.includes('krise')) {
      result = 'Bestandsprotokoll: Der visuelle Zustand weicht signifikant von der geometrischen Soll-Symmetrie ab. Mängelstelle detektiert.';
    } else if (text.includes('leute') || text.includes('guys') || text.includes('follower')) {
      result = 'Mitteilung an das nachgelagerte Archivkomitee. Vorgang eingeleitet.';
    } else if (text.includes('oh mein gott') || text.includes('omg') || text.includes('krass')) {
      result = 'Ereignis-Registrierung: Ein unerwarteter Impuls veränderte die Statik des Raumes um schätzungsweise drei Millimeter.';
    } else if (text.includes('heute') || text.includes('tot') || text.includes('müde')) {
      result = 'Physisches Befinden des Akteurs: Minimale Vitalkraft, kompensiert durch geordnete Handgriffe.';
    } else if (text.includes('kaffee') || text.includes('rezept') || text.includes('kuchen')) {
      result = 'Sustentations-Protokoll: Zufuhr von thermisch erhitztem Extraktionsgut zur Nervenschonung.';
    } else if (text.includes('verloren') || text.includes('such') || text.includes('vergessen')) {
      result = 'Verlustanzeige: Eisenschlüssel 04 unauffindbar. Suchradius: Zweihundertundzehn Zentimeter horizontal.';
    } else if (text.includes('cool') || text.includes('megacool') || text.includes('heftig')) {
      result = 'Szenario-Evaluation: Befriedigend. Die Parallelachsen entsprechen den ästhetischen Richtlinien des Instituts.';
    } else {
      // General procedural translation helper
      result = `Auszug aus Protokollbuch: Die geometrische Ausrichtung der Szenerie wurde vollzogen. Zeitstempel hinterlegt.`;
    }

    // append chapter and stats to make it robustly bureau-precis
    const randChapter = Math.floor(Math.random() * 12) + 1;
    const statsStr = ` Kapitel ${randChapter}: Die Sachgüterbeobachtung. Registrierter Pulsschlag: Einundsiebzig Herzschläge pro Minute.`;
    
    const finalDryOutput = result + statsStr;
    setDryText(finalDryOutput);
    startTypewriterEffect(finalDryOutput);
    setPushed(false);
  };

  const handleApplyPreset = (dirty: string, dry: string) => {
    audio.playTick();
    setDirtyText(dirty);
    setDryText(dry);
    setVisibleDryText(dry);
    setPushed(false);
  };

  const handleCopyClipboard = () => {
    audio.playClick();
    navigator.clipboard.writeText(visibleDryText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleLocalPush = () => {
    audio.playClick();
    onPushToStoryboard(visibleDryText);
    setPushed(true);
    setTimeout(() => setPushed(false), 2000);
  };

  return (
    <div className="border-4 border-double border-black p-6 bg-[#FAF6EE] text-[#2C2A29] relative">
      <div className="flex items-center gap-2 border-b border-black pb-4 mb-5">
        <Type className="w-5 h-5 text-[#A34E36]" />
        <h2 className="font-display font-medium text-sm uppercase tracking-widest text-[#2C2A29]">
          DER OFFTEXT-BÜROKRATISIERER (DRY-IFY ENGINE)
        </h2>
      </div>

      <p className="font-serif italic text-xs text-[#2C2A29]/80 mb-4 leading-tight text-center">
        „Entziehe deiner Narration jegliche Youtube-Emotionalität und überführe sie in das nüchterne, präzise Sprecherprotokoll des distanzierten Chronisten.“
      </p>

      {/* Symmetrical split panes */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Left pane: Dirty Input */}
        <div className="flex flex-col justify-between">
          <div>
            <label className="block font-mono text-[10px] uppercase tracking-wider text-[#2C2A29]/65 mb-1.5 font-semibold">
              Klassischer Influencer- oder Vlog-Entwurf (Lärm)
            </label>
            <textarea
              rows={4}
              value={dirtyText}
              onChange={(e) => setDirtyText(e.target.value)}
              placeholder="Schreibe emotional, laut, enthusiastisch oder chaotisch..."
              className="w-full bg-[#FAF6EE] border border-black p-3 rounded-sm font-mono text-xs focus:outline-none resize-none focus:ring-1 focus:ring-black"
            />
          </div>

          <div className="mt-3.5 flex flex-col gap-2">
            <span className="text-[9px] font-mono uppercase text-[#2C2A29]/50 block">Vergleichs-Trainingsbeispiele:</span>
            
            <div className="grid grid-cols-1 gap-1.5">
              <button
                onClick={() => handleApplyPreset(
                  'Leute, das ist so ein krasses Projekt! Wir reißen jetzt die Tapete runter, oh mein Gott, das wird episch!',
                  'Vorgang 12: Tapetenentfernung. Staubbelastung: Hoch. Unter der Raufaser von 1994 formiert sich ein feuchtes Moos-Ökosystem.'
                )}
                className="text-[10px] font-mono text-left bg-black/[0.02] border border-black/20 hover:border-black p-2 rounded-sm truncate cursor-pointer uppercase tracking-tight text-[#2C2A29]/80 block"
              >
                1. Renovierungs-Hype → Sachbericht
              </button>
              
              <button
                onClick={() => handleApplyPreset(
                  'OMG Leute dieser Kaffee rettet heute mein Leben, ich habe so krass schlecht geschlafen und diese Tasse ist so süß!',
                  'Routine 01: Die Infusions-Therapie. Uhrzeit: Sieben Uhr zweiundvierzig. Wassertemperatur: Neunundachtzig Grad Celsius. Sechsundzwanzig Gramm Rohware benetzt.'
                )}
                className="text-[10px] font-mono text-left bg-black/[0.02] border border-black/20 hover:border-black p-2 rounded-sm truncate cursor-pointer uppercase tracking-tight text-[#2C2A29]/80 block"
              >
                2. Kaffeeblog-Review → Uhrzeitprotokoll
              </button>
            </div>

            <button
              onClick={handleDryifyText}
              disabled={isTyping || !dirtyText.trim()}
              className="mt-4 w-full py-2.5 bg-[#2C2A29] hover:bg-[#A34E36] text-[#FAF6EE] font-display font-medium text-xs tracking-wider uppercase transition-colors cursor-pointer border border-black disabled:opacity-50"
            >
              DRY-IFY TEXT (ENTMATEKORIEREN)
            </button>
          </div>
        </div>

        {/* Right pane: Elegant Clean Typewriter output */}
        <div className="border border-black border-dashed bg-black/[0.015] p-4 flex flex-col justify-between rounded-sm">
          <div>
            <div className="flex items-center justify-between border-b border-black/10 pb-2 mb-3">
              <span className="font-mono text-[9px] uppercase tracking-widest text-[#A34E36] font-bold">
                Messergebnis (Chronogut)
              </span>
              <span className="font-mono text-[8px] opacity-50 bg-black/5 px-1.5 py-0.5 rounded-sm">
                PARSER: v2.1_AUTEUR
              </span>
            </div>

            <div className="min-h-[110px] font-serif text-sm leading-relaxed text-[#2C2A29] select-text">
              {visibleDryText ? (
                <>
                  <span className="transition-all">{visibleDryText}</span>
                  {isTyping && <span className="typewriter-cursor inline-block w-1.5 h-4.5 bg-black ml-0.5 align-middle"></span>}
                </>
              ) : (
                <span className="italic text-xs font-mono text-[#2C2A29]/40 select-none">
                  Bereit zur bürokratischen Dekonstruktion emotionaler Verzerrung.
                </span>
              )}
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-black/10 flex flex-col sm:flex-row items-center gap-3">
            <button
              onClick={handleCopyClipboard}
              disabled={!visibleDryText || isTyping}
              className="w-full sm:flex-1 py-2 border border-black bg-[#FAF6EE] hover:bg-[#2C2A29] hover:text-[#FAF6EE] font-mono text-[10px] tracking-wider uppercase transition-colors rounded-sm flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-40"
            >
              <Clipboard className="w-3.5 h-3.5" />
              {copied ? 'Kopie Erledigt' : 'Kopieren'}
            </button>

            <button
              onClick={handleLocalPush}
              disabled={!visibleDryText || isTyping}
              className="w-full sm:flex-1 py-2 border border-black bg-[#E6AD12] text-black hover:bg-[#2C2A29] hover:text-white font-mono text-[10px] tracking-wider uppercase transition-all rounded-sm flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-40"
            >
              <PenTool className="w-3.5 h-3.5" />
              {pushed ? 'In Storyboard verankert ✓' : `An Panel #${activeShotNum} senden`}
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
export default NarrativeDryifier;
