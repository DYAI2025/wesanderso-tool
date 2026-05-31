/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { useAuth, NotificationDispatch, NotificationCategory } from '../context/AuthContext';
import { Mail, MailOpen, Trash2, Calendar, Bell, ChevronRight, Inbox, CheckSquare, Sparkles } from 'lucide-react';
import audio from '../utils/audio';

interface NotificationsCenterProps {
  onClose?: () => void;
}

export const NotificationsCenter: React.FC<NotificationsCenterProps> = ({ onClose }) => {
  const { 
    notifications, 
    markNotificationAsRead, 
    clearNotification, 
    isFirebaseActive 
  } = useAuth();

  const getCategoryLabel = (category: NotificationCategory) => {
    switch (category) {
      case 'feature_update': return 'SYSTEM-AKTUALISIERUNG';
      case 'update': return 'DATEN-VERSTÄNDIGUNG';
      case 'recommendation': return 'AUTEUR-REKOMMENDATION';
      default: return 'MITTEILUNG';
    }
  };

  const getCategoryColor = (category: NotificationCategory) => {
    switch (category) {
      case 'feature_update': return 'text-[#A34E36] bg-[#A34E36]/10 border-[#A34E36]/30';
      case 'update': return 'text-[#4A6B82] bg-[#4A6B82]/10 border-[#4A6B82]/30';
      case 'recommendation': return 'text-[#3A5F43] bg-[#3A5F43]/10 border-[#3A5F43]/30';
      default: return 'text-zinc-600 bg-zinc-100 border-zinc-200';
    }
  };

  const formatTimestamp = (isoStr: string) => {
    try {
      const d = new Date(isoStr);
      return d.toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' }) + ' Uhr';
    } catch {
      return 'Dienstzeit';
    }
  };

  const handleReadAll = () => {
    audio.playMechanicalToggle();
    notifications.forEach(n => {
      if (!n.isRead) {
        markNotificationAsRead(n.id);
      }
    });
  };

  const unreadCount = notifications.filter(n => !n.isRead).length;

  return (
    <div className="border-4 border-double border-black p-5 bg-[#FAF6EE] text-[#2C2A29] w-80 sm:w-96 max-w-full relative select-none">
      <div className="absolute top-2 right-2 text-[8px] font-mono opacity-40">SYSTEM_LETTERBOX_V2</div>

      {/* Header section */}
      <div className="flex items-center justify-between border-b border-black pb-3 mb-4">
        <div className="flex items-center gap-2">
          <Bell className="w-4 h-4 text-[#A34E36]" />
          <h2 className="font-display font-medium text-xs tracking-wider uppercase text-black">
            KRAKAUER MITTEILUNGSTRÄGER (INBOX)
          </h2>
        </div>
        {unreadCount > 0 && (
          <span className="font-mono text-[9px] bg-[#A34E36] text-white px-2 py-0.5 rounded-full font-bold">
            {unreadCount} NEU
          </span>
        )}
      </div>

      <p className="font-serif italic text-[10px] text-[#2C2A29]/75 mb-4 leading-normal">
        „Postfach des aktiven Chronisten. Sämtliche prozeduralen Updates, Systemänderungen sowie planimetrische Bild-Verhaltensregeln laufen hier synchronisiert auf.“
      </p>

      {/* Actions */}
      {notifications.length > 0 && (
        <div className="flex justify-between items-center mb-3">
          <button
            onClick={handleReadAll}
            disabled={unreadCount === 0}
            className="text-[9px] font-mono uppercase tracking-wider text-black hover:text-[#3A5F43] flex items-center gap-1 cursor-pointer disabled:opacity-40"
          >
            <CheckSquare className="w-3 h-3" />
            Sämtliche als gelesen stempeln
          </button>
          
          <span className="text-[8px] font-mono text-zinc-400">
            REGISTERSYNC: {isFirebaseActive ? 'SECURE_CLOUD' : 'LOCAL_CACHE'}
          </span>
        </div>
      )}

      {/* Notifications list thread */}
      <div className="max-h-80 overflow-y-auto space-y-3 pr-1.5 scrollbar-thin">
        {notifications.length === 0 ? (
          <div className="py-8 text-center border border-dashed border-black/25 rounded-sm bg-black/[0.01]">
            <Inbox className="w-8 h-8 text-zinc-300 mx-auto mb-2" />
            <p className="font-mono text-[10px] text-zinc-500 uppercase tracking-wider">
              Keine unzustellbaren Mitteilungen vorhanden.
            </p>
            <p className="font-serif italic text-[9px] text-zinc-400 mt-1">
              Das Register des Chronisten ist fehlerfrei geordnet.
            </p>
          </div>
        ) : (
          notifications.map((item) => (
            <div
              key={item.id}
              onClick={() => {
                if (!item.isRead) {
                  markNotificationAsRead(item.id);
                }
              }}
              className={`p-3 border rounded-sm transition-all relative cursor-pointer ${
                item.isRead 
                  ? 'bg-black/[0.005] border-black/10 opacity-75 hover:bg-black/[0.015]' 
                  : 'bg-white border-black shadow-[2px_2px_0px_rgba(0,0,0,1)] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[1px_1px_0px_rgba(0,0,0,1)]'
              }`}
            >
              {/* Category tag */}
              <div className="flex items-center justify-between mb-1.5">
                <span className={`font-mono text-[8px] font-bold px-1.5 py-0.5 border rounded-sm tracking-wider ${getCategoryColor(item.category)}`}>
                  {getCategoryLabel(item.category)}
                </span>
                
                <span className="font-mono text-[8px] text-zinc-400 flex items-center gap-1 select-none">
                  <Calendar className="w-2.5 h-2.5" />
                  {formatTimestamp(item.timestamp)}
                </span>
              </div>

              {/* Title & Description */}
              <h4 className="font-display font-bold text-[11px] text-black uppercase tracking-tight flex items-center gap-1.5">
                {!item.isRead && <span className="w-1.5 h-1.5 rounded-full bg-[#A34E36] shrink-0"></span>}
                {item.title}
              </h4>
              
              <p className="font-serif italic text-[10.5px] text-zinc-700 leading-snug mt-1 text-justify">
                {item.description}
              </p>

              {/* Action buttons inside item */}
              <div className="mt-2.5 pt-2 border-t border-black/5 flex justify-between items-center">
                <span className="font-mono text-[8.5px] text-zinc-400 lowercase">
                  dispatch_id: {item.id.toUpperCase()}
                </span>

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    clearNotification(item.id);
                  }}
                  className="p-1 hover:bg-red-50 hover:text-red-600 rounded-sm cursor-pointer transition-colors text-zinc-400"
                  title="Aus Register tilgen"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {onClose && (
        <button
          onClick={() => { audio.playClick(); onClose(); }}
          className="mt-4 w-full py-2 bg-black hover:bg-[#A34E36] text-white font-mono text-[9px] tracking-wider uppercase transition-colors rounded-sm text-center border border-black cursor-pointer"
        >
          Mitteilungsträger Schliessen
        </button>
      )}
    </div>
  );
};
export default NotificationsCenter;
