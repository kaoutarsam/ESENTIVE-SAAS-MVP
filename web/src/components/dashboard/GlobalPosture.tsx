import React from 'react';

interface GlobalPostureProps {
  safeUsers: number;
  orangeUsers: number;
  redUsers: number;
  pendingUsers: number;
  totalUsers: number;
}

export function GlobalPosture({ safeUsers, orangeUsers, redUsers, pendingUsers, totalUsers }: GlobalPostureProps) {
  const safePct = totalUsers > 0 ? (safeUsers / totalUsers) * 100 : 0;
  const orangePct = totalUsers > 0 ? (orangeUsers / totalUsers) * 100 : 0;
  const redPct = totalUsers > 0 ? (redUsers / totalUsers) * 100 : 0;
  const pendingPct = totalUsers > 0 ? (pendingUsers / totalUsers) * 100 : 0;

  return (
    <div className="bg-[#141414] rounded-2xl p-6 border border-white/5 shadow-2xl backdrop-blur-xl col-span-1 lg:col-span-2 flex flex-col justify-center">
      <h3 className="text-base font-bold text-white mb-2">Posture Globale (Live)</h3>
      <p className="text-sm text-gray-400 mb-6 font-medium">Répartition des niveaux de risques basés sur les interactions Teams.</p>
      
      {/* Progress Bar */}
      <div className="w-full h-8 flex rounded-xl overflow-hidden mb-6 bg-white/5 shadow-inner border border-white/5">
        <div style={{ width: `${safePct}%` }} className="bg-emerald-500 h-full transition-all duration-1000 ease-out" title={`Sécurisés: ${safePct.toFixed(1)}%`} />
        <div style={{ width: `${orangePct}%` }} className="bg-amber-500 h-full transition-all duration-1000 ease-out" title={`À Risque (Orange): ${orangePct.toFixed(1)}%`} />
        <div style={{ width: `${redPct}%` }} className="bg-rose-500 h-full transition-all duration-1000 ease-out" title={`Critique (Rouge): ${redPct.toFixed(1)}%`} />
        <div style={{ width: `${pendingPct}%` }} className="bg-gray-600 h-full transition-all duration-1000 ease-out pattern-diagonal-lines-sm" title={`En attente: ${pendingPct.toFixed(1)}%`} />
      </div>

      {/* Legend */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <LegendItem dotColor="bg-emerald-500" label="Sécurisés" value={safeUsers} pct={safePct} />
        <LegendItem dotColor="bg-amber-500" label="Vigilance (Orange)" value={orangeUsers} pct={orangePct} />
        <LegendItem dotColor="bg-rose-500" label="Critiques (Rouge)" value={redUsers} pct={redPct} />
        <LegendItem dotColor="bg-gray-600" label="Onboarding" value={pendingUsers} pct={pendingPct} />
      </div>
    </div>
  );
}

function LegendItem({ dotColor, label, value, pct }: { dotColor: string, label: string, value: number, pct: number }) {
  return (
    <div className="flex flex-col gap-1">
      <div className="flex items-center gap-2">
        <div className={`w-2.5 h-2.5 rounded-full ${dotColor}`}></div>
        <span className="text-xs font-semibold text-gray-400">{label}</span>
      </div>
      <div className="flex items-baseline gap-2 pl-4">
        <span className="text-xl font-bold text-white">{value}</span>
        <span className="text-xs font-medium text-gray-500">({pct.toFixed(0)}%)</span>
      </div>
    </div>
  );
}
