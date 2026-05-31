/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Film, Volume2, VolumeX, Eye, Info, Bell, Shield, User, Loader2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { AuteurAuthGate } from './AuteurAuthGate';
import { NotificationsCenter } from './NotificationsCenter';
import audio from '../utils/audio';

interface HeaderProps {
  onToggleGuidelines: () => void;
  showGuidelines: boolean;
}

export const AestheticHeader: React.FC<HeaderProps> = ({ onToggleGuidelines, showGuidelines }) => {
  const [utcTime, setUtcTime] = useState<string>('2026-05-31 14:12:14');
  const [soundOn, setSoundOn] = useState<boolean>(true);
  const [isAuthOpen, setIsAuthOpen] = useState<boolean>(false);
  const [isInboxOpen, setIsInboxOpen] = useState<boolean>(false);

  const { user, loading, notifications } = useAuth();
  const unreadCount = notifications.filter(n => !n.isRead).length;

  useEffect(() => {
    // Current UTC clock synchronization
    const timer = setInterval(() => {
      const now = new Date();
      const formatNum = (n: number) => n.toString().padStart(2, '0');
      const utcString = `${now.getUTCFullYear()}-${formatNum(now.getUTCMonth() + 1)}-${formatNum(now.getUTCDate())} ${formatNum(now.getUTCHours())}:${formatNum(now.getUTCMinutes())}:${formatNum(now.getUTCSeconds())}`;
      setUtcTime(utcString);
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const handleToggleSound = () => {
    const nextState = !soundOn;
    setSoundOn(nextState);
    audio.toggleSound(nextState);
    if (nextState) {
      audio.startProjectorHum();
      audio.playMechanicalToggle();
    } else {
      audio.stopProjectorHum();
    }
  };

  const toggleAuth = () => {
    audio.playClick();
    setIsAuthOpen(!isAuthOpen);
    setIsInboxOpen(false);
  };

  const toggleInbox = () => {
    audio.playClick();
    setIsInboxOpen(!isInboxOpen);
    setIsAuthOpen(false);
  };

  return (
    <header className="relative w-full border-b border-black py-6 bg-[#FAF6EE] select-none text-[#2C2A29] z-50">
      {/* Decorative center crosshair to emphasize symmetry */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 pointer-events-none opacity-40">
        <div className="absolute top-0 bottom-0 left-1/2 w-[1px] bg-black"></div>
        <div className="absolute left-0 right-0 top-1/2 h-[1px] bg-black"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full border border-black bg-[#FAF6EE]"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        {/* Left corner details: Active certified Operator Info */}
        <div className="text-xs font-mono tracking-wider flex items-center gap-3">
          <span className="bg-[#2C2A29] text-[#FAF6EE] px-2 py-0.5 rounded-sm font-semibold tracking-widest text-[10px]">
            SYS.v5
          </span>
          
          {loading ? (
            <div className="flex items-center gap-1.5 text-zinc-400">
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
              <span>Prüfe Lizenz...</span>
            </div>
          ) : user ? (
            <button
              onClick={toggleAuth}
              className="flex items-center gap-2 bg-[#3A5F43]/15 text-[#3A5F43] border border-[#3A5F43]/30 px-2.5 py-1 rounded-sm text-[10px] uppercase font-bold hover:bg-[#3A5F43]/25 transition-colors cursor-pointer"
            >
              <Shield className="w-3.5 h-3.5" />
              <span>OPERATOR: {user.username}</span>
            </button>
          ) : (
            <button
              onClick={toggleAuth}
              className="flex items-center gap-2 bg-[#A34E36]/15 text-[#A34E36] border border-[#A34E36]/30 px-2.5 py-1 rounded-sm text-[10px] uppercase font-bold hover:bg-[#A34E36]/25 transition-colors cursor-pointer animate-pulse"
            >
              <User className="w-3.5 h-3.5" />
              <span>GÄSTELABOR (LOGIN ERFORDERLICH)</span>
            </button>
          )}
        </div>

        {/* Center Title Logo */}
        <div className="flex flex-col items-center justify-center text-center">
          <div className="flex items-center gap-2 mb-1 cursor-pointer" onClick={toggleAuth}>
            <Film className="w-5 h-5 text-[#A34E36]" />
            <h1 className="font-display font-bold tracking-[0.25em] text-lg uppercase text-black">
              ANDERSONIAN
            </h1>
          </div>
          <p className="font-serif italic text-xs text-[#2C2A29]/75 tracking-wider">
            Practical Film Advisor & Matching Operator System
          </p>
        </div>

        {/* Right controls */}
        <div className="flex items-center gap-3 justify-between md:justify-end text-xs font-mono">
          {/* Notifications letterbox inbox dispatcher */}
          <button
            onClick={toggleInbox}
            className={`relative flex items-center gap-2 px-3 py-1.5 border border-black hover:bg-[#2C2A29] hover:text-[#FAF6EE] transition-all rounded-sm cursor-pointer ${
              isInboxOpen ? 'bg-[#4A6B82] text-white border-black font-semibold' : 'bg-[#FAF6EE]'
            }`}
            title="Krakauer Mitteilungsträger (Inbox)"
          >
            <Bell className="w-4 h-4" />
            <span className="uppercase text-[10px] tracking-wide font-medium">DISPATCHES</span>
            {unreadCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-[#A34E36] border border-black text-white text-[9px] font-bold rounded-full flex items-center justify-center animate-bounce shadow-md">
                {unreadCount}
              </span>
            )}
          </button>

          {/* Sound Control */}
          <button
            id="sound-toggle"
            onClick={handleToggleSound}
            className={`flex items-center gap-2 px-3 py-1.5 border border-black hover:bg-[#2C2A29] hover:text-[#FAF6EE] transition-all rounded-sm cursor-pointer ${
              soundOn ? 'bg-[#FAF6EE]' : 'bg-[#E5DFD3] text-[#2C2A29]/50'
            }`}
            title="Akustische mechanische Rückmeldung umschalten"
          >
            {soundOn ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
            <span className="uppercase text-[10px] tracking-wide font-medium">
              {soundOn ? 'Aktiv' : 'Stumm'}
            </span>
          </button>

          {/* Guidelines view toggler */}
          <button
            id="guidelines-toggle"
            onClick={() => {
              audio.playClick();
              onToggleGuidelines();
            }}
            className={`flex items-center gap-2 px-3 py-1.5 border border-black hover:bg-[#2C2A29] hover:text-[#FAF6EE] transition-all rounded-sm cursor-pointer ${
              showGuidelines ? 'bg-[#D4A373] text-black border-black font-semibold' : 'bg-[#FAF6EE]'
            }`}
          >
            <Info className="w-4 h-4" />
            <span className="uppercase text-[10px] tracking-wide font-medium">VORSCHRIFT</span>
          </button>
        </div>
      </div>

      {/* OVERLAY POPUPS - Symmetrical projection mapping right under header */}
      <div className="max-w-7xl mx-auto px-6 relative">
        {isAuthOpen && (
          <div className="absolute left-6 top-4 shadow-[6px_6px_0px_rgba(0,0,0,1)] z-50 animate-[fadeIn_0.15s_ease-out]">
            <AuteurAuthGate onClose={() => setIsAuthOpen(false)} />
          </div>
        )}

        {isInboxOpen && (
          <div className="absolute right-6 top-4 shadow-[6px_6px_0px_rgba(0,0,0,1)] z-50 animate-[fadeIn_0.15s_ease-out]">
            <NotificationsCenter onClose={() => setIsInboxOpen(false)} />
          </div>
        )}
      </div>

      {/* Synchronized system clock bar */}
      <div className="w-full mt-4 border-t border-dashed border-black/20 pt-2 px-6 flex justify-between items-center text-[10px] font-mono text-[#2C2A29]/60">
        <span>PROJEKT-VORGABE: GEOMETRISCHES DESIGN & NICHT-IMITATIVE AUTEUR-STRUKTUR</span>
        <span className="font-medium tracking-widest">{utcTime} UTC</span>
      </div>
    </header>
  );
};
