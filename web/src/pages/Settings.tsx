import React, { useState } from 'react';
import { Database, Save, Loader2 } from 'lucide-react';
import { simulateData } from '../services/simulationService';
import { useSupabase } from '../hooks/useSupabase';

export const Settings = () => {
  const [isSimulating, setIsSimulating] = useState(false);
  const { reloadData } = useSupabase();

  const handleSimulate = async () => {
    if (confirm("Générer des données fictives dans Supabase ?")) {
      setIsSimulating(true);
      const res = await simulateData();
      if (res.success) {
        await reloadData();
        alert("Données générées avec succès !");
      } else {
        alert("Erreur: " + res.error);
      }
      setIsSimulating(false);
    }
  };

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-3xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Paramètres</h1>
        <p className="text-gray-400 text-sm mt-1">Gérez la configuration de la plateforme.</p>
      </div>

      <div className="bg-[#141414] border border-white/5 rounded-2xl p-6 shadow-2xl backdrop-blur-xl space-y-6">
        <h2 className="text-xl font-semibold text-white border-b border-white/10 pb-4">Outils Développeur</h2>
        
        <div className="flex items-center justify-between p-4 bg-white/[0.02] rounded-xl border border-white/5">
          <div>
            <h3 className="font-medium text-white text-base mb-1">Mode Simulation (Données de test)</h3>
            <p className="text-gray-400 text-sm max-w-md">Génère automatiquement des utilisateurs et des campagnes factices dans la table Supabase pour tester le dashboard.</p>
          </div>
          <button 
            onClick={handleSimulate}
            disabled={isSimulating}
            className="flex items-center gap-2 bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors cursor-pointer"
          >
            {isSimulating ? <Loader2 className="w-4 h-4 animate-spin" /> : <Database className="w-4 h-4" />}
            {isSimulating ? 'Génération...' : 'Générer Scénario MVP'}
          </button>
        </div>
      </div>
    </div>
  );
};
