/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Shield, KeyRound, Mail, UserPlus, LogIn, Sparkles, AlertCircle, X, ShieldAlert, MonitorCheck } from 'lucide-react';
import audio from '../utils/audio';

interface AuteurAuthGateProps {
  onClose?: () => void;
}

export const AuteurAuthGate: React.FC<AuteurAuthGateProps> = ({ onClose }) => {
  const { user, isFirebaseActive, signUp, logIn, logInWithGoogle, logOut } = useAuth();
  const [activeTab, setActiveTab] = useState<'login' | 'signup'>('login');
  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [username, setUsername] = useState<string>('');
  const [errorMsg, setErrorMsg] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  // Validate state
  const handleAuthAction = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setIsSubmitting(true);
    audio.playClick();

    if (!email || !password || (activeTab === 'signup' && !username)) {
      setErrorMsg('Bitte füllen Sie sämtliche Formularbereiche vollständig aus.');
      setIsSubmitting(false);
      return;
    }

    try {
      if (activeTab === 'login') {
        await logIn(email, password);
      } else {
        await signUp(email, password, username);
      }
      if (onClose) onClose();
    } catch (err: any) {
      console.error(err);
      if (err.message?.includes('auth/invalid-credential') || err.message?.includes('auth/user-not-found')) {
        setErrorMsg('Die angegebenen Dienstdaten (Passwort/E-Mail) stimmen nicht überein.');
      } else if (err.message?.includes('auth/email-already-in-use')) {
        setErrorMsg('Diese E-Mail-Adresse wird bereits von einem registrierten Chronisten genutzt.');
      } else if (err.message?.includes('auth/weak-password')) {
        setErrorMsg('Das gewählte Kennwort ist unzureichend komplex (mindestens 6 Zeichen empfohlen).');
      } else {
        setErrorMsg('Registrierung temporär fehlgeschlagen. Lokale Sandbox-Erstellung empfohlen.');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleGooglePortal = async () => {
    setErrorMsg('');
    setIsSubmitting(true);
    try {
      await logInWithGoogle();
      if (onClose) onClose();
    } catch (err: any) {
      console.error(err);
      setErrorMsg('Google-Zertifizierung abgebrochen oder blockiert.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (user) {
    // Elegant certified operator passport view
    return (
      <div className="border-4 border-double border-black p-6 bg-[#FAF6EE] text-[#2C2A29] max-w-sm mx-auto relative">
        <div className="absolute top-2 right-2 text-[8px] font-mono opacity-40">STUFENPASS_v4</div>
        
        <div className="text-center border-b border-black pb-4 mb-4">
          <Shield className="w-8 h-[#3A5F43] mx-auto text-[#3A5F43] mb-2" />
          <h2 className="font-display font-medium text-xs tracking-wider uppercase text-black">
            LIZENZIERTER OPERATOR-AUSWEIS
          </h2>
          <span className="font-mono text-[8px] uppercase tracking-widest text-[#A34E36] bg-black/5 px-2 py-0.5 rounded-sm inline-block mt-1">
            ZERTIFIZIERT DURCH KRAKOW
          </span>
        </div>

        <div className="space-y-3 font-mono text-[11px] leading-relaxed">
          <div className="flex justify-between border-b border-black/10 pb-1">
            <span className="opacity-60 lowercase">name des chronisten:</span>
            <span className="font-bold uppercase text-black">{user.username}</span>
          </div>

          <div className="flex justify-between border-b border-black/10 pb-1">
            <span className="opacity-60 lowercase">dienstadresse:</span>
            <span className="text-[#A34E36] select-all">{user.email}</span>
          </div>

          <div className="flex justify-between border-b border-black/10 pb-1">
            <span className="opacity-60 lowercase">akkreditierung:</span>
            <span className="font-bold underline text-[#3A5F43] uppercase">{user.role}</span>
          </div>

          <div className="flex justify-between border-b border-black/10 pb-1">
            <span className="opacity-60 lowercase">id-nummer:</span>
            <span className="text-[9px] select-all font-mono opacity-80">{user.uid.substring(0, 15)}...</span>
          </div>

          <div className="flex justify-between border-b border-black/10 pb-1">
            <span className="opacity-60 lowercase">datenbank-system:</span>
            <span className="text-[9px] text-[#4A6B82] uppercase tracking-tighter">
              {isFirebaseActive ? '📌 Live Cloud Firestore' : '⚠️ Lokales Offline-Register'}
            </span>
          </div>
        </div>

        <div className="mt-6 flex gap-3">
          {onClose && (
            <button
              onClick={() => { audio.playClick(); onClose(); }}
              className="flex-1 py-1.5 border border-black bg-white hover:bg-black/5 text-slate-800 font-mono text-[10px] tracking-wider uppercase transition-colors rounded-sm text-center"
            >
              Abbrechen
            </button>
          )}

          <button
            onClick={() => { logOut(); if (onClose) onClose(); }}
            className="flex-1 py-1.5 border border-[#A34E36] bg-[#FAF6EE] text-[#A34E36] hover:bg-[#A34E36] hover:text-white font-mono text-[10px] tracking-wider uppercase transition-colors rounded-sm text-center font-bold"
          >
            Abmelden (Log Out)
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="border-4 border-double border-black p-6 bg-[#FAF6EE] text-[#2C2A29] max-w-sm w-full mx-auto relative">
      
      {/* Absolute top Close handle */}
      {onClose && (
        <button
          onClick={onClose}
          className="absolute top-2.5 right-2.5 text-zinc-400 hover:text-black cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>
      )}

      <div className="text-center pb-4 mb-4 border-b border-black select-none">
        <KeyRound className="w-6 h-6 text-[#A34E36] mx-auto mb-1.5" />
        <h2 className="font-display font-medium text-xs tracking-wider uppercase text-black">
          LIZENZIERUNGSSTELLE FÜR CHRONISTEN
        </h2>
        <p className="font-serif italic text-[10px] text-[#2C2A29]/70 leading-normal mt-1">
          Identifizieren Sie sich, um Storyboards dauerhaft im Cloud-Register zu synchronisieren.
        </p>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-black/20 mb-4 text-[10px] font-mono select-none">
        <button
          onClick={() => { audio.playTick(); setActiveTab('login'); }}
          className={`flex-1 py-1.5 text-center uppercase tracking-wider cursor-pointer border-t border-x -mb-[1px] ${
            activeTab === 'login' ? 'bg-[#FAF6EE] border-black border-b-transparent font-bold' : 'bg-black/[0.03] border-transparent text-[#2C2A29]/65'
          }`}
        >
          Anmelden (Log In)
        </button>

        <button
          onClick={() => { audio.playTick(); setActiveTab('signup'); }}
          className={`flex-1 py-1.5 text-center uppercase tracking-wider cursor-pointer border-t border-x -mb-[1px] ${
            activeTab === 'signup' ? 'bg-[#FAF6EE] border-black border-b-transparent font-bold' : 'bg-black/[0.03] border-transparent text-[#2C2A29]/65'
          }`}
        >
          Registrieren (Sign Up)
        </button>
      </div>

      {/* Error statement box */}
      {errorMsg && (
        <div className="bg-[#A34E36]/10 border border-[#A34E36] p-2.5 rounded-sm flex items-start gap-2 text-[10px] font-mono mb-4 text-[#A34E36]">
          <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5" />
          <p className="leading-tight">{errorMsg}</p>
        </div>
      )}

      {/* Auth credentials manual Form */}
      <form onSubmit={handleAuthAction} className="space-y-3 font-mono text-[11px]">
        {activeTab === 'signup' && (
          <div>
            <label className="block text-[9px] uppercase tracking-wider text-black/60 mb-0.5">Chronistennummer / Alias-Name</label>
            <div className="relative">
              <input
                type="text"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="z.B. Herr Krakauer"
                className="w-full bg-white border border-black p-1.5 pl-7 pr-3 rounded-sm text-xs focus:outline-none"
              />
              <span className="absolute left-2 top-2 text-zinc-400">@</span>
            </div>
          </div>
        )}

        <div>
          <label className="block text-[9px] uppercase tracking-wider text-black/60 mb-0.5">Soll-Dienstadresse (E-Mail)</label>
          <div className="relative">
            <Mail className="absolute left-2 top-2 w-3.5 h-3.5 text-zinc-400" />
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="operator@institut.de"
              className="w-full bg-white border border-black p-1.5 pl-7 text-xs focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label className="block text-[9px] uppercase tracking-wider text-black/60 mb-0.5">Verschlüsselungscode (Passwort)</label>
          <div className="relative">
            <KeyRound className="absolute left-2 top-2  w-3.5 h-3.5 text-zinc-400" />
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full bg-white border border-black p-1.5 pl-7 text-xs focus:outline-none"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full py-2 bg-[#2C2A29] hover:bg-[#3A5F43] text-white font-mono text-[10px] tracking-wider font-bold uppercase transition-colors rounded-sm border border-black cursor-pointer disabled:opacity-50 mt-2"
        >
          {isSubmitting ? 'Beförderung läuft...' : activeTab === 'login' ? 'LIZENZIERUNG BESTÄTIGEN (LOG IN)' : 'OPERATOR REGISTRIEREN (SIGN UP)'}
        </button>
      </form>

      {/* Symmetrical Divider OR */}
      <div className="relative flex py-2 items-center select-none">
        <div className="flex-grow border-t border-black/15"></div>
        <span className="flex-shrink mx-3 text-[8px] font-mono uppercase text-black/45">ODER ALTERNATIV-ACCESs</span>
        <div className="flex-grow border-t border-black/15"></div>
      </div>

      {/* Google authentication Portal */}
      <button
        onClick={handleGooglePortal}
        disabled={isSubmitting}
        className="w-full py-2 bg-[#E6AD12] hover:bg-[#2C2A29] hover:text-white text-black font-mono text-[10px] tracking-wider font-bold uppercase transition-all rounded-sm border border-black cursor-pointer flex items-center justify-center gap-1.5"
      >
        <Shield className="w-3.5 h-3.5" />
        MIT GOOGLE PORTAL EINLOGGEN
      </button>

      {/* Status footer inside card */}
      <div className="mt-4 pt-3 border-t border-black/10 flex justify-between items-center text-[8px] font-mono uppercase tracking-tighter opacity-60">
        <span>ZUSTAND: OPERATIONAL</span>
        <span>{isFirebaseActive ? 'CLOUD-MODUS AKTIV' : 'SANDBOX-MODUS ELEKTIV'}</span>
      </div>
    </div>
  );
};
export default AuteurAuthGate;
