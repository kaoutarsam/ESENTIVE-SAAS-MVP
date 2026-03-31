import React, { useMemo } from 'react';
import { useSupabase } from '../hooks/useSupabase';
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip as RechartsTooltip, Legend, BarChart, Bar, XAxis, YAxis, CartesianGrid } from 'recharts';
import { Shield, ShieldAlert, ShieldCheck } from 'lucide-react';
import { ManagerBenchmark } from '../components/analytics/ManagerBenchmark';

const COLORS = {
  VERT: '#10B981',
  ORANGE: '#F59E0B',
  ROUGE: '#EF4444',
  PENDING: '#6B7280'
};

export const Analytics = () => {
  const { users } = useSupabase();

  const distributionData = useMemo(() => {
    const counts = { VERT: 0, ORANGE: 0, ROUGE: 0, PENDING: 0 };
    users.forEach(u => counts[u.status]++);
    return [
      { name: 'Sécurisés', value: counts.VERT, color: COLORS.VERT },
      { name: 'Risque Modéré', value: counts.ORANGE, color: COLORS.ORANGE },
      { name: 'À Risque', value: counts.ROUGE, color: COLORS.ROUGE },
      { name: 'En attente', value: counts.PENDING, color: COLORS.PENDING }
    ].filter(d => d.value > 0);
  }, [users]);

  // Dummy progression data as we don't have historical data in the DB yet
  const trendData = [
    { name: 'Jan', score: 65 },
    { name: 'Fév', score: 72 },
    { name: 'Mar', score: Math.round(users.filter(u => u.score !== null).reduce((a, b) => a + (b.score || 0), 0) / (users.filter(u => u.score !== null).length || 1)) || 75 }
  ];

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-white">Analytics Avancés</h1>
        <p className="text-gray-400 text-sm mt-1">Visualisez en détail la posture de sécurité de votre organisation.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Répartition */}
        <div className="bg-[#141414] border border-white/5 rounded-2xl p-6 shadow-2xl backdrop-blur-xl">
          <h3 className="text-lg font-medium text-white mb-6">Répartition Globale</h3>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={distributionData}
                  cx="50%"
                  cy="50%"
                  innerRadius={80}
                  outerRadius={110}
                  paddingAngle={5}
                  dataKey="value"
                  stroke="none"
                >
                  {distributionData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <RechartsTooltip 
                  contentStyle={{ backgroundColor: '#1A1A1A', borderColor: '#333', borderRadius: '8px', color: '#fff' }}
                  itemStyle={{ color: '#fff' }}
                />
                <Legend verticalAlign="bottom" height={36} iconType="circle" />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Trend */}
        <div className="bg-[#141414] border border-white/5 rounded-2xl p-6 shadow-2xl backdrop-blur-xl">
          <h3 className="text-lg font-medium text-white mb-6">Évolution du Score Moyen</h3>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={trendData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#333" vertical={false} />
                <XAxis dataKey="name" stroke="#666" tick={{ fill: '#999' }} axisLine={false} tickLine={false} />
                <YAxis stroke="#666" tick={{ fill: '#999' }} axisLine={false} tickLine={false} domain={[0, 100]} />
                <RechartsTooltip 
                  contentStyle={{ backgroundColor: '#1A1A1A', borderColor: '#333', borderRadius: '8px', color: '#fff' }}
                  cursor={{ fill: '#222' }}
                />
                <Bar dataKey="score" fill="#6366f1" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <ManagerBenchmark />
    </div>
  );
};
