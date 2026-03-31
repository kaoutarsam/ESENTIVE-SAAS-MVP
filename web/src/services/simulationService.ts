import { supabase } from '../lib/supabase';
import { User } from '../hooks/useSupabase';

const TEAMS_USER_IDS = [
  'user1@example.com',
  'user2@example.com',
  'user3@example.com',
  'user4@example.com',
  'user5@example.com',
  'user6@example.com',
  'user7@example.com',
  'user8@example.com',
  'user9@example.com',
  'user10@example.com',
];

const generateFakeUsers = (): Omit<User, 'id'>[] => {
  return TEAMS_USER_IDS.map((email) => {
    const isPending = Math.random() > 0.8;
    if (isPending) {
      return {
        email,
        score: null,
        status: 'PENDING',
        teams_user_id: `teams_${email.split('@')[0]}`,
      };
    }
    const score = Math.floor(Math.random() * 100);
    let status: 'VERT' | 'ORANGE' | 'ROUGE' = 'VERT';
    if (score < 50) status = 'ROUGE';
    else if (score < 80) status = 'ORANGE';
    
    return {
      email,
      score,
      status,
      teams_user_id: `teams_${email.split('@')[0]}`,
    };
  });
};

export const simulateData = async (): Promise<{ success: boolean; error?: string }> => {
  try {
    const fakeUsers = generateFakeUsers();
    // Insert into Supabase
    const { error: usersError } = await supabase.from('users').insert(fakeUsers);
    
    if (usersError) {
      console.error("Error inserting fake users:", usersError);
      return { success: false, error: usersError.message };
    }

    // Now insert some basic campaigns (assuming the table might exist, we try)
    const { error: campaignError } = await supabase.from('campaigns').insert([
      { name: 'Simulated Phishing Campaign', status: 'active' },
      { name: 'Onboarding Cyber Q1', status: 'completed' }
    ]);
    
    if (campaignError) {
      console.warn("Could not insert fake campaigns (Table might not exist):", campaignError);
    }
    
    return { success: true };
  } catch (e: any) {
    return { success: false, error: e.message };
  }
};
