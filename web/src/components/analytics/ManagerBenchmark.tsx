import React, { useState } from 'react';
import { Building2, Globe, Users, TrendingUp, TrendingDown, Filter } from 'lucide-react';
import clsx from 'clsx';

type ComparisonType = 'manager' | 'department' | 'site' | 'country';

interface BenchmarkEntity {
  id: string;
  name: string;
  type: ComparisonType;
  completionRate: number;
  averageScore: number;
  clickRate: number;
  reportRate: number;
  overdueRate: number;
  riskIndex: 'Faible' | 'Modéré' | 'Élevé' | 'Critique';
  evolution: number; // positive = up, negative = down
}

const MOCK_DATA: BenchmarkEntity[] = [
  { id: '1', name: 'Direction Technique', type: 'department', completionRate: 92, averageScore: 88, clickRate: 4, reportRate: 85, overdueRate: 2, riskIndex: 'Faible', evolution: 5 },
  { id: '2', name: 'Ressources Humaines', type: 'department', completionRate: 75, averageScore: 65, clickRate: 22, reportRate: 40, overdueRate: 15, riskIndex: 'Élevé', evolution: -3 },
  { id: '3', name: 'Ventes & Marketing', type: 'department', completionRate: 60, averageScore: 55, clickRate: 35, reportRate: 20, overdueRate: 30, riskIndex: 'Critique', evolution: -8 },
  { id: '4', name: 'Finance & Légal', type: 'department', completionRate: 98, averageScore: 92, clickRate: 2, reportRate: 90, overdueRate: 0, riskIndex: 'Faible', evolution: 2 },
  
  { id: '5', name: 'Paris (Siège)', type: 'site', completionRate: 85, averageScore: 78, clickRate: 15, reportRate: 55, overdueRate: 8, riskIndex: 'Modéré', evolution: 4 },
  { id: '6', name: 'Lyon', type: 'site', completionRate: 65, averageScore: 60, clickRate: 28, reportRate: 35, overdueRate: 22, riskIndex: 'Élevé', evolution: -5 },
  
  { id: '8', name: 'Jean Dupont', type: 'manager', completionRate: 95, averageScore: 85, clickRate: 8, reportRate: 75, overdueRate: 5, riskIndex: 'Faible', evolution: 6 },
  { id: '9', name: 'Alice Martin', type: 'manager', completionRate: 55, averageScore: 48, clickRate: 40, reportRate: 15, overdueRate: 45, riskIndex: 'Critique', evolution: -12 }
];

const riskColors = {
  'Faible': 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
  'Modéré': 'text-amber-400 bg-amber-500/10 border-amber-500/20',
  'Élevé': 'text-orange-400 bg-orange-500/10 border-orange-500/20',
  'Critique': 'text-rose-400 bg-rose-500/10 border-rose-500/20'
};

export function ManagerBenchmark() {
  const [activeTab, setActiveTab] = useState<ComparisonType>('department');

  const filteredData = MOCK_DATA.filter(d => d.type === activeTab).sort((a, b) => b.averageScore - a.averageScore);

  const tabs: { id: ComparisonType, label: string, icon: React.ElementType }[] = [
    { id: 'department', label: 'Département', icon: Users },
    { id: 'manager', label: 'Manager', icon: Users },
    { id: 'site', label: 'Site', icon: Building2 },
    { id: 'country', label: 'Pays', icon: Globe }
  ];

  return (
    <div className="bg-[#141414] border border-white/5 rounded-2xl shadow-2xl backdrop-blur-xl overflow-hidden font-sans">
      <div className="px-6 py-5 border-b border-white/5 bg-transparent flex flex-col md:flex-row md:justify-between md:items-center gap-4">
        <div>
          <h2 className="text-lg font-bold text-white tracking-tight flex items-center gap-2">
            Benchmark 360°
          </h2>
          <p className="text-sm text-gray-400 mt-1 font-medium">Comparez les performances cyber par axe organisationnel.</p>
        </div>
        
        <div className="flex bg-[#0f0f12] p-1 rounded-xl border border-white/5">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={clsx(
                "flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all",
                activeTab === tab.id 
                  ? "bg-white/10 text-white shadow-sm" 
                  : "text-gray-500 hover:text-gray-300 hover:bg-white/5"
              )}
            >
              <tab.icon className="w-4 h-4" />
              <span className="hidden sm:inline">{tab.label}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="overflow-x-auto relative z-0 hide-scrollbar">
        <table className="w-full text-left text-sm whitespace-nowrap min-w-max">
          <thead className="bg-[#0f0f12] text-gray-400 border-b border-white/5">
            <tr>
              <th className="px-6 py-4 font-bold text-xs uppercase tracking-wider min-w-[200px]">Entité</th>
              <th className="px-6 py-4 font-semibold text-xs uppercase tracking-wider text-center">Score Cyber</th>
              <th className="px-6 py-4 font-semibold text-xs uppercase tracking-wider text-center">Complétion</th>
              <th className="px-6 py-4 font-semibold text-xs uppercase tracking-wider text-center">Taux de clic</th>
              <th className="px-6 py-4 font-semibold text-xs uppercase tracking-wider text-center">Signalement</th>
              <th className="px-6 py-4 font-semibold text-xs uppercase tracking-wider text-center">Indice Risque</th>
              <th className="px-6 py-4 font-semibold text-xs uppercase tracking-wider text-right">Évolution</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5 bg-transparent">
            {filteredData.map((row) => (
              <tr key={row.id} className="hover:bg-white/[0.02] transition-colors group">
                <td className="px-6 py-4 font-bold text-gray-200 group-hover:text-white transition-colors">
                  {row.name}
                </td>
                <td className="px-6 py-4 text-center">
                  <span className={clsx("inline-flex items-center justify-center px-2.5 py-1 min-w-[3rem] rounded-lg font-bold text-sm border", 
                    row.averageScore >= 80 ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' : 
                    row.averageScore >= 60 ? 'bg-amber-500/10 text-amber-400 border-amber-500/20' : 
                    'bg-rose-500/10 text-rose-400 border-rose-500/20'
                  )}>
                    {row.averageScore}
                  </span>
                </td>
                <td className="px-6 py-4 text-center font-medium text-gray-300">
                  {row.completionRate}%
                </td>
                <td className="px-6 py-4 text-center font-medium text-gray-300">
                  {row.clickRate}%
                </td>
                <td className="px-6 py-4 text-center font-medium text-gray-300">
                  {row.reportRate}%
                </td>
                <td className="px-6 py-4 text-center">
                  <span className={clsx("inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-bold uppercase tracking-wider border", riskColors[row.riskIndex])}>
                    {row.riskIndex}
                  </span>
                </td>
                <td className="px-6 py-4 text-right">
                  <div className={clsx("flex items-center justify-end gap-1 font-bold text-sm", row.evolution >= 0 ? "text-emerald-400" : "text-rose-400")}>
                    {row.evolution >= 0 ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
                    {Math.abs(row.evolution)} pts
                  </div>
                </td>
              </tr>
            ))}
            {filteredData.length === 0 && (
              <tr>
                <td colSpan={7} className="text-center py-12">
                  <p className="text-gray-400 text-sm">Pas de données pour comparer les {activeTab}s.</p>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
