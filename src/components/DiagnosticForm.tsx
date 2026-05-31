/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { ProjectInputs, ProjectFormat } from '../types';
import { PRESETS } from '../presets';
import { Sparkles, Sliders, MapPin, Eye, Shuffle, Play } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import audio from '../utils/audio';

interface DiagnosticFormProps {
  inputs: ProjectInputs;
  setInputs: (update: ProjectInputs | ((prev: ProjectInputs) => ProjectInputs)) => void;
  onGeneratePlan: () => void;
  isGenerating: boolean;
}

export const DiagnosticForm: React.FC<DiagnosticFormProps> = ({
  inputs,
  setInputs,
  onGeneratePlan,
  isGenerating
}) => {
  const [activePresetKey, setActivePresetKey] = useState<string>('renovierungs_doku');
  const { addNotification } = useAuth();

  const handleApplyPreset = (key: string) => {
    const preset = PRESETS[key];
    if (preset) {
      audio.playMechanicalToggle();
      setActivePresetKey(key);
      setInputs({
        format: key as ProjectFormat,
        location: preset.defaultLocation,
        emotionalCore: preset.defaultCore,
        chaosType: preset.defaultChaos,
        equipment: key === 'renovierungs_doku' ? 'Sony FX3 + Pro Prime Lens' : 'iPhone 15 Pro Max',
        lensType: '35mm anamorphic prime',
        lightingType: 'daylight',
        multiCamera: key === 'kurzfilm' || key === 'renovierungs_doku',
        assistantCamera: 'Fujifilm X-T4'
      });

      // Dispatch contextual personalized recommendations
      const mainProp = preset.suggestedProps?.[0] || 'Vordergrundachse';
      const styleVibe = preset.label;
      addNotification(
        `Format geladen: ${styleVibe}`,
        `Kamera-Empfehlung: Zur Orientierung der Szene wird empfohlen, eine ${mainProp} als visuellen Leitpunkt zu nutzen.`,
        'recommendation'
      );
    }
  };

  const handleRandomize = () => {
    audio.playMechanicalToggle();
    const formats = Object.keys(PRESETS);
    const randomFormat = formats[Math.floor(Math.random() * formats.length)];
    const randomPreset = PRESETS[randomFormat];

    const randomLocations = [
      'Gartengewächshaus, Südflügel',
      'Fahrradschuppen hinterm Bahnhof',
      'Staubsauger-Werkstatt Kellergeschoss',
      'Bibliothek, Zeitschriftenarchiv',
      'Wohnwagencampingplatz, Stellplatz 14'
    ];

    const randomChaos = [
      'Asymmetrisches Spinnennetz und verwachsener Teppichboden',
      'Unsortierter Schraubeneimer und verrostete Kettenglieder',
      'Überquellender Karteikasten und unnummerierte Kassettenbänder',
      'Verschlungene Kletterpflanzen und unberechenbare Hummelnester'
    ];

    const randomCores = [
      'Die rührende Überwindung einer tiefen Kontaktscheu',
      'Das späte Einsehen eines ungelösten mathematischen Dilemmas',
      'Das Festhalten an der Kindheitsordnung nach Auflösung des Elternhauses',
      'Das diskrete Feiern einer kleinen, unaufgeregten Errungenschaft'
    ];

    const formatVal = randomFormat as ProjectFormat;
    const locVal = randomLocations[Math.floor(Math.random() * randomLocations.length)];
    const chaosVal = randomChaos[Math.floor(Math.random() * randomChaos.length)];
    const coreVal = randomCores[Math.floor(Math.random() * randomCores.length)];

    setInputs({
      format: formatVal,
      location: locVal,
      chaosType: chaosVal,
      emotionalCore: coreVal,
      equipment: 'Sony alpha Series',
      lensType: '50mm prime manual lens',
      lightingType: 'kunstlicht',
      multiCamera: Math.random() > 0.5,
      assistantCamera: 'iPhone 15 Pro'
    });
    setActivePresetKey('');

    addNotification(
      'Kombinatorischer Zufallsdreh',
      `Chaostyp [${chaosVal.substring(0, 25)}...] wurde mit Drehort [${locVal}] symmetrisch verrechnet.`,
      'recommendation'
    );
  };

  return (
    <div className="border-4 border-double border-black p-6 bg-[#FAF6EE] text-[#2C2A29] relative">
      {/* Decorative corners */}
      <div className="absolute top-1 left-1 font-mono text-[8px] text-black/30">NW</div>
      <div className="absolute top-1 right-1 font-mono text-[8px] text-black/30">NE</div>
      <div className="absolute bottom-1 left-1 font-mono text-[8px] text-black/30">SW</div>
      <div className="absolute bottom-1 right-1 font-mono text-[8px] text-black/30">SE</div>

      <div className="flex items-center justify-between border-b border-black pb-4 mb-6">
        <div className="flex items-center gap-2">
          <Sliders className="w-5 h-5 text-[#E6AD12]" />
          <h2 className="font-display font-medium text-sm uppercase tracking-widest text-[#2C2A29]">
            PROGRAMMIER-SCHNITTSTELLE (DIAGNOSE)
          </h2>
        </div>
        <button
          onClick={handleRandomize}
          className="flex items-center gap-1.5 px-2.5 py-1 text-[10px] font-mono uppercase bg-[#FAF6EE] hover:bg-[#2C2A29] hover:text-[#FAF6EE] border border-black transition-all cursor-pointer rounded-sm"
          title="Generierung einer zufälligen auteur-artigen Dreh-Konfiguration"
        >
          <Shuffle className="w-3.5 h-3.5" />
          Zufall
        </button>
      </div>

      {/* Preset Pickers: Minimal horizontal tabs with symmetrical spacings */}
      <div className="mb-6">
        <label className="block text-[10px] font-mono uppercase tracking-wider text-[#2C2A29]/60 mb-2 text-center">
          Format-Szenario Schnellwahl (Presets)
        </label>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-2.5">
          {Object.entries(PRESETS).map(([key, value]) => (
            <button
              key={key}
              onClick={() => handleApplyPreset(key)}
              className={`px-3 py-2 text-xs font-serif text-left border rounded-sm transition-all flex flex-col justify-between h-20 ${
                activePresetKey === key
                  ? 'bg-[#E6AD12] text-black border-black border-2 font-semibold shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]'
                  : 'bg-[#FAF6EE] text-[#2C2A29]/80 border-black/40 hover:border-black hover:bg-[#FAF6EE]'
              }`}
            >
              <span className="text-[10px] font-mono uppercase tracking-wider block opacity-70 mb-1">
                {key.replace('_', ' ')}
              </span>
              <span className="line-clamp-2 text-xs leading-snug">{value.label}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-4 font-mono text-xs">
        {/* Row 1: Format & Location */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-[10px] uppercase tracking-wider text-black/60 mb-1 font-semibold">
              Kategorie / Genre-Modus
            </label>
            <select
              value={inputs.format}
              onChange={(e) => {
                audio.playTick();
                setInputs(prev => ({ ...prev, format: e.target.value as ProjectFormat }));
                setActivePresetKey('');
              }}
              className="w-full bg-[#FAF6EE] border border-black p-2 rounded-sm focus:outline-none focus:ring-1 focus:ring-black"
            >
              <option value="renovierungs_doku">Renovierungs-Dokumentation</option>
              <option value="koch_tutorial">Kochen & Rituelle Alchemie</option>
              <option value="alltags_rekonstruktion">Alltags-Suchen & Finden</option>
              <option value="kurzfilm">Narrativer Auteur-Kurzfilm</option>
              <option value="social_reel">Social Video / Stilvolles Portrait</option>
              <option value="creative_portrait">Künstler-Portrait</option>
            </select>
          </div>

          <div>
            <label className="block text-[10px] uppercase tracking-wider text-black/60 mb-1 font-semibold flex items-center gap-1">
              <MapPin className="w-3 h-3 text-[#A34E36]" /> Drehort-Koordinaten / Raumbezeichnung
            </label>
            <input
              type="text"
              value={inputs.location}
              onChange={(e) => setInputs(prev => ({ ...prev, location: e.target.value }))}
              placeholder="z.B. Hinterkammer im Kellerarchiv, Raum B"
              className="w-full bg-[#FAF6EE] border border-black p-2 rounded-sm focus:outline-none"
            />
          </div>
        </div>

        {/* Row 2: Emotional Core & Chaos */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-[10px] uppercase tracking-wider text-black/60 mb-1 font-semibold">
              Das herrschende Chaos (Physisches Motiv / Problem)
            </label>
            <textarea
              rows={2}
              value={inputs.chaosType}
              onChange={(e) => setInputs(prev => ({ ...prev, chaosType: e.target.value }))}
              placeholder="z.B. Wirre Papierstapel, unberechenbare Feuchtigkeit in den Wandfugen..."
              className="w-full bg-[#FAF6EE] border border-black p-2 rounded-sm focus:outline-none resize-none"
            />
          </div>

          <div>
            <label className="block text-[10px] uppercase tracking-wider text-black/60 mb-1 font-semibold">
              Der emotionale Kern (Das Drama hinter dem Gegenstand)
            </label>
            <textarea
              rows={2}
              value={inputs.emotionalCore}
              onChange={(e) => setInputs(prev => ({ ...prev, emotionalCore: e.target.value }))}
              placeholder="z.B. Das Aufrechterhalten einer fiktiven Normalität nach dem Abschied eines Vaters..."
              className="w-full bg-[#FAF6EE] border border-black p-2 rounded-sm focus:outline-none resize-none"
            />
          </div>
        </div>

        {/* Diagonal barrier separator */}
        <div className="relative py-2 my-2 flex items-center justify-center">
          <div className="absolute left-0 right-0 h-[1.5px] bg-[#2C2A29]/15"></div>
          <span className="relative z-10 bg-[#FAF6EE] px-4 font-serif italic text-[11px] text-[#A34E36] tracking-widest">
            Kamera- & Drehparameter
          </span>
        </div>

        {/* Technical Camera setup */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-[10px] uppercase tracking-wider text-black/60 mb-1 font-semibold">
              Haupt-Kamera (Body)
            </label>
            <input
              type="text"
              value={inputs.equipment}
              onChange={(e) => setInputs(prev => ({ ...prev, equipment: e.target.value }))}
              placeholder="z.B. iPhone 15 Pro, Sony FX3, Canon R5"
              className="w-full bg-[#FAF6EE] border border-black p-2 rounded-sm focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-[10px] uppercase tracking-wider text-black/60 mb-1 font-semibold">
              Objektive (Linsen-Brennweiten)
            </label>
            <input
              type="text"
              value={inputs.lensType}
              onChange={(e) => setInputs(prev => ({ ...prev, lensType: e.target.value }))}
              placeholder="z.B. 35mm f/2.0 Prime, Fixe 2x Tele"
              className="w-full bg-[#FAF6EE] border border-black p-2 rounded-sm focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-[10px] uppercase tracking-wider text-black/60 mb-1 font-semibold">
              Drehlicht-Umgebung
            </label>
            <select
              value={inputs.lightingType}
              onChange={(e) => {
                audio.playTick();
                setInputs(prev => ({ ...prev, lightingType: e.target.value as any }));
              }}
              className="w-full bg-[#FAF6EE] border border-black p-2 rounded-sm focus:outline-none"
            >
              <option value="daylight">Tageslicht (Naturachsen, ~5600K)</option>
              <option value="kunstlicht">Kunstlicht (Glühlampen, ~3200K)</option>
              <option value="mischlicht">Mischlicht (Raumbeleuchtung, ~4500K)</option>
            </select>
          </div>
        </div>

        {/* Multicam Setup Switch */}
        <div className="border border-black/30 p-3 bg-black/[0.01] rounded-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <input
              type="checkbox"
              id="multicam-check"
              checked={inputs.multiCamera}
              onChange={(e) => {
                audio.playMechanicalToggle();
                setInputs(prev => ({ ...prev, multiCamera: e.target.checked }));
              }}
              className="w-4 h-4 cursor-pointer accent-black"
            />
            <label htmlFor="multicam-check" className="cursor-pointer select-none">
              <span className="block font-semibold text-xs uppercase tracking-wide">Multi-Operator Dreh?</span>
              <span className="block text-[10px] text-[#2C2A29]/70 lowercase">GEMEINSAMES FILMEN MIT WEITEREN KAMERAS / MITDREHENDEN</span>
            </label>
          </div>

          {inputs.multiCamera && (
            <div className="w-full md:w-64">
              <label className="block text-[9px] uppercase text-[#2C2A29]/60 mb-0.5">Assistenten-Kamera (B-Cam/Smartphone)</label>
              <input
                type="text"
                value={inputs.assistantCamera}
                onChange={(e) => setInputs(prev => ({ ...prev, assistantCamera: e.target.value }))}
                placeholder="z.B. iPhone 14 Pro, Sony ZV-E10"
                className="w-full bg-[#FAF6EE] border border-black p-1.5 text-xs rounded-sm focus:outline-none"
              />
            </div>
          )}
        </div>

        {/* Generate triggers */}
        <div className="pt-4 flex flex-col md:flex-row items-center justify-center gap-4">
          <button
            id="generate-plan-btn"
            onClick={() => {
              audio.playClick();
              onGeneratePlan();
            }}
            disabled={isGenerating}
            className="w-full md:w-72 py-3 px-6 bg-[#2C2A29] hover:bg-[#A34E36] text-[#FAF6EE] font-display font-medium tracking-widest text-xs uppercase shadow-[3px_3px_0px_0px_rgba(230,173,18,1)] active:translate-y-0.5 transition-all flex items-center justify-center gap-2 cursor-pointer border border-black"
          >
            {isGenerating ? (
              <div className="flex items-center gap-2">
                <div className="w-4.5 h-4.5 border-t-2 border-r-2 border-white rounded-full animate-spin"></div>
                Berechne Ordnung...
              </div>
            ) : (
              <>
                <Play className="w-4 h-4 text-[#E6AD12] fill-[#E6AD12]" />
                ORDONNANZ-PLAN GENERIEREN
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
export default DiagnosticForm;
