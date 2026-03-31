import React from 'react';
import { Users, ShieldCheck, AlertTriangle, TrendingUp, Activity } from 'lucide-react';

interface KPICardsProps {
  totalUsers: number;
  safeUsers: number;
  riskUsers: number;
  participationRate: number;
  averageScore: number;
}

export function KPICards({ totalUsers, safeUsers, riskUsers, participationRate, averageScore }: KPICardsProps) {
  const cards = [
    {
      label: 'Flotte Collaborateurs',
      value: totalUsers.toString(),
      icon: Users,
      trend: '+12%',
      trendUp: true,
      color: 'text-indigo-400',
      bgColor: 'bg-indigo-500/10',
    },
    {
      label: 'Score Moyen Cyber',
      value: averageScore > 0 ? `${averageScore.toFixed(1)}/100` : '-',
      icon: Activity,
      trend: averageScore >= 50 ? '+2.4' : '-1.2',
      trendUp: averageScore >= 50,
      color: averageScore >= 80 ? 'text-emerald-400' : averageScore >= 50 ? 'text-amber-400' : 'text-rose-400',
      bgColor: averageScore >= 80 ? 'bg-emerald-500/10' : averageScore >= 50 ? 'bg-amber-500/10' : 'bg-rose-500/10',
    },
    {
      label: 'Utilisateurs Sécurisés',
      value: safeUsers.toString(),
      icon: ShieldCheck,
      trend: `${Math.round((safeUsers / Math.max(totalUsers, 1)) * 100)}%`,
      trendUp: true,
      color: 'text-emerald-400',
      bgColor: 'bg-emerald-500/10',
    },
    {
      label: 'Taux de Participation',
      value: `${participationRate}%`,
      icon: TrendingUp,
      trend: 'Actif',
      trendUp: participationRate > 0,
      color: 'text-purple-400',
      bgColor: 'bg-purple-500/10',
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
      {cards.map((card, idx) => (
        <div 
          key={idx}
          className="bg-[#141414] rounded-2xl p-6 border border-white/5 shadow-2xl backdrop-blur-xl hover:border-white/10 transition-all duration-300"
        >
          <div className="flex justify-between items-start mb-4">
            <h3 className="text-sm font-semibold text-gray-400 tracking-tight">
              {card.label}
            </h3>
            <div className={`p-2.5 rounded-xl ${card.bgColor} ${card.color} border border-white/5`}>
              <card.icon className="w-5 h-5" />
            </div>
          </div>
          <div className="flex items-baseline gap-3">
            <span className="text-4xl font-black text-white tracking-tighter">
              {card.value}
            </span>
            {card.trend && (
              <span className={`text-xs font-semibold px-2 py-1 rounded-md ${card.trendUp ? 'bg-emerald-500/10 text-emerald-400' : 'bg-rose-500/10 text-rose-400'} border border-white/5`}>
                {card.trend}
              </span>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
