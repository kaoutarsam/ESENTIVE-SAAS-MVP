import React from 'react';
import { UsersTable } from '../components/dashboard/UsersTable';
import { useSupabase } from '../hooks/useSupabase';
import { Loader2 } from 'lucide-react';
import { EmptyState } from '../components/dashboard/EmptyState';
import { useOutletContext } from 'react-router-dom';

export const Users = () => {
  const { users, loading } = useSupabase();
  const { crisisMode } = useOutletContext<{ crisisMode: boolean }>();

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

  // Si on est en crisis mode, on met en avant ceux à risque
  const sortedUsers = crisisMode 
    ? [...users].sort((a, b) => {
        if (a.status === 'ROUGE') return -1;
        if (b.status === 'ROUGE') return 1;
        if (a.status === 'ORANGE') return -1;
        if (b.status === 'ORANGE') return 1;
        return 0;
      })
    : users;

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="mb-6">
        <h1 className={`text-2xl font-bold ${crisisMode ? 'text-red-400' : 'text-white'}`}>
          Gestion des Utilisateurs
        </h1>
        <p className="text-gray-400 text-sm mt-1">Consultez la posture de sécurité de tous vos collaborateurs.</p>
      </div>
      <UsersTable users={sortedUsers} loading={loading} />
    </div>
  );
};
