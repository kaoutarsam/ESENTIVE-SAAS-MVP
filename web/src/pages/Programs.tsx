import React, { useState } from 'react';
import { BookOpen, Users, Clock, AlertTriangle, ChevronDown, CheckCircle2, PlayCircle, MoreHorizontal, BellRing } from 'lucide-react';
import clsx from 'clsx';

// Type definitions for the mock UI
interface ModuleStatus {
  id: string;
  name: string;
  participants: number;
  completionRate: number;
  overdue: number;
  dueDate: string;
  status: 'active' | 'completed' | 'draft';
  type: string;
}

interface Cohort {
  id: string;
  title: string;
  year: string;
  modules: ModuleStatus[];
  isExpanded: boolean;
}

const mockCohorts: Cohort[] = [
  {
    id: 'c1',
    title: 'Cohorte Q1 - Onboarding Sécurité',
    year: '2026',
    isExpanded: true,
    modules: [
      { id: 'm1', name: 'Fondamentaux Phishing', participants: 145, completionRate: 85, overdue: 12, dueDate: '15 Fév 2026', status: 'completed', type: 'Micro-learning' },
      { id: 'm2', name: 'Sécurité M365 & Identité', participants: 145, completionRate: 42, overdue: 38, dueDate: '30 Mar 2026', status: 'active', type: 'Formation Interactive' }
    ]
  },
  {
    id: 'c2',
    title: 'Cohorte Q2 - Cyber Risques Avancés',
    year: '2026',
    isExpanded: true,
    modules: [
      { id: 'm3', name: 'Ingénierie Sociale Avancée', participants: 80, completionRate: 5, overdue: 0, dueDate: '15 Mai 2026', status: 'active', type: 'Serious Game' },
      { id: 'm4', name: 'Protection des données (RGPD)', participants: 80, completionRate: 0, overdue: 0, dueDate: '30 Juin 2026', status: 'draft', type: 'Webinaire' }
    ]
  }
];

export function Programs() {
  const [cohorts, setCohorts] = useState<Cohort[]>(mockCohorts);

  const toggleCohort = (id: string) => {
    setCohorts(cohorts.map(c => c.id === id ? { ...c, isExpanded: !c.isExpanded } : c));
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-12">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight">Programmes</h1>
          <p className="text-sm text-gray-400 mt-1">Orchestrez vos cohortes et suivez l'engagement pédagogique en temps réel.</p>
        </div>
        <button className="inline-flex items-center gap-2 px-5 py-2.5 bg-brand-600 hover:bg-brand-500 text-white rounded-lg font-medium transition-colors shadow-[0_0_15px_rgba(239,68,68,0.3)] hover:shadow-[0_0_25px_rgba(239,68,68,0.5)]">
          <BookOpen className="w-4 h-4" />
          Nouveau Programme
        </button>
      </div>

      <div className="space-y-6">
        {cohorts.map((cohort) => (
          <div key={cohort.id} className="bg-[#121214] border border-white/5 rounded-xl overflow-hidden shadow-xl transition-all">
            {/* Cohort Header */}
            <div 
              className="flex items-center justify-between px-6 py-4 cursor-pointer hover:bg-white/[0.02] transition-colors"
              onClick={() => toggleCohort(cohort.id)}
            >
              <div className="flex items-center gap-4">
                <div className={clsx(
                  "p-2 rounded-lg transition-transform duration-300",
                  cohort.isExpanded ? "bg-brand-500/20 text-brand-400 rotate-180" : "bg-white/5 text-gray-400"
                )}>
                  <ChevronDown className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-white flex items-center gap-3">
                    {cohort.title}
                    <span className="px-2 py-0.5 rounded-full bg-white/10 text-xs font-semibold text-gray-300">
                      {cohort.year}
                    </span>
                  </h2>
                  <p className="text-sm text-gray-500 mt-0.5">{cohort.modules.length} modules planifiés</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <button className="text-gray-400 hover:text-white p-2 rounded-lg hover:bg-white/10 transition-colors" onClick={(e) => e.stopPropagation()}>
                  <MoreHorizontal className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Modules Grid */}
            {cohort.isExpanded && (
              <div className="border-t border-white/5 p-6 bg-[#0a0a0c]">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {cohort.modules.map((module) => (
                    <div key={module.id} className="group relative bg-[#18181b] border border-white/5 rounded-xl p-5 hover:border-brand-500/50 transition-all duration-300 hover:shadow-[0_0_20px_rgba(239,68,68,0.1)]">
                      {/* Module Status Badge */}
                      <div className="absolute top-5 right-5">
                        {module.status === 'completed' && <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-bold border border-emerald-500/20"><CheckCircle2 className="w-3 h-3" /> Terminé</span>}
                        {module.status === 'active' && <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-blue-500/10 text-blue-400 text-xs font-bold border border-blue-500/20"><PlayCircle className="w-3 h-3 animate-pulse" /> En cours</span>}
                        {module.status === 'draft' && <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-gray-500/10 text-gray-400 text-xs font-bold border border-gray-500/20">À venir</span>}
                      </div>

                      <div className="pr-24">
                        <div className="text-xs font-medium text-brand-400 mb-1">{module.type}</div>
                        <h3 className="text-base font-bold text-gray-100 mb-4 group-hover:text-white transition-colors">{module.name}</h3>
                      </div>

                      {/* Metrics Grid */}
                      <div className="grid grid-cols-2 gap-4 mb-5">
                        <div className="bg-[#09090b] rounded-lg p-3 border border-white/5">
                          <div className="flex items-center gap-2 text-gray-400 mb-1">
                            <Users className="w-4 h-4" />
                            <span className="text-xs font-medium">Participants</span>
                          </div>
                          <div className="text-lg font-semibold text-white">{module.participants}</div>
                        </div>
                        <div className="bg-[#09090b] rounded-lg p-3 border border-white/5">
                          <div className="flex items-center gap-2 text-gray-400 mb-1">
                            <CheckCircle2 className="w-4 h-4" />
                            <span className="text-xs font-medium">Complétion</span>
                          </div>
                          <div className="flex items-end gap-2 text-lg font-semibold text-white">
                            {module.completionRate}%
                          </div>
                        </div>
                      </div>

                      {/* Progress Bar */}
                      <div className="mb-5">
                        <div className="w-full h-1.5 bg-gray-800 rounded-full overflow-hidden">
                          <div 
                            className={clsx(
                              "h-full rounded-full transition-all duration-1000",
                              module.completionRate === 100 ? "bg-emerald-500" : "bg-brand-500"
                            )}
                            style={{ width: `${module.completionRate}%` }}
                          />
                        </div>
                      </div>

                      <div className="flex items-center justify-between mt-auto">
                        <div className="flex gap-4">
                          <div className="flex items-center gap-1.5 text-xs text-brand-400 font-medium bg-brand-500/10 px-2 py-1 rounded-md">
                            <AlertTriangle className="w-3.5 h-3.5" />
                            {module.overdue} en retard
                          </div>
                          <div className="flex items-center gap-1.5 text-xs text-gray-400 font-medium">
                            <Clock className="w-3.5 h-3.5" />
                            Échéance: {module.dueDate}
                          </div>
                        </div>
                        
                        {/* Quick Actions */}
                        <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                          {module.overdue > 0 && (
                            <button title="Relancer les retardataires" className="p-1.5 rounded-md bg-brand-500 hover:bg-brand-400 text-white transition-colors shadow-sm">
                              <BellRing className="w-4 h-4" />
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
