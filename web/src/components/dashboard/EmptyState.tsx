import React, { useState } from 'react';
import { Bot, UserPlus, Database, Loader2 } from 'lucide-react';
import { simulateData } from '../../services/simulationService';
import { useSupabase } from '../../hooks/useSupabase';

export function EmptyState() {
  const [isSimulating, setIsSimulating] = useState(false);
  const { reloadData } = useSupabase();

  const handleSimulate = async () => {
    setIsSimulating(true);
    const res = await simulateData();
    if (res.success) {
      await reloadData();
    } else {
      alert("Erreur: " + res.error);
    }
    setIsSimulating(false);
  };

  return (
    <div className="flex flex-col items-center justify-center py-20 px-4 text-center bg-[#141414] border border-white/10 border-dashed rounded-2xl shadow-sm backdrop-blur-sm">
      <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center mb-6 border border-white/10">
        <Bot className="w-8 h-8 text-gray-400" />
      </div>
      
      <h3 className="text-lg font-semibold text-white mb-2">
        Aucun collaborateur synchronisé
      </h3>
      
      <p className="text-sm text-gray-400 max-w-md mx-auto mb-8 leading-relaxed">
        Votre base de données d'utilisateurs est actuellement vide. Pour tester la plateforme et visualiser le dashboard avec des données analytiques réalistes, générez des données de simulation.
      </p>
      
      <div className="flex flex-col sm:flex-row gap-3">
        <button 
          onClick={handleSimulate}
          disabled={isSimulating}
          className="inline-flex items-center justify-center px-6 py-2.5 text-sm font-medium text-black bg-white rounded-lg shadow-sm hover:bg-gray-200 focus:outline-none transition-all disabled:opacity-50"
        >
          {isSimulating ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <Database className="w-4 h-4 mr-2" />}
          {isSimulating ? 'Génération en cours...' : 'Générer des données de test'}
        </button>
      </div>
    </div>
  );
}
