import React, { useState, useMemo } from 'react';
import { Search, Filter, Download, ChevronLeft, ChevronRight, MoreHorizontal } from 'lucide-react';
import clsx from 'clsx';

interface User {
  id: string;
  email: string;
  score: number | null;
  status: 'VERT' | 'ORANGE' | 'ROUGE' | 'PENDING';
  teams_user_id: string;
  display_name?: string;
  department?: string;
  site?: string;
  manager_name?: string;
}

interface UsersTableProps {
  users: User[];
  loading: boolean;
}

// Unified Status Types
type UnifiedStatus = 'NON_LANCE' | 'CIBLE' | 'EN_COURS' | 'TERMINE' | 'EN_RETARD' | 'ECHOUE' | 'SIGNALE' | 'EXEMPTE' | 'IGNORE';

const STATUS_CONFIG: Record<UnifiedStatus, { label: string, colorClass: string, dotClass: string }> = {
  NON_LANCE: { label: 'Non lancé', colorClass: 'bg-gray-500/10 text-gray-400 border-gray-500/20', dotClass: 'bg-gray-500' },
  CIBLE: { label: 'Ciblé', colorClass: 'bg-amber-500/10 text-amber-400 border-amber-500/20', dotClass: 'bg-amber-500' },
  EN_COURS: { label: 'En cours', colorClass: 'bg-blue-500/10 text-blue-400 border-blue-500/20', dotClass: 'bg-blue-500' },
  TERMINE: { label: 'Terminé', colorClass: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20', dotClass: 'bg-emerald-500' },
  EN_RETARD: { label: 'En retard', colorClass: 'bg-rose-500/10 text-rose-400 border-rose-500/20', dotClass: 'bg-rose-500' },
  ECHOUE: { label: 'Échoué', colorClass: 'bg-rose-500/10 text-rose-400 border-rose-500/20', dotClass: 'bg-rose-500' },
  SIGNALE: { label: 'Signalé', colorClass: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20', dotClass: 'bg-emerald-500' },
  EXEMPTE: { label: 'Exempté', colorClass: 'bg-purple-500/10 text-purple-400 border-purple-500/20', dotClass: 'bg-purple-500' },
  IGNORE: { label: 'Ignoré', colorClass: 'bg-gray-500/10 text-gray-500 border-gray-500/20', dotClass: 'bg-gray-600' }
};

const MOCK_MODULES = [
  { id: 'm1', name: 'Phishing 101' },
  { id: 'm2', name: 'Protection M365' },
  { id: 'm3', name: 'RGPD Avancé' },
  { id: 'm4', name: 'Ingénierie Sociale' }
];

export function UsersTable({ users, loading }: UsersTableProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState<UnifiedStatus | 'ALL'>('ALL');

  // Generate deterministic mock matrices for each user based on their ID length/chars
  const userMatrices = useMemo(() => {
    const statuses: UnifiedStatus[] = ['NON_LANCE', 'CIBLE', 'EN_COURS', 'TERMINE', 'EN_RETARD', 'ECHOUE', 'SIGNALE', 'EXEMPTE', 'IGNORE'];
    return users.map((u, i) => {
      const rowModules = MOCK_MODULES.map((m, j) => {
        // Pseudo-random deterministic status
        const pseudoIndex = (u.email.length + i + j) % statuses.length;
        return { moduleId: m.id, status: statuses[pseudoIndex] };
      });
      return { ...u, modules: rowModules };
    });
  }, [users]);

  const filteredUsers = useMemo(() => {
    let result = userMatrices;
    
    if (searchQuery.trim()) {
      const normalize = (str?: string) => str ? str.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "") : '';
      const query = normalize(searchQuery);
      result = result.filter(user => 
        normalize(user.email).includes(query) ||
        normalize(user.display_name).includes(query) ||
        normalize(user.department).includes(query)
      );
    }
    
    if (activeFilter !== 'ALL') {
      result = result.filter(u => u.modules.some(m => m.status === activeFilter));
    }

    return result;
  }, [userMatrices, searchQuery, activeFilter]);

  return (
    <div className="bg-[#141414] rounded-2xl shadow-2xl backdrop-blur-xl border border-white/5 overflow-hidden flex flex-col mb-8 font-sans relative">
      <div className="px-6 py-5 border-b border-white/5 bg-transparent flex flex-col lg:flex-row lg:justify-between lg:items-center gap-4 relative z-10 sticky top-0">
        <div>
          <h2 className="text-lg font-bold text-white tracking-tight">Matrice Individuelle</h2>
          <p className="text-sm text-gray-400 mt-1 font-medium">Suivi granulaire par collaborateur et par module</p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
            <input 
              type="text" 
              placeholder="Chercher..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 pr-4 py-2 text-sm border border-white/10 bg-white/5 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-brand-500 w-full sm:w-64 transition-all shadow-sm placeholder-gray-500"
            />
          </div>
          <select 
            className="px-3 py-2 text-sm border border-white/10 bg-white/5 text-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500 cursor-pointer appearance-none"
            value={activeFilter}
            onChange={(e) => setActiveFilter(e.target.value as UnifiedStatus | 'ALL')}
          >
            <option value="ALL">Tous les statuts</option>
            {Object.entries(STATUS_CONFIG).map(([k, v]) => (
              <option key={k} value={k}>{v.label}</option>
            ))}
          </select>
          <button className="flex items-center gap-2 px-4 py-2 text-sm text-white bg-brand-600 hover:bg-brand-500 rounded-lg justify-center transition-colors shadow-sm focus:outline-none font-medium">
            <Download className="w-4 h-4" />
            <span className="hidden sm:inline">Export Ciblé</span>
          </button>
        </div>
      </div>

      <div className="overflow-x-auto relative z-0 hide-scrollbar pb-4">
        <table className="w-full text-left text-sm whitespace-nowrap min-w-max">
          <thead className="bg-[#0f0f12] text-gray-400 border-b border-white/5 sticky top-0 z-20">
            <tr>
              <th className="px-6 py-4 font-bold text-xs uppercase tracking-wider sticky left-0 bg-[#0f0f12] z-30 min-w-[250px] shadow-[4px_0_15px_-3px_rgba(0,0,0,0.5)] border-r border-white/5">
                Collaborateur
              </th>
              {MOCK_MODULES.map(m => (
                <th key={m.id} className="px-6 py-4 font-semibold text-xs uppercase tracking-wider text-center border-r border-white/5 last:border-0 min-w-[140px]">
                  {m.name}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5 bg-transparent">
            {loading ? (
              <tr>
                <td colSpan={MOCK_MODULES.length + 1} className="text-center py-20">
                  <div className="flex flex-col items-center justify-center">
                    <div className="flex space-x-2"><div className="w-2.5 h-2.5 rounded-full bg-brand-500 animate-bounce" style={{ animationDelay: '0ms' }}></div><div className="w-2.5 h-2.5 rounded-full bg-brand-400 animate-bounce" style={{ animationDelay: '150ms' }}></div><div className="w-2.5 h-2.5 rounded-full bg-brand-300 animate-bounce" style={{ animationDelay: '300ms' }}></div></div>
                    <div className="mt-4 text-sm text-gray-400 font-semibold tracking-wide">Chargement de la matrice...</div>
                  </div>
                </td>
              </tr>
            ) : (
              filteredUsers.map((user) => (
                <tr key={user.id} className="hover:bg-white/[0.02] transition-colors group">
                  <td className="px-6 py-4 sticky left-0 bg-[#141414] group-hover:bg-[#1a1a1c] transition-colors z-10 shadow-[4px_0_15px_-3px_rgba(0,0,0,0.5)] border-r border-white/5">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-white/10 border border-white/10 flex items-center justify-center text-xs font-bold text-gray-300 shrink-0">
                          {user.email.charAt(0).toUpperCase()}
                        </div>
                        <div className="flex flex-col min-w-0">
                          <span className="font-semibold text-gray-200 group-hover:text-white transition-colors truncate max-w-[150px]">{user.display_name || user.email}</span>
                          <span className="text-xs text-brand-400 font-medium">{user.score !== null ? `Score: ${user.score}` : 'Score: -'}</span>
                        </div>
                      </div>
                      <button className="text-gray-500 hover:text-white p-1 rounded-md hover:bg-white/10 opacity-0 group-hover:opacity-100 transition-all shrink-0">
                        <MoreHorizontal className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                  
                  {user.modules.map(mod => {
                    const config = STATUS_CONFIG[mod.status];
                    return (
                      <td key={mod.moduleId} className="px-6 py-4 text-center border-r border-white/5 last:border-0 relative hover:bg-white/[0.04]">
                        <span className={clsx(
                          "inline-flex items-center gap-1.5 px-2.5 py-1 min-w-[90px] justify-center rounded-md text-[11px] font-bold uppercase tracking-wider border", 
                          config.colorClass
                        )}>
                          <span className={clsx("w-1.5 h-1.5 rounded-full shrink-0", config.dotClass)}></span>
                          {config.label}
                        </span>
                      </td>
                    );
                  })}
                </tr>
              ))
            )}
            {!loading && filteredUsers.length === 0 && (
              <tr>
                <td colSpan={MOCK_MODULES.length + 1} className="text-center py-20">
                  <div className="flex flex-col items-center">
                    <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center mb-4 border border-white/10 shadow-sm">
                      <Filter className="w-6 h-6 text-gray-500" />
                    </div>
                    <span className="text-base font-bold text-white">Aucun profil ne correspond aux filtres</span>
                    <span className="text-sm text-gray-400 mt-1">Modifiez vos critères de recherche pour afficher les collaborateurs.</span>
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      
      {/* Pagination Footer (Mock) */}
      <div className="px-6 py-4 border-t border-white/5 flex items-center justify-between text-sm text-gray-400 bg-[#0f0f12]">
        <span>Affichage de {filteredUsers.length} comptes</span>
        <div className="flex items-center gap-2">
          <button className="p-1 rounded-md hover:bg-white/10 hover:text-white disabled:opacity-50 transition-colors" disabled>
            <ChevronLeft className="w-5 h-5" />
          </button>
          <span className="px-2 font-medium text-gray-300">1</span>
          <button className="p-1 rounded-md hover:bg-white/10 hover:text-white disabled:opacity-50 transition-colors" disabled>
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
