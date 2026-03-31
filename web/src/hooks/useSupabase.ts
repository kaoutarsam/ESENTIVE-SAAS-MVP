import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';

export interface User {
  id: string;
  email: string;
  score: number | null;
  status: 'VERT' | 'ORANGE' | 'ROUGE' | 'PENDING';
  teams_user_id: string;
}

export interface Campaign {
  id: string;
  name: string;
  status: 'active' | 'completed';
  created_at: string;
  scenario_id?: string;
}

export interface ScenarioQuestion {
  question: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
}

export interface ScenarioData {
  description: string;
  context: string;
  situation: string;
  estimated_duration_minutes: number;
  questions: ScenarioQuestion[];
  key_messages: string[];
}

export interface Scenario {
  id: string;
  title: string;
  json_data: ScenarioData;
  created_at: string;
}

export function useSupabase() {
  const [users, setUsers] = useState<User[]>([]);
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);
  const [scenarios, setScenarios] = useState<Scenario[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchUsers();
    fetchCampaigns();
    fetchScenarios();

    const channel = supabase
      .channel('schema-db-changes')
      .on(
        'postgres_changes',
        { event: 'UPDATE', schema: 'public', table: 'users' },
        (payload) => {
          setUsers((currentUsers) =>
            currentUsers.map((user) =>
              user.id === payload.new.id ? (payload.new as User) : user
            )
          );
        }
      )
      .on(
        'postgres_changes',
        { event: 'INSERT', schema: 'public', table: 'users' },
        (payload) => {
          setUsers((currentUsers) => [...currentUsers, payload.new as User]);
        }
      )
      .on(
        'postgres_changes',
        { event: 'INSERT', schema: 'public', table: 'campaigns' },
        (payload) => {
          setCampaigns((current) => [payload.new as Campaign, ...current]);
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  async function fetchUsers() {
    const { data, error } = await supabase.from('users').select('*');
    if (!error && data) {
      setUsers(data as User[]);
    }
  }

  async function fetchCampaigns() {
    const { data, error } = await supabase.from('campaigns').select('*').order('created_at', { ascending: false });
    if (!error && data) {
      setCampaigns(data as Campaign[]);
    }
    setLoading(false);
  }

  async function fetchScenarios() {
    const { data, error } = await supabase.from('scenarios').select('*').order('created_at', { ascending: true });
    if (!error && data) {
      setScenarios(data as Scenario[]);
    }
  }

  const reloadData = async () => {
    setLoading(true);
    await fetchUsers();
    await fetchCampaigns();
    await fetchScenarios();
    setLoading(false);
  };

  return { users, campaigns, scenarios, loading, reloadData };
}
