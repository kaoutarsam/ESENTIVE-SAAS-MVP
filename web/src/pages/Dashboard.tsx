import React from 'react';
import { KPICards } from '../components/dashboard/KPICards';
import { GlobalPosture } from '../components/dashboard/GlobalPosture';
import { AnalyticalSummary } from '../components/dashboard/AnalyticalSummary';
import { TopPerformers } from '../components/dashboard/TopPerformers';
import { useSupabase } from '../hooks/useSupabase';
import { Loader2 } from 'lucide-react';
import { EmptyState } from '../components/dashboard/EmptyState';

export const Dashboard = () => {
  const { users, loading } = useSupabase();

  if (loading) {
    return (
      <div className="flex h-full items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-brand-500" />
      </div>
    );
  }

  if (users.length === 0) {
    return <EmptyState />;
  }

  // --- Metrics Calculations ---
  const totalUsers = users.length;
  const safeUsersCount = users.filter((u) => u.status === 'VERT').length;
  const orangeUsersCount = users.filter((u) => u.status === 'ORANGE').length;
  const redUsersCount = users.filter((u) => u.status === 'ROUGE').length;
  const riskUsersCount = orangeUsersCount + redUsersCount;
  const pendingUsersCount = users.filter((u) => u.status === 'PENDING').length;

  const usersWithScore = users.filter(u => u.score !== null);
  const totalScore = usersWithScore.reduce((acc, u) => acc + (u.score || 0), 0);
  const averageScore = usersWithScore.length > 0 ? totalScore / usersWithScore.length : 0;
  const participationRate = totalUsers > 0 ? Math.round((usersWithScore.length / totalUsers) * 100) : 0;
  const safePct = totalUsers > 0 ? (safeUsersCount / totalUsers) * 100 : 0;

  // --- Top Performers Calculation ---
  const sortedUsersDesc = [...usersWithScore].sort((a, b) => (b.score || 0) - (a.score || 0));
  const sortedUsersAsc = [...usersWithScore].sort((a, b) => (a.score || 0) - (b.score || 0));
  const topUsers = sortedUsersDesc.slice(0, 5);
  const bottomUsers = sortedUsersAsc.slice(0, 5);

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <KPICards 
        totalUsers={totalUsers} 
        safeUsers={safeUsersCount} 
        riskUsers={riskUsersCount} 
        participationRate={participationRate} 
        averageScore={averageScore}
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <GlobalPosture 
          safeUsers={safeUsersCount} 
          orangeUsers={orangeUsersCount} 
          redUsers={redUsersCount} 
          pendingUsers={pendingUsersCount}
          totalUsers={totalUsers}
        />
        <AnalyticalSummary 
          safePct={safePct}
          averageScore={averageScore}
          participationRate={participationRate}
        />
      </div>

      {usersWithScore.length >= 3 && (
        <TopPerformers topUsers={topUsers} bottomUsers={bottomUsers} />
      )}
    </div>
  );
};
