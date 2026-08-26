'use client';

import React, { useState } from 'react';
import { MessageCircle, X } from 'lucide-react';

export default function FloatingWhatsApp() {
  const [popupOpen, setPopupOpen] = useState(false);

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      {popupOpen && (
        <div className="mb-3 w-72 rounded-2xl bg-slate-950 p-4 border border-slate-800 text-white shadow-2xl space-y-3 animate-in fade-in slide-in-from-bottom-3 duration-200">
          <div className="flex items-center justify-between pb-2 border-b border-slate-800">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-xs font-bold font-mono">Al Barej Live Help</span>
            </div>
            <button onClick={() => setPopupOpen(false)} className="text-slate-400 hover:text-white">
              <X className="w-4 h-4" />
            </button>
          </div>
          <p className="text-xs text-slate-300">
            Hi there! Need a fast project quote or technical feasibility estimate?
          </p>
          <a
            href="https://wa.me/917982145805?text=Hi%20Al%20Barej%20Tech%2C%20I%20would%20like%20to%20discuss%20a%20project."
            target="_blank"
            rel="noopener noreferrer"
            className="block w-full py-2.5 px-3 rounded-xl bg-emerald-500 text-slate-950 text-center text-xs font-bold hover:bg-emerald-400 transition-colors"
          >
            Chat On WhatsApp
          </a>
        </div>
      )}

      <button
        onClick={() => setPopupOpen(!popupOpen)}
        className="p-4 rounded-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 shadow-xl shadow-emerald-500/30 transition-transform hover:scale-110 active:scale-95"
        aria-label="Open WhatsApp Support"
      >
        <MessageCircle className="w-6 h-6 fill-current" />
      </button>
    </div>
  );
}