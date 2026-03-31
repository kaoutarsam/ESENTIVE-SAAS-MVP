import React, { useState, useEffect } from 'react';
import { useSupabase, Campaign } from '../hooks/useSupabase';
import { Loader2, Plus, ShieldAlert, CheckCircle2, PlayCircle, BarChart3, Activity } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { LaunchCampaignModal } from '../components/campaigns/LaunchCampaignModal';
import { CampaignDetailsModal } from '../components/campaigns/CampaignDetailsModal';

export const Campaigns = () => {
  const { campaigns, scenarios, loading, reloadData } = useSupabase();
  const [isLaunchModalOpen, setIsLaunchModalOpen] = useState(false);
  const [detailsCampaign, setDetailsCampaign] = useState<Campaign | null>(null);
  const [recentCompleted, setRecentCompleted] = useState<Campaign | null>(null);

  // Check for recently completed campaigns to show a visual confirmation
  useEffect(() => {
    if (campaigns && campaigns.length > 0) {
      const justFinished = campaigns.find(c => c.status === 'completed');
      if (justFinished) {
        // Simple logic: if a completed campaign exists, we might show a banner.
        // In a real app we'd check if it was just changed, here we show the latest completed.
        setRecentCompleted(justFinished);
      }
    }
  }, [campaigns]);

  const handleLaunchCampaign = async (payload: { name: string; scenario_id: string }) => {
    const newCampaign = {
      name: payload.name,
      status: 'active',
      scenario_id: payload.scenario_id
    };
    
    const { error } = await supabase.from('campaigns').insert([newCampaign]);
    if (error) {
      console.error("Erreur lors du lancement:", error);
      alert(`Erreur: ${error.message}.`);
    } else {
      await reloadData();
    }
  };

  const getStatusBadge = (status: string) => {
    if (status === 'active') {
      return (
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
          <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-pulse"></span>
          En cours
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
        <CheckCircle2 className="w-3.5 h-3.5" />
        Terminée
      </span>
    );
  };

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 space-y-6 max-w-7xl mx-auto pb-10">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white tracking-tight">Campagnes & Simulations</h1>
          <p className="text-gray-400 text-sm mt-1 font-medium">Pilotez vos exercices de phishing et de sensibilisation.</p>
        </div>
        <button
          onClick={() => setIsLaunchModalOpen(true)}
          className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-lg font-bold transition-all shadow-[0_0_20px_rgba(79,70,229,0.3)] hover:shadow-[0_0_25px_rgba(79,70,229,0.5)] active:scale-95"
        >
          <PlayCircle className="w-5 h-5" />
          Lancer une campagne
        </button>
      </div>

      {recentCompleted && (
        <div className="bg-gradient-to-r from-emerald-500/10 to-transparent border border-emerald-500/20 rounded-xl p-4 flex items-center justify-between shadow-sm">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-emerald-500/20 flex items-center justify-center shrink-0">
              <CheckCircle2 className="w-5 h-5 text-emerald-500" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-emerald-400">Dernière campagne terminée</h4>
              <p className="text-xs text-gray-400 mt-0.5"><span className="text-gray-200">{recentCompleted.name}</span> s'est achevée avec succès.</p>
            </div>
          </div>
          <button 
            onClick={() => setDetailsCampaign(recentCompleted)}
            className="text-xs font-bold text-emerald-500 hover:text-emerald-400 px-3 py-1.5 bg-emerald-500/10 rounded-lg hover:bg-emerald-500/20 transition-colors shrink-0 hidden sm:block"
          >
            Voir le bilan
          </button>
        </div>
      )}

      <div className="bg-[#141414] border border-white/5 rounded-2xl overflow-hidden shadow-2xl backdrop-blur-xl">
        <div className="px-6 py-5 border-b border-white/5 bg-transparent flex items-center gap-3">
          <Activity className="w-5 h-5 text-gray-400" />
          <h3 className="text-lg font-bold text-white tracking-tight">Historique des Campagnes</h3>
        </div>

        {loading ? (
          <div className="p-16 flex flex-col justify-center items-center">
            <Loader2 className="w-8 h-8 animate-spin text-indigo-500 mb-4" />
            <p className="text-sm text-gray-500 font-medium">Chargement des données...</p>
          </div>
        ) : campaigns.length === 0 ? (
          <div className="p-16 text-center flex flex-col items-center">
            <div className="w-20 h-20 bg-white/5 border border-white/10 rounded-full flex items-center justify-center mb-6 shadow-inner">
              <ShieldAlert className="w-10 h-10 text-gray-500" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Aucune campagne active</h3>
            <p className="text-gray-400 max-w-md mx-auto mb-8 leading-relaxed">Lancez votre première campagne de simulation de phishing ou d'onboarding cyber pour évaluer vos collaborateurs.</p>
            <button
               onClick={() => setIsLaunchModalOpen(true)}
               className="px-6 py-2.5 bg-white/10 hover:bg-white/15 border border-white/10 rounded-lg text-white font-medium transition-colors"
            >
              Créer ma première campagne
            </button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse whitespace-nowrap">
              <thead>
                <tr className="border-b border-white/5 text-xs font-bold uppercase tracking-wider text-gray-500 bg-white/[0.02]">
                  <th className="px-6 py-4">Nom de la campagne</th>
                  <th className="px-6 py-4">Création</th>
                  <th className="px-6 py-4">Statut</th>
                  <th className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {campaigns.map((camp) => (
                  <tr key={camp.id} className="hover:bg-white/5 transition-colors group">
                    <td className="px-6 py-4">
                      <p className="text-sm font-bold text-white">{camp.name}</p>
                      <p className="text-xs text-gray-500 mt-1 font-medium">Ref: {camp.id.split('-')[0]}</p>
                    </td>
                    <td className="px-6 py-4">
                      <p className="text-sm text-gray-300 font-medium">
                        {camp.created_at ? new Intl.DateTimeFormat('fr-FR', { dateStyle: 'long' }).format(new Date(camp.created_at)) : 'N/A'}
                      </p>
                      <p className="text-xs text-gray-500 mt-1">
                        {camp.created_at ? new Intl.DateTimeFormat('fr-FR', { timeStyle: 'short' }).format(new Date(camp.created_at)) : ''}
                      </p>
                    </td>
                    <td className="px-6 py-4">
                      {getStatusBadge(camp.status)}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button 
                        onClick={() => setDetailsCampaign(camp)}
                        className="inline-flex items-center gap-2 px-3 py-1.5 text-xs font-bold text-gray-400 hover:text-white bg-white/5 border border-white/10 hover:bg-white/10 rounded-lg transition-all"
                      >
                        <BarChart3 className="w-3.5 h-3.5" />
                        Détails
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <LaunchCampaignModal 
        isOpen={isLaunchModalOpen}
        onClose={() => setIsLaunchModalOpen(false)}
        onLaunch={handleLaunchCampaign}
        scenarios={scenarios}
      />

      <CampaignDetailsModal 
        isOpen={!!detailsCampaign}
        onClose={() => setDetailsCampaign(null)}
        campaign={detailsCampaign}
        scenarios={scenarios}
      />
    </div>
  );
};
