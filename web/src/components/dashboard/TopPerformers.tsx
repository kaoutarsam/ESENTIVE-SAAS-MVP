import React from 'react';
import { User } from '../../App';
import { TrendingUp, TrendingDown, Target } from 'lucide-react';

interface TopPerformersProps {
  topUsers: User[];
  bottomUsers: User[];
}

export function TopPerformers({ topUsers, bottomUsers }: TopPerformersProps) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8 mt-2">
      {/* Top 5 */}
      <div className="bg-[#141414] rounded-2xl border border-white/5 shadow-2xl backdrop-blur-xl overflow-hidden flex flex-col">
        <div className="px-6 py-4 border-b border-white/5 bg-transparent flex justify-between items-center">
          <div>
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-emerald-400" /> Champions Cyber
            </h3>
            <p className="text-xs text-gray-400 mt-1">Meilleurs scores d'engagement</p>
          </div>
          <Target className="w-4 h-4 text-gray-500" />
        </div>
        <div className="p-4 flex-1">
          {topUsers.length === 0 ? (
            <div className="h-full flex items-center justify-center text-sm text-gray-500 p-6 text-center">
              Pas encore de données suffisantes pour le classement.
            </div>
          ) : (
            <div className="space-y-3">
              {topUsers.map((user, idx) => (
                <div key={user.id} className="flex items-center justify-between p-3 hover:bg-white/5 rounded-xl transition-colors border border-transparent hover:border-white/10 group">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold text-xs ring-2 ring-[#141414] shadow-sm">
                      {idx + 1}
                    </div>
                    <div className="text-sm font-medium text-gray-300 group-hover:text-white transition-colors">
                      {user.email.split('@')[0]}
                    </div>
                  </div>
                  <div className="font-bold text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-lg text-sm border border-emerald-500/20">
                    {user.score}/100
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Bottom 5 */}
      <div className="bg-[#141414] rounded-2xl border border-white/5 shadow-2xl backdrop-blur-xl overflow-hidden flex flex-col">
        <div className="px-6 py-4 border-b border-white/5 bg-transparent flex justify-between items-center">
          <div>
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <TrendingDown className="w-4 h-4 text-rose-400" /> Utilisateurs à Risque
            </h3>
            <p className="text-xs text-gray-400 mt-1">Nécessitant le plus d'accompagnement</p>
          </div>
          <AlertCircleIcon />
        </div>
        <div className="p-4 flex-1">
          {bottomUsers.length === 0 ? (
            <div className="h-full flex items-center justify-center text-sm text-gray-500 p-6 text-center">
              Pas de profils à risque identifiés pour le moment.
            </div>
          ) : (
            <div className="space-y-3">
              {bottomUsers.map((user, idx) => (
                <div key={user.id} className="flex items-center justify-between p-3 hover:bg-white/5 rounded-xl transition-colors border border-transparent hover:border-white/10 group">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-rose-500/20 text-rose-400 flex items-center justify-center font-bold text-xs ring-2 ring-[#141414] shadow-sm">
                      {idx + 1}
                    </div>
                    <div className="text-sm font-medium text-gray-300 group-hover:text-white transition-colors">
                      {user.email.split('@')[0]}
                    </div>
                  </div>
                  <div className="font-bold text-rose-400 bg-rose-500/10 px-3 py-1 rounded-lg text-sm border border-rose-500/20">
                    {user.score}/100
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function AlertCircleIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-500">
      <circle cx="12" cy="12" r="10"></circle>
      <line x1="12" y1="8" x2="12" y2="12"></line>
      <line x1="12" y1="16" x2="12.01" y2="16"></line>
    </svg>
  );
}
