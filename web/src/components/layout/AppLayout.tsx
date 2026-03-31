import React, { useState } from 'react';
import { Sidebar } from './Sidebar';
import { Header } from './Header';
import { Outlet } from 'react-router-dom';

export const AppLayout = () => {
  const [crisisMode, setCrisisMode] = useState(false);

  return (
    <div className={`min-h-screen flex font-sans ${crisisMode ? 'bg-red-950 text-white' : 'bg-[#0D0D0D] text-gray-100'} selection:bg-brand-500/30 transition-colors duration-500`}>
      <Sidebar crisisMode={crisisMode} />
      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden">
        <Header crisisMode={crisisMode} onToggleCrisis={() => setCrisisMode(!crisisMode)} />
        {crisisMode && (
          <div className="bg-red-600 text-white text-center py-2 font-bold animate-pulse tracking-widest text-sm uppercase">
            ⚠️ Alerte Globale Activée : Mode Crise en cours ⚠️
          </div>
        )}
        <main className="flex-1 overflow-y-auto w-full px-4 sm:px-6 lg:px-8 py-8">
          <div className="max-w-7xl mx-auto space-y-8">
            <Outlet context={{ crisisMode }} />
          </div>
        </main>
      </div>
    </div>
  );
};
