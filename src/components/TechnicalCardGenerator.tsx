/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { ProjectInputs } from '../types';
import { Camera, Check, Copy, Clipboard, FileText, RefreshCw, Eye } from 'lucide-react';
import audio from '../utils/audio';

interface TechnicalCardGeneratorProps {
  inputs: ProjectInputs;
}

export const TechnicalCardGenerator: React.FC<TechnicalCardGeneratorProps> = ({ inputs }) => {
  const [framerate, setFramerate] = useState<number>(25);
  const [aperture, setAperture] = useState<string>('f/4.0');
  const [iso, setIso] = useState<number>(400);
  const [cameraMatchMarkdown, setCameraMatchMarkdown] = useState<string>('');
  const [copied, setCopied] = useState<boolean>(false);

  // Auto calculate matching guidelines based on selected choices
  const calculateShutter = (fps: number) => `1/${fps * 2} Sek.`;
  
  const getKelvin = (light: string) => {
    if (light === 'daylight') return '5600K (Tageslicht)';
    if (light === 'kunstlicht') return '3200K (Kunstlicht/Warm)';
    return '4500K (Mischlicht)';
  };

  const getApertureAdvice = (val: string) => {
    if (val === 'f/1.4' || val === 'f/1.8' || val === 'f/2.0') {
      return 'ACHTUNG: F-Stopp für flache planare Geometrien ungeeignet. Symmetriebegrenzungen verschwimmen. Abblenden auf f/4.0 empfohlen.';
    }
    return 'GUT: Hohe Tiefenschärfe garantiert geometrische Parallelität aller Wandkanten.';
  };

  const getNdAdvice = (light: string) => {
    if (light === 'daylight') return 'ND8 oder ND64 Filter dringend ratsam (hält Shutter bei 180°)';
    return 'Kein ND-Filter notwendig bei gedämpfter Raumausleuchtung';
  };

  useEffect(() => {
    const shutterVal = calculateShutter(framerate);
    const kelvinVal = getKelvin(inputs.lightingType);
    const apertureVal = getApertureAdvice(aperture);
    const ndVal = getNdAdvice(inputs.lightingType);

    const matchText = `# Kamera-Setup-Share für Production Handoff

## Projekt-Kontext
- Format: ${inputs.format.replace('_', ' ').toUpperCase()}
- Drehort: ${inputs.location}
- Ziel-Look: Symmetrisch, Planimetrisch parallel, gedämpfte Sättigung, hohe Schärfentiefe
- Komplexität: ${inputs.multiCamera ? 'Multi-Camera synchronisiert' : 'Single Operator'}

## Kamera A (Hauptkamera)
- Body: ${inputs.equipment}
- Objektiv: ${inputs.lensType}

${inputs.multiCamera ? `## Kamera B (Assistenten-Kamera)
- Body: ${inputs.assistantCamera}
- Sync-Objektiv: Entsprechende Prime-Brennweite
` : ''}

## Kamerametriken & Belichtungs-Synchronisation
| Parameter | Soll-Wert | Begründung / Vorschrift |
|---|---|---|
| AUFLÖSUNG | 4K UHD (3840 x 2160) | Einheitlicher Master-Standard |
| FRAMERATE | ${framerate}.00 fps | Konstante Zeitachse, niemals mischen |
| SHUTTER SPEED | ${shutterVal} | Strikt 180-Grad-Shutter-Regel für organische Bewegung |
| BLENDE (APERTURE)| ${aperture} | ${apertureVal} |
| BELICHTUNGS-ISO | ISO ${iso} | Manueller Wert, mindert digitales Sensorrauschen |
| WHITE BALANCE | ${kelvinVal} | FIXIEREN. Automatische Weißabgleiche sind verboten! |
| ND-FILTER | ${ndVal} | Verhindert Überbelichtung bei planarer Offenblende |

## Fokus & Stabilisierung
| Setting | Status | Richtlinie |
|---|---|---|
| FOKUSMETHODE | MANUELL (Sperre vor Take) | Kein AF-Pumpen bei Symmetriebewegung |
| STABILISIERUNG | STATIV: AUS  | Sensor-Shift-Stabilisatoren verzerren Stativaufnahmen |

## eiserne Take-Regeln (Clipdisziplin)
1. **Pre-Roll:** Nach Auslösen des Rec-Buttons exakt 5 Sekunden stillschweigendes Stillhalten aller Akteure und Kamera-Operatoren.
2. **Aktion:** Bewegung der Hände oder Gegenstände linear durchführen (keine willkürlichen schrägen Achsen).
3. **Post-Roll:** Nach Beendigung der Bewegung weitere 5 Sekunden still verharren, bevor die Aufnahme gestoppt wird.
4. **Mindestclip-Länge:** Jeder Clip muss mindestens 12 Sekunden Datenstrom enthalten.

## Bildaufbau-Gesetze (Grid)
- **Gitter raster:** Aktivieren (Drittelsystem + Fadenkreuz zentriert).
- **Parallelen:** Kanten von Wänden, Schränken und Böden müssen absolut horizontal/vertikal im Raster flüchten.
- **Wedges / Zooms:** Zoomen während des Takes ist untersagt. Lieber nähere Einstellungswechsel drehen (Drei-Größen-Regel: Wide, Medium, Close-Up pro Requisit)`;

    setCameraMatchMarkdown(matchText);
  }, [inputs, framerate, aperture, iso]);

  const handleCopy = () => {
    audio.playClick();
    navigator.clipboard.writeText(cameraMatchMarkdown);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="border-4 border-double border-black p-6 bg-[#FAF6EE] text-[#2C2A29] relative">
      <div className="flex items-center gap-2 border-b border-black pb-4 mb-5">
        <Camera className="w-5 h-5 text-[#4A6B82]" />
        <h2 className="font-display font-medium text-sm uppercase tracking-widest text-[#2C2A29]">
          MATCHING-RECHNER & CAMERA-SETUP-SHARE
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Left Interactive Calculator Pane */}
        <div className="md:col-span-1 space-y-4 font-mono text-xs">
          <div className="bg-[#FAF6EE] border border-black p-4 rounded-sm space-y-4">
            <h4 className="font-display font-semibold uppercase tracking-wider text-[11px] border-b border-black/15 pb-2">
              Kamera-Parameter anpassen
            </h4>

            {/* Framerate Slider */}
            <div>
              <div className="flex justify-between items-center mb-1">
                <span className="uppercase text-[9px] tracking-wider font-semibold">Ziel-Framerate:</span>
                <span className="font-bold text-[#A34E36]">{framerate} fps</span>
              </div>
              <div className="flex gap-2">
                {[24, 25, 50].map((fps) => (
                  <button
                    key={fps}
                    onClick={() => { audio.playTick(); setFramerate(fps); }}
                    className={`flex-1 py-1 border border-black rounded-sm cursor-pointer ${framerate === fps ? 'bg-[#2C2A29] text-white' : 'bg-none hover:bg-black/5'}`}
                  >
                    {fps} {fps === 50 ? 'Slow' : 'Kin'}
                  </button>
                ))}
              </div>
            </div>

            {/* Aperture selection */}
            <div>
              <label className="block uppercase text-[9px] tracking-wider font-semibold mb-1">Gewählte Blende (Aperture):</label>
              <select
                value={aperture}
                onChange={(e) => { audio.playTick(); setAperture(e.target.value); }}
                className="w-full bg-[#FAF6EE] border border-black p-1.5 rounded-sm"
              >
                <option value="f/1.4">f/1.4 (Sehr weich - Riskant)</option>
                <option value="f/2.8">f/2.8 (Mäßige Isolation)</option>
                <option value="f/4.0">f/4.0 (Empfohlenes Minimum)</option>
                <option value="f/5.6">f/5.6 (Stabil flach - Ideal)</option>
                <option value="f/8.0">f/8.0 (Maximale Details - Knolling)</option>
              </select>
            </div>

            {/* ISO Value slider */}
            <div>
              <div className="flex justify-between items-center mb-1">
                <span className="uppercase text-[9px] tracking-wider font-semibold">Sensor-Brillanz (ISO):</span>
                <span className="font-bold text-[#A34E36]">ISO {iso}</span>
              </div>
              <input
                type="range"
                min="100"
                max="3200"
                step="100"
                value={iso}
                onChange={(e) => { audio.playTick(); setIso(parseInt(e.target.value)); }}
                className="w-full h-1 bg-black rounded-lg appearance-none cursor-pointer accent-[#A34E36]"
              />
              <div className="flex justify-between text-[8px] text-black/50 mt-1">
                <span>Rauschfrei (100)</span>
                <span>Grenzwert (3200)</span>
              </div>
            </div>
          </div>

          <div className="bg-[#A1CCD1]/15 border border-[#4A6B82]/30 p-3.5 rounded-sm space-y-2">
            <h5 className="font-semibold uppercase tracking-wider text-[9px] text-[#4A6B82] flex items-center gap-1">
              <RefreshCw className="w-3 h-3" /> MATCHING MATHEMATIK
            </h5>
            <div className="space-y-1 text-[11px] leading-snug">
              <p>
                <strong>Belichtungszeit:</strong> 25 fps bedarf exakt einer Verschlusszeit von <strong className="text-[#A34E36]">{calculateShutter(framerate)}</strong> (180° Shutter).
              </p>
              <p className="mt-1">
                <strong>Blenden-Status:</strong> {getApertureAdvice(aperture)}
              </p>
            </div>
          </div>
        </div>

        {/* Right Printable Handoff Production Card */}
        <div className="md:col-span-2 flex flex-col justify-between border-t md:border-t-0 md:border-l border-black/20 pt-6 md:pt-0 md:pl-6">
          <div className="bg-[#FAF6EE] border border-black p-4 rounded-sm shadow-[inner_1px_1px_4px_rgba(0,0,0,0.05)] relative font-mono text-[10px] leading-normal h-80 overflow-y-auto select-text">
            {/* Vintage typewriter paper styling */}
            <div className="absolute top-0 bottom-0 left-8 w-[1px] bg-red-400/15 pointer-events-none"></div>
            <pre className="whitespace-pre-wrap font-mono text-[#2C2A29] leading-relaxed pl-4">
              {cameraMatchMarkdown}
            </pre>
          </div>

          <div className="mt-4 flex items-center justify-between font-mono text-xs">
            <span className="text-[9px] text-[#2C2A29]/60 lowercase">
              DOKUMENT: 4K_MATCHCARD_${inputs.format.toUpperCase()}.MD
            </span>
            <button
              onClick={handleCopy}
              className="flex items-center gap-1.5 px-4 py-2 border border-black bg-[#E6AD12] text-black hover:bg-[#2C2A29] hover:text-white transition-colors cursor-pointer rounded-sm uppercase tracking-wider font-semibold text-[10px]"
            >
              {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              {copied ? 'Kopiert' : 'Karte Kopieren (Markdown)'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
export default TechnicalCardGenerator;
