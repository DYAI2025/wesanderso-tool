/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { ShieldCheck, AlertTriangle, Sparkles, Circle, HelpCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import audio from '../utils/audio';

export const OriginalityAuditor: React.FC = () => {
  // Evaluation Questionnaire States
  const [beanie, setBeanie] = useState<boolean>(false);
  const [binoculars, setBinoculars] = useState<boolean>(false);
  const [emptySymmetry, setEmptySymmetry] = useState<boolean>(true);
  const [quotesTenenbaum, setQuotesTenenbaum] = useState<boolean>(false);
  const [hasHumanAbweichung, setHasHumanAbweichung] = useState<boolean>(true);
  const [narrativePurposeStr, setNarrativePurposeStr] = useState<boolean>(true);

  const [score, setScore] = useState<number>(80);
  const { addNotification } = useAuth();
  const prevCategoryRef = useRef<string>('auteur');

  // Re-calculate the auteur originality rating on-the-fly
  useEffect(() => {
    let currentScore = 50; // starts in middle
    if (beanie) currentScore -= 15;
    if (binoculars) currentScore -= 15;
    if (emptySymmetry) currentScore -= 15;
    if (quotesTenenbaum) currentScore -= 20;
    if (hasHumanAbweichung) currentScore += 35;
    if (narrativePurposeStr) currentScore += 30;

    const finalScore = Math.max(0, Math.min(100, currentScore));
    setScore(finalScore);

    // Determine current category name
    let currentCategory = 'passable';
    if (finalScore >= 80) currentCategory = 'auteur';
    else if (finalScore < 50) currentCategory = 'parodie';

    // Dispatch update notification if category shifts (representing a dynamic advisory update)
    if (currentCategory !== prevCategoryRef.current) {
      prevCategoryRef.current = currentCategory;
      if (currentCategory === 'auteur') {
        addNotification(
          'Auteur-Zertifikat erteilt',
          'Ausgezeichnet! Das Konzept verzichtet auf Parodie-Klischees und ankert Bildstrukturen in dramatischer Symmetrie.',
          'feature_update'
        );
      } else if (currentCategory === 'parodie') {
        addNotification(
          'Warnung: Parodie-Klischees detektiert',
          'Sicherheitshinweis: Es wurden überstrapazierte Wes-Anderson-Tropen (rote Wollmützen, pastellfarbene Ferngläser) entdeckt. Ersetzen Sie diese durch Alltagsgegenstände.',
          'recommendation'
        );
      } else {
        addNotification(
          'Audit-Status: Passable Abstraktion',
          'Ihr Drehplan nähert sich der Auteur-Ordnung an. Empfehlung: Kürzen Sie Sprechtexte auf Sachberichte herunter.',
          'update'
        );
      }
    }
  }, [beanie, binoculars, emptySymmetry, quotesTenenbaum, hasHumanAbweichung, narrativePurposeStr]);

  const handleCheckboxChange = (setter: React.Dispatch<React.SetStateAction<boolean>>, current: boolean) => {
    audio.playMechanicalToggle();
    setter(!current);
  };

  const getShieldColor = () => {
    if (score >= 80) return 'text-[#3A5F43]'; // true auteur
    if (score >= 50) return 'text-[#E6AD12]'; // decent
    return 'text-[#A34E36]'; // pure slop / parody
  };

  const getScoreVerdict = () => {
    if (score >= 80) {
      return {
        title: 'AUTEUR-STANDARD (ZERTIFIZIERT)',
        description: 'Ausgezeichnet! Das Konzept nutzt Symmetrie und Geometrie nicht als sinnlose Dekoration, sondern ankert die Formalsprache in echtem menschlichem Schmerz oder einer Sehnsucht nach Ordnung. Parodiefreie Struktur.',
        style: 'bg-[#3A5F43]/10 border-[#3A5F43]'
      };
    }
    if (score >= 50) {
      return {
        title: 'PASSABLE ABSTRAKTION',
        description: 'Solides Fundament. Vereinzelt schleichen sich dekorative Klischees ein (z.B. Zwanghaftes Knolling ohne Handlungsbezug). Reduziere Accessoires und stärke das prozedurale Protokoll.',
        style: 'bg-[#E6AD12]/10 border-[#E6AD12]'
      };
    }
    return {
      title: 'ACHTUNG: BILLIGE PASTELL-PARODIE',
      description: 'Gefahr von Slop-Klischees! Du larpst eine oberflächliche Parodie nach (gelbe Ferngläser, rote Wollmützen, skurrile Blicke). Ersetze die Dekorationen durch authentische Objekte des Berufsstandes und stärke den menschlichen Fehler!',
      style: 'bg-[#A34E36]/10 border-[#A34E36]'
    };
  };

  const verdict = getScoreVerdict();

  return (
    <div className="border-4 border-double border-black p-6 bg-[#FAF6EE] text-[#2C2A29] relative">
      <div className="flex items-center gap-2 border-b border-black pb-4 mb-5">
        <ShieldCheck className="w-5 h-5 text-[#3A5F43]" />
        <h2 className="font-display font-medium text-sm uppercase tracking-widest text-[#2C2A29]">
          ORIGINALITY AUDIT & PARODIE- FILTER
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
        {/* Left column: Evaluation scorecard sliders */}
        <div className="space-y-3 font-mono text-xs">
          <p className="font-semibold text-[10px] uppercase text-black/60 tracking-wider mb-2">Selbstaudit-Kriterien:</p>
          
          {/* Question 1 */}
          <div className="flex items-start gap-2.5 p-2 border border-black/10 hover:border-black/35 rounded-sm bg-black/[0.01]">
            <input
              type="checkbox"
              id="audit-beanie"
              checked={beanie}
              onChange={() => handleCheckboxChange(setBeanie, beanie)}
              className="w-4 h-4 mt-0.5 accent-black cursor-pointer"
            />
            <label htmlFor="audit-beanie" className="cursor-pointer select-none">
              <span className="block font-semibold uppercase text-[10px]">Trägt jemand eine rote Wollmütze ohne Grund?</span>
              <span className="block text-[9px] text-[#2C2A29]/65">Dekoratives Klischee. Wirkt sofort wie ein parodierendes Youtube-Meme. {-15} XP</span>
            </label>
          </div>

          {/* Question 2 */}
          <div className="flex items-start gap-2.5 p-2 border border-black/10 hover:border-black/35 rounded-sm bg-black/[0.01]">
            <input
              type="checkbox"
              id="audit-binoculars"
              checked={binoculars}
              onChange={() => handleCheckboxChange(setBinoculars, binoculars)}
              className="w-4 h-4 mt-0.5 accent-black cursor-pointer"
            />
            <label htmlFor="audit-binoculars" className="cursor-pointer select-none">
              <span className="block font-semibold uppercase text-[10px]">Werden gelbe Ferngläser oder Koffer inszeniert?</span>
              <span className="block text-[9px] text-[#2C2A29]/65">Parodie-Gefahr. Benutze stattdessen reale, staubige Alltagsgegenstände. {-15} XP</span>
            </label>
          </div>

          {/* Question 3 */}
          <div className="flex items-start gap-2.5 p-2 border border-black/10 hover:border-black/35 rounded-sm bg-black/[0.01]">
            <input
              type="checkbox"
              id="audit-symmetry"
              checked={emptySymmetry}
              onChange={() => handleCheckboxChange(setEmptySymmetry, emptySymmetry)}
              className="w-4 h-4 mt-0.5 accent-black cursor-pointer"
            />
            <label htmlFor="audit-symmetry" className="cursor-pointer select-none">
              <span className="block font-semibold uppercase text-[10px]">Symmetrie nur zum Selbstzweck platziert?</span>
              <span className="block text-[9px] text-[#2C2A29]/65">Wird zentriert gefilmt, weil es "lustig" aussieht? (Sollte seelische Isolation spiegeln). {-15} XP</span>
            </label>
          </div>

          {/* Question 4 */}
          <div className="flex items-start gap-2.5 p-2 border border-black/10 hover:border-black/35 rounded-sm bg-black/[0.01]">
            <input
              type="checkbox"
              id="audit-quotes"
              checked={quotesTenenbaum}
              onChange={() => handleCheckboxChange(setQuotesTenenbaum, quotesTenenbaum)}
              className="w-4 h-4 mt-0.5 accent-black cursor-pointer"
            />
            <label htmlFor="audit-quotes" className="cursor-pointer select-none">
              <span className="block font-semibold uppercase text-[10px]">Wörtliche Stilkopie konkreter Figuren / Szenen?</span>
              <span className="block text-[9px] text-[#2C2A29]/65">Referenzen auf "Margot", "Tenenbaums" etc. zerstört Originalität. {-20} XP</span>
            </label>
          </div>

          {/* Question 5 */}
          <div className="flex items-start gap-2.5 p-2 border border-black/10 hover:border-black/35 rounded-sm bg-black/[0.01]">
            <input
              type="checkbox"
              id="audit-abweichung"
              checked={hasHumanAbweichung}
              onChange={() => handleCheckboxChange(setHasHumanAbweichung, hasHumanAbweichung)}
              className="w-4 h-4 mt-0.5 accent-black cursor-pointer"
            />
            <label htmlFor="audit-abweichung" className="cursor-pointer select-none">
              <span className="block font-semibold uppercase text-[10px]">Banaler menschlicher Fehler eingebaut?</span>
              <span className="block text-[9px] text-[#2C2A29]/65">Eine schiefe Steckdose, eine Träne, ein schiefes Bild bricht die kalte Symmetrie. {+35} XP</span>
            </label>
          </div>

          {/* Question 6 */}
          <div className="flex items-start gap-2.5 p-2 border border-black/10 hover:border-black/35 rounded-sm bg-black/[0.01]">
            <input
              type="checkbox"
              id="audit-purpose"
              checked={narrativePurposeStr}
              onChange={() => handleCheckboxChange(setNarrativePurposeStr, narrativePurposeStr)}
              className="w-4 h-4 mt-0.5 accent-black cursor-pointer"
            />
            <label htmlFor="audit-purpose" className="cursor-pointer select-none">
              <span className="block font-semibold uppercase text-[10px]">Dramaturgisch-narrative Kernbegründung?</span>
              <span className="block text-[9px] text-[#2C2A29]/65">Strikte formale Ordnung, weil die Figur das Chaos seelisch bändigen will. {+30} XP</span>
            </label>
          </div>
        </div>

        {/* Right column: Interactive Meter & Final Verdict report card */}
        <div className="flex flex-col items-center justify-center p-4">
          <div className="relative mb-4 flex items-center justify-center w-36 h-36 border-4 border-double border-black rounded-full bg-[#FAF6EE]">
            {/* Visual dial meter representation */}
            <svg className="w-full h-full transform -rotate-90">
              <circle
                cx="72"
                cy="72"
                r="64"
                stroke="#2C2A29"
                strokeWidth="2"
                fill="transparent"
                strokeDasharray="402"
                strokeDashoffset={402 - (402 * score) / 100}
                className="transition-all duration-300 stroke-[#A34E36]"
                style={{ stroke: score >= 80 ? '#3A5F43' : score >= 50 ? '#E6AD12' : '#A34E36' }}
              />
            </svg>
            
            <div className="absolute flex flex-col items-center justify-center text-center">
              <span className="font-mono text-[9px] uppercase tracking-wider text-black/50">Auteur Index</span>
              <span className="font-display font-bold text-3xl text-black select-all">{score}%</span>
              <span className="font-mono text-[8px] text-[#2C2A29] px-1 bg-black/5 mt-0.5 uppercase tracking-tighter">
                {score >= 80 ? 'Original' : score >= 50 ? 'Gefährdet' : 'Parodie'}
              </span>
            </div>
          </div>

          {/* Verdict Report cardboard box */}
          <div className={`w-full p-4 border border-black rounded-sm ${verdict.style} transition-all duration-300`}>
            <div className="flex items-center gap-2 mb-1">
              <AlertTriangle className={`w-4 h-4 ${getShieldColor()}`} />
              <h4 className="font-display font-medium text-xs tracking-wider text-black uppercase">
                {verdict.title}
              </h4>
            </div>
            <p className="font-serif italic text-[11px] text-[#2C2A29]/80 leading-snug">
              {verdict.description}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
export default OriginalityAuditor;
