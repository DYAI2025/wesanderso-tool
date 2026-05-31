/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { ProjectInputs, StoryboardShot, ProjectFormat } from './types';
import { PRESETS } from './presets';
import { AuthProvider, useAuth } from './context/AuthContext';
import { AestheticHeader } from './components/AestheticHeader';
import { DiagnosticForm } from './components/DiagnosticForm';
import { StoryboardBuilder } from './components/StoryboardBuilder';
import { NarrativeDryifier } from './components/NarrativeDryifier';
import { TechnicalCardGenerator } from './components/TechnicalCardGenerator';
import { OriginalityAuditor } from './components/OriginalityAuditor';
import { SkillCopier } from './components/SkillCopier';
import { BookOpen, ChevronRight, Play, CloudLightning, ShieldAlert, Save, Download, Trash2, CheckCircle2 } from 'lucide-react';
import audio from './utils/audio';

// Dynamic Toast banner to trigger custom alerts 
interface ToastMessage {
  title: string;
  desc: string;
  category: string;
  id: string;
}

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

function AppContent() {
  // Global State for Project
  const [inputs, setInputs] = useState<ProjectInputs>({
    format: 'renovierungs_doku',
    location: PRESETS.renovierungs_doku.defaultLocation,
    emotionalCore: PRESETS.renovierungs_doku.defaultCore,
    chaosType: PRESETS.renovierungs_doku.defaultChaos,
    equipment: 'Sony FX3 + Pro Prime Lens',
    lensType: '35mm anamorphic prime',
    lightingType: 'daylight',
    multiCamera: true,
    assistantCamera: 'Fujifilm X-T4'
  });

  // Storyboard state, synchronized initial preset starting shots
  const [shots, setShots] = useState<StoryboardShot[]>(PRESETS.renovierungs_doku.startingShots);

  // Active planning processing state
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [generationLogs, setGenerationLogs] = useState<string[]>([]);
  const [showGuidelines, setShowGuidelines] = useState<boolean>(false);

  // Current active storyboard index in view, for linking dry-ifier Voicover push
  const [selectedShotId, setSelectedShotId] = useState<string>('ren-1');

  // Input for custom cloud plan names
  const [planRegistryId, setPlanRegistryId] = useState<string>('drehplan_symmetrie');

  // Interactive popup states
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const { 
    user, 
    savedStoryboards, 
    isFirebaseActive, 
    saveStoryboardToCloud, 
    deleteStoryboardFromCloud,
    addNotification 
  } = useAuth();

  // Listen for custom notification alerts to render physical toasts
  useEffect(() => {
    const handleAlert = (e: Event) => {
      const detail = (e as CustomEvent).detail;
      if (detail) {
        const newToast: ToastMessage = {
          title: detail.title,
          desc: detail.desc,
          category: detail.category,
          id: Math.random().toString(36).substring(2, 9)
        };
        setToasts(prev => [...prev, newToast]);
        // Auto dismiss toast
        setTimeout(() => {
          setToasts(prev => prev.filter(t => t.id !== newToast.id));
        }, 4000);
      }
    };
    window.addEventListener('auteur-notification-alert', handleAlert);
    return () => window.removeEventListener('auteur-notification-alert', handleAlert);
  }, []);

  // Sync storyboard starting shots when preset format changes
  useEffect(() => {
    const preset = PRESETS[inputs.format];
    if (preset) {
      setShots(preset.startingShots);
      if (preset.startingShots.length > 0) {
        setSelectedShotId(preset.startingShots[0].id);
      }
    }
  }, [inputs.format]);

  // Handle dryifier voiceover injection to active shot on-the-fly
  const handlePushNarratorText = (dryText: string) => {
    setShots((prev) =>
      prev.map((s) => (s.id === selectedShotId ? { ...s, offtext: dryText } : s))
    );

    addNotification(
      'Off-Sprechtext befördert',
      `Der trockengelegte Sach-Bericht wurde in die aktive Karte [${getActiveShotNum()}] eingefügt.`,
      'update'
    );
  };

  const getActiveShotNum = () => {
    const idx = shots.findIndex((s) => s.id === selectedShotId);
    return idx !== -1 ? idx + 1 : 1;
  };

  // Symmetrical simulated calculating workflow showing procedural processing
  const triggerGenerateWorkflow = () => {
    setIsGenerating(true);
    setGenerationLogs([]);
    audio.playClick();

    const logs = [
      'Messung der Raumsymmetrieachsen gestartet...',
      `Hintergrundlicht kalibriert: ${inputs.lightingType === 'daylight' ? 'Tageslicht (5600K)' : 'Kunstlicht (3200K)'}...`,
      'Analysiere emotionale Chaos-Gegenüberstellung...',
      `Synchronisiere Aufnahme-Metriken (Standard 25.00 fps)...`,
      'Filtere influencer-artige Adjektive aus Offtext...',
      'Bringe menschliche Symmetrieabweichung (2.4% Abweichung) ein...',
      'Prototypisierung des Ordonnanz-Drehplanes abgeschlossen!'
    ];

    let currentLogIdx = 0;
    const logInterval = setInterval(() => {
      audio.playTick();
      setGenerationLogs((prev) => [...prev, logs[currentLogIdx]]);
      currentLogIdx++;

      if (currentLogIdx >= logs.length) {
        clearInterval(logInterval);
        setIsGenerating(false);
        audio.playMechanicalToggle();
        
        // Notify of successful generation
        addNotification(
          'Drehordnung kalibriert',
          `Der Bildplan für das Symmetrie-Modus [${inputs.format.replace('_', ' ').toUpperCase()}] wurde erfolgreich errechnet.`,
          'feature_update'
        );
      }
    }, 450);
  };

  // Perform secure cloud-archiving action 
  const handleSaveStoryboard = async () => {
    if (!planRegistryId.trim()) return;
    audio.playClick();
    
    // Normalize format
    const cleanId = planRegistryId.toLowerCase().replace(/[^a-z0-9_\-]/g, '_');
    await saveStoryboardToCloud(
      cleanId,
      inputs.format,
      inputs.location,
      inputs.emotionalCore,
      inputs.chaosType,
      shots
    );
  };

  // Re-establish saved inputs into workspace 
  const handleLoadStoryboard = (saved: any) => {
    audio.playMechanicalToggle();
    setInputs({
      format: saved.format as ProjectFormat,
      location: saved.location,
      emotionalCore: saved.emotionalCore,
      chaosType: saved.chaosType,
      equipment: 'Sony alpha Body',
      lensType: '50mm prime manual lens',
      lightingType: 'daylight',
      multiCamera: false,
      assistantCamera: ''
    });
    setShots(saved.shots);
    setPlanRegistryId(saved.id);

    addNotification(
      'Archiv-Konstruktion rekonstruiert',
      `Die Aufnahmestaffel [${saved.id.toUpperCase()}] wurde vollständig geladen.`,
      'update'
    );
  };

  return (
    <div className="min-h-screen bg-[#FAF6EE] select-none pb-12 text-[#2C2A29] flex flex-col font-sans relative overflow-x-hidden">
      
      {/* Dynamic Toast Portal for instant physical status feedback */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3 pointer-events-none max-w-sm w-full">
        {toasts.map(t => (
          <div 
            key={t.id}
            className="pointer-events-auto bg-[#FAF6EE] text-[#2C2A29] border-4 border-double border-black p-4 shadow-[4px_4px_0px_rgba(0,0,0,1)] flex gap-3 items-start animate-[slideIn_0.2s_ease-out]"
          >
            <div className="w-2.5 h-2.5 rounded-full bg-[#A34E36] shrink-0 mt-1"></div>
            <div className="font-mono text-left">
              <span className="block text-[8px] uppercase tracking-wider text-black/50 mb-0.5">Mitteilungsträger</span>
              <h5 className="font-bold text-[10.5px] uppercase text-black leading-tight">{t.title}</h5>
              <p className="font-serif italic text-[10px] text-zinc-600 mt-1 leading-snug">{t.desc}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Symmetrical Header with UTC Clock and Audio feedback */}
      <AestheticHeader
        onToggleGuidelines={() => setShowGuidelines(!showGuidelines)}
        showGuidelines={showGuidelines}
      />

      <main className="flex-1 max-w-7xl w-full mx-auto px-6 py-6 space-y-6">
        
        {/* GUIDELINES DRAWER (When toggled) */}
        {showGuidelines && (
          <div className="border-4 border-double border-[#A34E36] p-6 bg-[#FAF6EE] relative animate-[fadeIn_0.2s_ease-out]">
            <div className="absolute top-2 right-2 text-xs font-mono text-black/30">SKILL_V1.1_MD</div>
            <h2 className="font-display font-medium text-sm tracking-wider uppercase text-[#A34E36] mb-3 flex items-center gap-2">
              <BookOpen className="w-4 h-4" /> REGELEMENTS-VORSCHRIFT: ANDERSONIAN PRACTICAL FILM SKILL
            </h2>
            <p className="font-serif italic text-xs text-[#2C2A29]/80 mb-4 leading-relaxed">
              Dieser System-Prompt leitet LLMs an, als nicht-imitierende, auteur-informierte Drehadvisoren zu arbeiten.
              Formen Sie dieses Projekt um, indem Sie jede unüberlegte Geste durch planparallel ausgerichtete Kamerapositionierungen
              und bürokratisch-prozedurale Sprecherberichte gezielt entschleunigen.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-mono">
              <div className="p-3 bg-[#FAF6EE] border border-black/30 rounded-sm leading-relaxed">
                <strong className="block text-[10px] text-zinc-500 uppercase tracking-wide mb-1">POSI-DIAGNOSE (Auteur Standard)</strong>
                <ul className="list-disc pl-4 space-y-1 lowercase text-[#2C2A29]/95 text-[11px]">
                  <li>Kamera stets orthogonal parallel zum Hauptraster aufstellen.</li>
                  <li>Einbau eines mäßig fehlerhaften Punktes zur Vermenschlichung der Symmetrie.</li>
                  <li>Sprecher agiert als distanzierter Sachbeamter (Protokollsprache).</li>
                </ul>
              </div>
              <div className="p-3 bg-[#FAF6EE] border border-[#A34E36]/40 rounded-sm leading-relaxed">
                <strong className="block text-[10px] text-[#A34E36] uppercase tracking-wide mb-1">NEGATIV-WARNUNG (Anti-Klischee)</strong>
                <ul className="list-disc pl-4 space-y-1 lowercase text-[#2C2A29]/80 text-[11px]">
                  <li>Keine willkürlichen roten Beanie-Wollmützen verwenden.</li>
                  <li>Keine gelbe Seemanns-Farbparodie ohne inhaltlichen Bezug.</li>
                  <li>Kein unüberlegtes Symmetrie-Gekaspel für billige Reels.</li>
                </ul>
              </div>
            </div>
          </div>
        )}

        {/* INTRO SPEECH */}
        <div className="border-4 border-double border-black p-4 bg-[#FAF6EE] relative flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-[#E6AD12]/20 border border-black flex items-center justify-center font-display font-bold text-xs">
              A
            </div>
            <div>
              <h3 className="font-display font-bold text-xs tracking-wider uppercase text-black">
                RELEVANZ-BERICHT #44-CE
              </h3>
              <p className="font-serif italic text-[11px] text-[#2C2A29]/75">
                „Die Struktur bildet ein Abwehrbollwerk gegen das unorganisierte Rauschen des Alltags.“
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#3A5F43] animate-pulse"></span>
            <span className="font-mono text-[9px] text-[#2C2A29]/60 uppercase tracking-widest">Auteur-System online & Matchbar</span>
          </div>
        </div>

        {/* BENTO ROW: DIAGNOSIS & STORYBOARD VIEWPORT */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          
          {/* Panel Left (5/12 columns): Technical inputs & diagnostics */}
          <div className="lg:col-span-12 xl:col-span-5 flex flex-col gap-6">
            <DiagnosticForm
              inputs={inputs}
              setInputs={setInputs}
              onGeneratePlan={triggerGenerateWorkflow}
              isGenerating={isGenerating}
            />

            {/* Simulating Processing Indicator Box */}
            {(isGenerating || generationLogs.length > 0) && (
              <div className="border-4 border-double border-black p-4 bg-[#FAF6EE] font-mono text-[10px] space-y-1.5 rounded-sm">
                <div className="flex justify-between items-center border-b border-black pb-1.5 mb-2">
                  <span className="font-bold uppercase tracking-wider text-[#A34E36]">Rechen-Messkarte (Log)</span>
                  <span className="animate-spin text-xs">⚿</span>
                </div>
                {generationLogs.map((log, idx) => (
                  <div key={idx} className="flex items-center gap-1.5 text-zinc-700">
                    <ChevronRight className="w-3 h-3 text-[#E6AD12]" />
                    <span>{log}</span>
                  </div>
                ))}
                {isGenerating && (
                  <div className="text-[#A34E36] animate-pulse font-bold mt-1 uppercase text-[9px] tracking-wide">
                    Stabilisiere Parallelität der Drehkarten...
                  </div>
                )}
              </div>
            )}
            
            {/* OPERATOR'S STORYBOARDS VAULT - SECURED ARCHIVING INTERFACE */}
            <div className="border-4 border-double border-black p-5 bg-[#FAF6EE] text-[#2C2A29] rounded-sm font-mono text-xs">
              <div className="flex items-center justify-between border-b border-black pb-3 mb-4">
                <div className="flex items-center gap-2">
                  <CloudLightning className="w-4 h-4 text-[#A34E36]" />
                  <h3 className="font-display font-medium uppercase text-xs tracking-wider text-black">
                    ORDO-ARCHIV DES CHRONISTEN
                  </h3>
                </div>
                <span className="text-[8.5px] uppercase tracking-wider border border-black/30 px-1.5 py-0.5 rounded-sm bg-black/5 font-bold">
                  {isFirebaseActive ? '📌 Live Cloud' : '⚠️ Offline Sandbox'}
                </span>
              </div>

              <p className="font-serif italic text-[10px] text-zinc-600 mb-4 leading-relaxed lowercase">
                speichern sie den aktuellen status der planimetrischen aufnahmekarte, um sie jederzeit via datenschutzsymmetrie zu laden.
              </p>

              {/* Creator input */}
              <div className="flex gap-2 mb-4">
                <input
                  type="text"
                  value={planRegistryId}
                  onChange={(e) => setPlanRegistryId(e.target.value.replace(/[^a-zA-Z0-9_\-]/g, ''))}
                  placeholder="plan_typ_name"
                  className="flex-1 bg-[#FAF6EE] border border-black px-2 py-1.5 text-xs rounded-sm focus:outline-none"
                />
                
                <button
                  onClick={handleSaveStoryboard}
                  className="bg-[#2C2A29] text-white hover:bg-[#3A5F43] uppercase text-[9px] font-bold px-3 py-1.5 border border-black rounded-sm tracking-wider flex items-center gap-1.5 cursor-pointer"
                >
                  <Save className="w-3.5 h-3.5" />
                  Archivieren
                </button>
              </div>

              {/* Feedback tips on cloud constraints */}
              {!user && (
                <div className="bg-[#A34E36]/5 border border-dashed border-[#A34E36]/35 p-2 rounded-sm text-[9.5px] text-zinc-500 mb-4">
                  💡 <strong>Gastmodus-Hinweis:</strong> Nutzen Sie oben links den Pass (Zertifikat-Symbol), um sich zu lizenzieren. Unregistrierte Entwürfe verbleiben im lokalen Browser-Katalog.
                </div>
              )}

              {/* Saved list */}
              <div className="border border-black/15 bg-black/[0.01] rounded-sm p-2.5 space-y-2">
                <h4 className="text-[9px] uppercase tracking-wider text-black/55 font-bold mb-1">
                  Gesicherte Drehordnungskarten ({savedStoryboards.length})
                </h4>

                {savedStoryboards.length === 0 ? (
                  <div className="py-6 text-center text-zinc-400 italic text-[9.5px]">
                    Keine archivierten Bestände registriert.
                  </div>
                ) : (
                  <div className="space-y-1.5 max-h-40 overflow-y-auto pr-1">
                    {savedStoryboards.map(plan => (
                      <div 
                        key={plan.id}
                        className="flex items-center justify-between p-1.5 bg-white border border-black/10 hover:border-black rounded-sm transition-all"
                      >
                        <div className="text-left shrink-0 max-w-[140px] sm:max-w-[180px]">
                          <span className="block font-bold text-[10px] text-black uppercase leading-none truncate">{plan.id}</span>
                          <span className="text-[8.5px] text-zinc-400 lowercase">{plan.format.replace('_', ' ')} • {plan.shots?.length || 0} panels</span>
                        </div>

                        <div className="flex gap-1">
                          <button
                            onClick={() => handleLoadStoryboard(plan)}
                            className="bg-zinc-100 hover:bg-[#E6AD12] text-black px-1.5 py-0.5 border border-black/30 rounded-sm text-[8px] uppercase tracking-wider font-semibold cursor-pointer"
                            title="Plan rekonstruieren (Load)"
                          >
                            Laden
                          </button>
                          
                          <button
                            onClick={() => deleteStoryboardFromCloud(plan.id)}
                            className="p-1 text-zinc-400 hover:text-red-600 rounded-sm cursor-pointer"
                            title="Entwurf vernichten"
                          >
                            <Trash2 className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

          </div>

          {/* Panel Right (7/12 columns): Visual Simulator & Storyboard Scheduler */}
          <div className="lg:col-span-12 xl:col-span-7">
            <StoryboardBuilder
              shots={shots}
              setShots={setShots}
              suggestedColors={PRESETS[inputs.format]?.suggestedColors || []}
              colorHexs={PRESETS[inputs.format]?.colorHexs || []}
              suggestedProps={PRESETS[inputs.format]?.suggestedProps || []}
            />
          </div>
        </div>

        {/* WIDGET ROW 2: TEXT DRY-IFIER & ORIGINALITY ANALYSIS */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <NarrativeDryifier
            initialDirtyText={PRESETS[inputs.format]?.exampleDirtyText || ''}
            initialDryText={PRESETS[inputs.format]?.exampleDryText || ''}
            onPushToStoryboard={handlePushNarratorText}
            activeShotNum={getActiveShotNum()}
          />

          <OriginalityAuditor />
        </div>

        {/* WIDGET ROW 3: RECTILINEAR PRODUCTION EXPORTER & PROMPTERS */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 leading-relaxed">
          <TechnicalCardGenerator inputs={inputs} />
          
          <SkillCopier />
        </div>

      </main>

      {/* Symmetrical clean signature card footer */}
      <footer className="mt-auto border-t border-black py-6 text-center font-mono text-[10px] text-[#2C2A29]/50 select-none bg-[#FAF6EE]">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <span>KRAKOW RESEARCH GROUP © 2026</span>
          <div className="flex items-center gap-1 justify-center italic font-serif text-[11px] text-[#2C2A29]/75">
            <span>„Die Perfektion liegt in der mühsam gezügelten Asymmetrie.“</span>
          </div>
          <span>GEORDNETER DATENSTROM • SYSTEM v4_OPERATOR</span>
        </div>
      </footer>
    </div>
  );
}
