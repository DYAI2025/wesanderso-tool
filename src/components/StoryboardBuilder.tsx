/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { StoryboardShot } from '../types';
import { LayoutGrid, Eye, HelpCircle, Film, Plus, Trash2, ArrowLeft, ArrowRight, Play, Square, Settings } from 'lucide-react';
import audio from '../utils/audio';

interface StoryboardBuilderProps {
  shots: StoryboardShot[];
  setShots: (update: StoryboardShot[] | ((prev: StoryboardShot[]) => StoryboardShot[])) => void;
  suggestedColors: string[];
  colorHexs: string[];
  suggestedProps: string[];
}

export const StoryboardBuilder: React.FC<StoryboardBuilderProps> = ({
  shots,
  setShots,
  suggestedColors,
  colorHexs,
  suggestedProps
}) => {
  const [selectedShotId, setSelectedShotId] = useState<string>('');
  const [showGridLines, setShowGridLines] = useState<boolean>(true);
  const [aspectRatio, setAspectRatio] = useState<'16_9' | '4_3' | '1_1'>('16_9');
  
  // Slide-show play state
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [activePlayIdx, setActivePlayIdx] = useState<number>(0);

  useEffect(() => {
    if (shots.length > 0 && !selectedShotId) {
      setSelectedShotId(shots[0].id);
    }
  }, [shots, selectedShotId]);

  // Slideshow interval
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isPlaying && shots.length > 0) {
      interval = setInterval(() => {
        audio.playTick();
        setActivePlayIdx((prev) => {
          if (prev >= shots.length - 1) {
            setIsPlaying(false);
            return 0;
          }
          const nextIdx = prev + 1;
          setSelectedShotId(shots[nextIdx].id);
          return nextIdx;
        });
      }, 3500);
    }
    return () => clearInterval(interval);
  }, [isPlaying, shots]);

  const selectedShot = shots.find(s => s.id === selectedShotId) || shots[0];

  const handleAddShot = () => {
    audio.playClick();
    const newNum = shots.length > 0 ? Math.max(...shots.map(s => s.panelNum)) + 1 : 1;
    const newShot: StoryboardShot = {
      id: `custom-${Date.now()}`,
      panelNum: newNum,
      framing: 'Centred Wide',
      brennweite: '50mm',
      bewegung: 'Statisch auf Stativ, 0-Grad-Winkel',
      blocking: 'Eine Figur agiert exakt auf dem zentralen Nullpunkt',
      objektfokus: 'Ein symmetrisch ausgerichtetes Buch',
      offtext: `Schritt ${newNum}: Protokollebene.`,
      dauer: 3.0,
      emotion: 'Symmetrisch austarierte Nüchternheit'
    };
    setShots(prev => [...prev, newShot]);
    setSelectedShotId(newShot.id);
  };

  const handleUpdateShotField = (id: string, field: keyof StoryboardShot, value: any) => {
    setShots(prev => prev.map(s => s.id === id ? { ...s, [field]: value } : s));
  };

  const handleDeleteShot = (id: string) => {
    audio.playClick();
    const filtered = shots.filter(s => s.id !== id);
    // Reorder panel numbers
    const reordered = filtered.map((s, idx) => ({ ...s, panelNum: idx + 1 }));
    setShots(reordered);
    if (selectedShotId === id && reordered.length > 0) {
      setSelectedShotId(reordered[0].id);
    }
  };

  const handleNavigatePlay = (direction: 'prev' | 'next') => {
    audio.playTick();
    const curIdx = shots.findIndex(s => s.id === selectedShotId);
    if (direction === 'prev' && curIdx > 0) {
      setSelectedShotId(shots[curIdx - 1].id);
    } else if (direction === 'next' && curIdx < shots.length - 1) {
      setSelectedShotId(shots[curIdx + 1].id);
    }
  };

  // SVG Renderer matching chosen framing preset
  const renderFramingSVG = (framing: string) => {
    const is16_9 = aspectRatio === '16_9';
    const is4_3 = aspectRatio === '4_3';
    
    // Width and heights of canvas
    const w = 400;
    const h = is16_9 ? 225 : is4_3 ? 300 : 400;

    const gridStroke = "rgba(44,42,41,0.2)";
    const guideMarkerStroke = "#A34E36";

    return (
      <svg width="100%" height="100%" viewBox={`0 0 ${w} ${h}`} className="bg-[#FAF6EE] select-none">
        {/* Draw room lines (Symmetrical walls) */}
        {framing === 'Centred Wide' && (
          <>
            {/* rear wall projection box */}
            <rect x={100} y={h*0.2} width={200} height={h*0.6} fill="none" stroke="#2C2A29" strokeWidth="1.5" strokeDasharray="3,3" />
            {/* perspective lines to corners */}
            <line x1={0} y1={0} x2={100} y2={h*0.2} stroke="#2C2A29" strokeWidth="1.5" />
            <line x1={w} y1={0} x2={300} y2={h*0.2} stroke="#2C2A29" strokeWidth="1.5" />
            <line x1={0} y1={h} x2={100} y2={h*0.8} stroke="#2C2A29" strokeWidth="1.5" />
            <line x1={w} y1={h} x2={300} y2={h*0.8} stroke="#2C2A29" strokeWidth="1.5" />
            {/* Center cabinet or door */}
            <rect x={175} y={h*0.3} width={50} height={h*0.5} fill="#D4A373" fillOpacity="0.2" stroke="#2C2A29" strokeWidth="1.5" />
            {/* Standalone minimal human stick figure standing still */}
            <circle cx={200} cy={h*0.48} r={9} fill="none" stroke="#2C2A29" strokeWidth="2" />
            <line x1={200} y1={h*0.52} x2={200} y2={h*0.68} stroke="#2C2A29" strokeWidth="2" />
            <line x1={190} y1={h*0.56} x2={210} y2={h*0.56} stroke="#2C2A29" strokeWidth="2" />
            <line x1={195} y1={h*0.78} x2={200} y2={h*0.68} stroke="#2C2A29" strokeWidth="2" />
            <line x1={205} y1={h*0.78} x2={200} y2={h*0.68} stroke="#2C2A29" strokeWidth="2" />
          </>
        )}

        {framing === 'Planimetric Medium' && (
          <>
            {/* Symmetrical flat wallboards */}
            <line x1={120} y1={0} x2={120} y2={h} stroke="#2C2A29" strokeWidth="1.5" />
            <line x1={280} y1={0} x2={280} y2={h} stroke="#2C2A29" strokeWidth="1.5" />
            {/* Hanging picture frame in exact center */}
            <rect x={150} y={h*0.1} width={100} height={h*0.3} fill="#A1CCD1" fillOpacity="0.25" stroke="#2C2A29" strokeWidth="1.5" />
            <circle cx={200} cy={h*0.25} r={8} fill="none" stroke="#2C2A29" strokeWidth="1.5" />
            {/* Human figure cut at chest */}
            <circle cx={200} cy={h*0.55} r={18} fill="none" stroke="#2C2A29" strokeWidth="2" />
            <path d={`M 160,${h} Q 200,${h*0.68} 240,${h}`} fill="none" stroke="#2C2A29" strokeWidth="2" />
            {/* Horizontal table front line */}
            <line x1={0} y1={h*0.9} x2={w} y2={h*0.9} stroke="#2C2A29" strokeWidth="2.5" />
          </>
        )}

        {framing === 'Ultra-Close Detail' && (
          <>
            {/* Circular magnifying focus zone */}
            <circle cx={200} cy={h/2} r={65} fill="#FAF6EE" stroke="#2C2A29" strokeWidth="2" />
            <circle cx={200} cy={h/2} r={3} fill="#A34E36" />
            {/* Perfect crosshair */}
            <line x1={200} y1={h/2 - 100} x2={200} y2={h/2 + 100} stroke="#2C2A29" strokeWidth="0.5" strokeDasharray="2,2" />
            <line x1={100} y1={h/2} x2={300} y2={h/2} stroke="#2C2A29" strokeWidth="0.5" strokeDasharray="2,2" />
            {/* A single mechanical screw or tiny object */}
            <circle cx={200} cy={h/2} r={30} fill="none" stroke="#2C2A29" strokeWidth="1.5" />
            <line x1={180} y1={h/2 - 15} x2={220} y2={h/2 + 15} stroke="#2C2A29" strokeWidth="2" />
            {/* Label box detailing dimensions */}
            <rect x={155} y={h/2 + 40} width={90} height={16} fill="#FAF6EE" stroke="#2C2A29" strokeWidth="1" />
            <text x={200} y={h/2 + 51} textAnchor="middle" fontSize="8" fontFamily="monospace" fill="#2C2A29">D_EXT: 3.14mm</text>
          </>
        )}

        {framing === 'Birds-Eye Knolling' && (
          <>
            {/* Knolling board background grids */}
            <rect x={15} y={15} width={w-30} height={h-30} fill="#D1C7BD" fillOpacity="0.1" stroke="#2C2A29" strokeWidth="1" strokeDasharray="4,4" />
            {/* Object 1: Symmetrical notebook topdown */}
            <rect x={60} y={h*0.3} width={70} height={100} fill="none" stroke="#2C2A29" strokeWidth="1.5" />
            <line x1={70} y1={h*0.3} x2={70} y2={h*0.3 + 100} stroke="#2C2A29" strokeWidth="1" />
            <line x1={80} y1={h*0.45} x2={120} y2={h*0.45} stroke="#2C2A29" strokeWidth="0.5" />
            <line x1={80} y1={h*0.6} x2={120} y2={h*0.6} stroke="#2C2A29" strokeWidth="0.5" />
            {/* Object 2: Symmetrical compass/scale */}
            <rect x={170} y={h*0.4} width={60} height={60} fill="none" stroke="#2C2A29" strokeWidth="1.5" />
            <circle cx={200} cy={h*0.4 + 30} r={18} fill="none" stroke="#2C2A29" strokeWidth="1" />
            {/* Object 3: Hand tools aligned straight */}
            <line x1={280} y1={h*0.2} x2={280} y2={h*0.8} stroke="#2C2A29" strokeWidth="3" />
            <circle cx={280} cy={h*0.2} r={6} fill="#FAF6EE" stroke="#2C2A29" strokeWidth="1.5" />
            <line x1={310} y1={h*0.3} x2={310} y2={h*0.7} stroke="#2C2A29" strokeWidth="2" strokeDasharray="2,2" />
            <rect x={306} y={h*0.45} width={8} height={20} fill="#E6AD12" stroke="#2C2A29" strokeWidth="1" />
          </>
        )}

        {framing === '90-Degree Whip-Pan' && (
          <>
            {/* Blur effect represented as horizontal strokes */}
            <line x1={50} y1={h*0.25} x2={w-50} y2={h*0.25} stroke="#2C2A29" strokeWidth="1" strokeOpacity="0.4" strokeDasharray="15,10,35,5" />
            <line x1={20} y1={h*0.5} x2={w-20} y2={h*0.5} stroke="#2C2A29" strokeWidth="1.5" strokeOpacity="0.6" strokeDasharray="30,5,15,20" />
            <line x1={80} y1={h*0.75} x2={w-80} y2={h*0.75} stroke="#2C2A29" strokeWidth="1" strokeOpacity="0.4" strokeDasharray="10,25,5,15" />
            {/* Direction block markers */}
            <path d={`M 120,${h*0.5 - 20} L 100,${h*0.5} L 120,${h*0.5 + 20} Z`} fill="none" stroke="#2C2A29" strokeWidth="1.5" />
            <path d={`M 280,${h*0.5 - 20} L 300,${h*0.5} L 280,${h*0.5 + 20} Z`} fill="#A34E36" stroke="#2C2A29" strokeWidth="1.5" />
            {/* Center target cursor */}
            <circle cx={200} cy={h/2} r={40} fill="none" stroke="#2C2A29" strokeWidth="1.5" strokeDasharray="4,4" />
          </>
        )}

        {/* COMPOSITION GUIDELINES OVERLAY (User Toggled) */}
        {showGridLines && (
          <>
            {/* 3x3 Rules of Thirds lines */}
            <line x1={w/3} y1={0} x2={w/3} y2={h} stroke={gridStroke} strokeWidth="1" />
            <line x1={(w*2)/3} y1={0} x2={(w*2)/3} y2={h} stroke={gridStroke} strokeWidth="1" />
            <line x1={0} y1={h/3} x2={w} y2={h/3} stroke={gridStroke} strokeWidth="1" />
            <line x1={0} y1={(h*2)/3} x2={w} y2={(h*2)/3} stroke={gridStroke} strokeWidth="1" />

            {/* Symmetrical central alignment cross */}
            <line x1={w/2} y1={0} x2={w/2} y2={h} stroke={guideMarkerStroke} strokeWidth="0.75" strokeDasharray="1,2" />
            <line x1={0} y1={h/2} x2={w} y2={h/2} stroke={guideMarkerStroke} strokeWidth="0.75" strokeDasharray="1,2" />
            
            {/* Corner balance crops */}
            <rect x={w/2 - 10} y={h/2 - 10} width={20} height={20} fill="none" stroke={guideMarkerStroke} strokeWidth="1" strokeOpacity="0.8" />
          </>
        )}

        {/* Viewfinder outer bezel frame */}
        <rect x={1} y={1} width={w-2} height={h-2} fill="none" stroke="#2C2A29" strokeWidth="4" />
      </svg>
    );
  };

  return (
    <div className="border-4 border-double border-black p-6 bg-[#FAF6EE] text-[#2C2A29] relative">
      <div className="flex flex-col lg:flex-row gap-6">
        {/* Left column: Visual Simulator & Controls */}
        <div className="w-full lg:w-1/2 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between border-b border-black pb-3 mb-4">
              <div className="flex items-center gap-2">
                <Film className="w-5 h-5 text-[#A34E36]" />
                <h3 className="font-display font-medium text-xs uppercase tracking-widest text-[#2C2A29]">
                  GEOMETRISCHER SUCHER (SIMULATOR)
                </h3>
              </div>
              
              {/* Aspect toggler */}
              <div className="flex items-center gap-1.5 font-mono text-[9px] border border-black p-0.5 bg-[#FAF6EE] rounded-sm">
                <button
                  onClick={() => { audio.playTick(); setAspectRatio('16_9'); }}
                  className={`px-1.5 py-0.5 rounded-sm cursor-pointer ${aspectRatio === '16_9' ? 'bg-[#2C2A29] text-white' : ''}`}
                >
                  16:9
                </button>
                <button
                  onClick={() => { audio.playTick(); setAspectRatio('4_3'); }}
                  className={`px-1.5 py-0.5 rounded-sm cursor-pointer ${aspectRatio === '4_3' ? 'bg-[#2C2A29] text-white' : ''}`}
                >
                  4:3
                </button>
                <button
                  onClick={() => { audio.playTick(); setAspectRatio('1_1'); }}
                  className={`px-1.5 py-0.5 rounded-sm cursor-pointer ${aspectRatio === '1_1' ? 'bg-[#2C2A29] text-white' : ''}`}
                >
                  1:1
                </button>
              </div>
            </div>

            {/* Current Shot Detail Header */}
            <div className="mb-3 bg-black/[0.03] border border-black/20 p-2.5 rounded-sm font-mono text-xs flex justify-between items-center select-none">
              <div>
                <span className="font-bold text-[#A34E36] tracking-wider uppercase">Panel #{selectedShot?.panelNum} of {shots.length}</span>
                <span className="mx-2">|</span>
                <span className="text-[#2C2A29]/70 uppercase text-[10px]">{selectedShot?.framing} ({selectedShot?.brennweite})</span>
              </div>
              <div className="flex items-center gap-1">
                <button
                  onClick={() => { audio.playTick(); setShowGridLines(!showGridLines); }}
                  className={`p-1 border border-black rounded-sm cursor-pointer ${showGridLines ? 'bg-[#E6AD12]' : 'bg-[#FAF6EE]'}`}
                  title="Hilfsgitter ein-/ausschalten"
                >
                  <LayoutGrid className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Visual simulation canvas container */}
            <div className="relative w-full border-2 border-black flex items-center justify-center p-2 bg-[#E1DBD1] shadow-[inner_2px_2px_4px_rgba(0,0,0,0.1)]">
              {/* Symmetrical guide markers external on paper */}
              <div className="absolute top-0 bottom-0 left-1/2 w-[1px] bg-red-400/20 pointer-events-none"></div>
              <div className="absolute left-0 right-0 top-1/2 h-[1px] bg-red-400/20 pointer-events-none"></div>
              
              {selectedShot ? (
                renderFramingSVG(selectedShot.framing)
              ) : (
                <div className="py-24 text-center font-serif text-sm">Kein Panel ausgewählt.</div>
              )}

              {/* Bottom active tag */}
              {selectedShot && (
                <div className="absolute bottom-4 left-4 bg-black/85 text-[#FAF6EE] px-2 py-0.5 rounded-sm font-mono text-[9px] tracking-widest uppercase">
                  Dauer: {selectedShot.dauer}s
                </div>
              )}
            </div>

            {/* Manual Slide Navigator / Live Sequence Player */}
            <div className="mt-4 flex items-center justify-between border border-black p-2.5 bg-[#FAF6EE] rounded-sm select-none">
              <div className="flex items-center gap-1 font-mono text-xs">
                <button
                  onClick={() => {
                    audio.playTick();
                    setIsPlaying(!isPlaying);
                    if(!isPlaying) setActivePlayIdx(shots.findIndex(s => s.id === selectedShotId));
                  }}
                  className={`flex items-center gap-1 px-2 py-1 border border-black cursor-pointer rounded-sm text-[10px] uppercase font-bold ${isPlaying ? 'bg-[#A34E36] text-white' : 'bg-[#E6AD12] text-black hover:bg-[#2C2A29] hover:text-white'}`}
                >
                  {isPlaying ? <Square className="w-3 h-3 fill-white" /> : <Play className="w-3 h-3 fill-black" />}
                  {isPlaying ? 'STOPPING' : 'SIMULATION'}
                </button>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  onClick={() => handleNavigatePlay('prev')}
                  disabled={shots.findIndex(s => s.id === selectedShotId) === 0}
                  className="p-1 border border-black bg-[#FAF6EE] hover:bg-[#2C2A29] hover:text-white transition-all disabled:opacity-30 cursor-pointer rounded-sm"
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>
                <span className="font-mono text-xs font-semibold px-2">
                  {shots.findIndex(s => s.id === selectedShotId) + 1} / {shots.length}
                </span>
                <button
                  onClick={() => handleNavigatePlay('next')}
                  disabled={shots.findIndex(s => s.id === selectedShotId) === shots.length - 1}
                  className="p-1 border border-black bg-[#FAF6EE] hover:bg-[#2C2A29] hover:text-white transition-all disabled:opacity-30 cursor-pointer rounded-sm"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Color Pallet Display for matching design context */}
          <div className="mt-4 border border-black p-3.5 bg-black/[0.01] rounded-sm">
            <h4 className="text-[10px] font-mono uppercase tracking-wider text-[#2C2A29]/60 mb-2">Auteur-Dramaturgie Farbpalette</h4>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                {colorHexs.map((hex, idx) => (
                  <div key={idx} className="flex flex-col items-center">
                    <div
                      className="w-8 h-8 rounded-full border border-black shadow-[1px_1px_0px_0px_rgba(0,0,0,1)]"
                      style={{ backgroundColor: hex }}
                      title={`${suggestedColors[idx]}: ${hex}`}
                    />
                    <span className="text-[8px] font-mono text-[#2C2A29]/60 mt-1">{suggestedColors[idx]}</span>
                  </div>
                ))}
              </div>
              <div className="h-8 w-[1px] bg-black/15 mx-1"></div>
              <div className="flex-1 text-[9px] font-mono leading-tight text-[#2C2A29]/75 lowercase">
                <strong className="uppercase">EMPFOHLENE REQUISITEN:</strong> {suggestedProps.join(', ')}
              </div>
            </div>
          </div>
        </div>

        {/* Right column: Form details & shot list selector */}
        <div className="w-full lg:w-1/2 flex flex-col justify-between border-t lg:border-t-0 lg:border-l border-black/20 pt-6 lg:pt-0 lg:pl-6">
          <div>
            <div className="flex items-center justify-between border-b border-black pb-3 mb-4">
              <h3 className="font-display font-medium text-xs uppercase tracking-widest text-[#2C2A29] flex items-center gap-2">
                <Settings className="w-4 h-4 text-[#2C2A29]" /> PANEL PARAMETER EDITIEREN
              </h3>
              <button
                onClick={handleAddShot}
                className="flex items-center gap-1 px-2.5 py-1 text-[10px] font-mono uppercase bg-[#2C2A29] text-[#FAF6EE] hover:bg-[#A34E36] border border-black transition-all cursor-pointer rounded-sm"
              >
                <Plus className="w-3.5 h-3.5" />
                Zufügen
              </button>
            </div>

            {selectedShot ? (
              <div className="space-y-3.5 text-xs font-mono">
                {/* Visual framing & Brennweite dropdowns */}
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[10px] text-black/60 mb-0.5">KADRAGE / FRAMING</label>
                    <select
                      value={selectedShot.framing}
                      onChange={(e) => handleUpdateShotField(selectedShot.id, 'framing', e.target.value)}
                      className="w-full bg-[#FAF6EE] border border-black p-1.5 font-medium rounded-sm"
                    >
                      <option value="Centred Wide">Centred Wide (Zentrierte Totale)</option>
                      <option value="Planimetric Medium">Planimetric Medium (Planare Halbnah)</option>
                      <option value="Ultra-Close Detail">Ultra-Close Detail (Detailmakro)</option>
                      <option value="Birds-Eye Knolling">Birds-Eye Knolling (Top-Down)</option>
                      <option value="90-Degree Whip-Pan">90-Degree Whip-Pan (Wischschwenk)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[10px] text-black/60 mb-0.5">BRENNWEITE (LENS)</label>
                    <input
                      type="text"
                      className="w-full bg-[#FAF6EE] border border-black p-1.5 rounded-sm"
                      value={selectedShot.brennweite}
                      onChange={(e) => handleUpdateShotField(selectedShot.id, 'brennweite', e.target.value)}
                    />
                  </div>
                </div>

                {/* Kameralänge, movement, duration */}
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[10px] text-black/60 mb-0.5">KAMERABEWEGUNG (DOLLY/PAN)</label>
                    <input
                      type="text"
                      className="w-full bg-[#FAF6EE] border border-black p-1.5 rounded-sm"
                      value={selectedShot.bewegung}
                      onChange={(e) => handleUpdateShotField(selectedShot.id, 'bewegung', e.target.value)}
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] text-black/60 mb-0.5">SCHNITTLÄNGE DAUER (SEKUNDEN)</label>
                    <input
                      type="number"
                      step="0.5"
                      min="0.5"
                      className="w-full bg-[#FAF6EE] border border-black p-1.5 rounded-sm"
                      value={selectedShot.dauer}
                      onChange={(e) => handleUpdateShotField(selectedShot.id, 'dauer', parseFloat(e.target.value) || 1.0)}
                    />
                  </div>
                </div>

                {/* Blocking, Object, Emotion fields */}
                <div>
                  <label className="block text-[10px] text-black/60 mb-0.5">PERSONEN BLOCKING / AKTION</label>
                  <input
                    type="text"
                    className="w-full bg-[#FAF6EE] border border-black p-1.5 rounded-sm"
                    value={selectedShot.blocking}
                    onChange={(e) => handleUpdateShotField(selectedShot.id, 'blocking', e.target.value)}
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[10px] text-black/60 mb-0.5">OBJEKTFOKUS / REQUISIT</label>
                    <input
                      type="text"
                      className="w-full bg-[#FAF6EE] border border-black p-1.5 rounded-sm"
                      value={selectedShot.objektfokus}
                      onChange={(e) => handleUpdateShotField(selectedShot.id, 'objektfokus', e.target.value)}
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] text-black/60 mb-0.5">EMOTIONALER AUSDRUCK (SUBTEXT)</label>
                    <input
                      type="text"
                      className="w-full bg-[#FAF6EE] border border-black p-1.5 rounded-sm"
                      value={selectedShot.emotion}
                      onChange={(e) => handleUpdateShotField(selectedShot.id, 'emotion', e.target.value)}
                    />
                  </div>
                </div>

                {/* Narrative Voiceover Script Input */}
                <div>
                  <label className="block text-[10px] text-black/60 mb-0.5">OFFTEXT SPRECHERPROTOKOLL (VOICEOVER)</label>
                  <textarea
                    rows={2}
                    className="w-full bg-[#FAF6EE] border border-black p-1.5 rounded-sm resize-none"
                    value={selectedShot.offtext}
                    onChange={(e) => handleUpdateShotField(selectedShot.id, 'offtext', e.target.value)}
                  />
                </div>
              </div>
            ) : (
              <div className="py-8 text-center text-xs font-mono text-black/40">Klicke oben auf "+ Zufügen", um ein Storyboard-Panel zu erstellen.</div>
            )}
          </div>

          {/* Symmetrical quick layout selection list */}
          <div className="mt-6 border-t border-black/20 pt-4">
            <label className="block text-[10px] font-mono uppercase tracking-wider text-[#2C2A29]/60 mb-2">
              Shot-Sequenz Übersicht
            </label>
            <div className="max-h-52 overflow-y-auto border border-black rounded-sm divide-y divide-black/25">
              {shots.map((shot, idx) => (
                <div
                  key={shot.id}
                  onClick={() => { audio.playTick(); setSelectedShotId(shot.id); }}
                  className={`flex items-center justify-between p-2 cursor-pointer transition-colors text-xs font-mono ${selectedShotId === shot.id ? 'bg-[#D4A373]/30 font-semibold' : 'hover:bg-black/[0.02]'}`}
                >
                  <div className="flex items-center gap-2">
                    <span className={`w-5 h-5 rounded-sm flex items-center justify-center text-[10px] text-white ${selectedShotId === shot.id ? 'bg-[#A34E36]' : 'bg-[#2C2A29]/60'}`}>
                      {shot.panelNum}
                    </span>
                    <span className="truncate max-w-[200px] text-[11px]">{shot.framing}</span>
                    <span className="text-[10px] opacity-50 font-light">• {shot.dauer}s</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="text-[9px] bg-black/5 px-1.5 py-0.5 rounded-sm opacity-65 lowercase line-clamp-1 max-w-[120px]">
                      {shot.objektfokus}
                    </span>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDeleteShot(shot.id);
                      }}
                      className="p-1 text-[#A34E36] hover:bg-[#A34E36] hover:text-white rounded-sm transition-all cursor-pointer"
                      title="Panel Löschen"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default StoryboardBuilder;
