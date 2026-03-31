import React, { useState } from 'react';
import { X, ShieldAlert, BookOpen, Key, AlertTriangle, Loader2 } from 'lucide-react';

import { Scenario } from '../../hooks/useSupabase';

interface LaunchCampaignModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLaunch: (payload: { name: string; scenario_id: string }) => Promise<void>;
  scenarios: Scenario[];
}

const getScenarioStyle = (index: number) => {
  const styles = [
    { icon: ShieldAlert, color: 'text-rose-500', bg: 'bg-rose-500/10', border: 'border-rose-500/20', activeBorder: 'border-rose-500' },
    { icon: BookOpen, color: 'text-indigo-500', bg: 'bg-indigo-500/10', border: 'border-indigo-500/20', activeBorder: 'border-indigo-500' },
    { icon: Key, color: 'text-amber-500', bg: 'bg-amber-500/10', border: 'border-amber-500/20', activeBorder: 'border-amber-500' },
    { icon: AlertTriangle, color: 'text-emerald-500', bg: 'bg-emerald-500/10', border: 'border-emerald-500/20', activeBorder: 'border-emerald-500' }
  ];
  return styles[index % styles.length];
};


export function LaunchCampaignModal({ isOpen, onClose, onLaunch, scenarios }: LaunchCampaignModalProps) {
  const fallbackScenarios: Scenario[] = [
    { id: 'phishing_01', title: 'Simulation Phishing', json_data: { description: "Faux email de credential harvesting ciblant les identifiants Office 365." } as any, created_at: '' },
    { id: 'onboarding_01', title: 'Onboarding Cyber', json_data: { description: "Parcours d'accueil pour les nouveaux arrivants sur les bonnes pratiques générales." } as any, created_at: '' },
    { id: 'password_01', title: 'Sensibilisation Mots de passe', json_data: { description: "Campagne courte sur la création et la gestion de mots de passe robustes." } as any, created_at: '' },
    { id: 'incident_01', title: "Signalement d'Incident", json_data: { description: "Exercice simulant un comportement suspect nécessitant un signalement immédiat." } as any, created_at: '' }
  ];

  const activeScenarios = scenarios && scenarios.length > 0 ? scenarios : fallbackScenarios;

  const [selectedType, setSelectedType] = useState(activeScenarios[0]?.id || '');
  const [campaignName, setCampaignName] = useState('');
  const [isLaunching, setIsLaunching] = useState(false);

  // Mettre à jour la sélection quand les scénarios sont chargés
  React.useEffect(() => {
    if (activeScenarios.length > 0 && !selectedType) {
      setSelectedType(activeScenarios[0].id);
    }
  }, [activeScenarios, selectedType]);

  if (!isOpen) return null;

  const selectedScenario = activeScenarios.find(t => t.id === selectedType) || activeScenarios[0];

  const handleLaunch = async () => {
    setIsLaunching(true);
    const finalName = campaignName.trim() || `${selectedScenario?.title || 'Campagne'} - ${new Intl.DateTimeFormat('fr-FR', { month: 'long', year: 'numeric' }).format(new Date())}`;
    
    await onLaunch({ name: finalName, scenario_id: selectedType });
    setIsLaunching(false);
    onClose();
    setCampaignName('');
    setSelectedType(activeScenarios[0]?.id || '');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#09090b]/80 backdrop-blur-sm p-4 animate-in fade-in duration-200">
      <div className="bg-[#141414] border border-white/10 rounded-2xl shadow-2xl w-full max-w-xl overflow-hidden animate-in zoom-in-95 duration-200">
        <div className="px-6 py-4 border-b border-white/5 flex justify-between items-center bg-white/[0.02]">
          <div>
            <h2 className="text-xl font-bold text-white">Nouvelle Campagne</h2>
            <p className="text-sm text-gray-400 mt-0.5">Configurez et lancez une nouvelle simulation.</p>
          </div>
          <button 
            onClick={onClose}
            className="p-2 text-gray-500 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          {/* Nom de la campagne */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Nom de la campagne (Optionnel)
            </label>
            <input 
              type="text" 
              placeholder="Ex: Campagne Phishing Q3 2026..."
              value={campaignName}
              onChange={(e) => setCampaignName(e.target.value)}
              className="w-full px-4 py-3 text-sm border border-white/10 bg-[#1a1a1c] text-white rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all placeholder-gray-600"
            />
          </div>

          {/* Sélection du scénario avec <select> natif */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Type de scénario
            </label>
            <div className="relative">
              <select
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value)}
                className="w-full px-4 py-3 text-sm font-medium border border-white/10 bg-[#1a1a1c] text-white rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all appearance-none cursor-pointer"
                required
              >
                <option value="" disabled className="text-gray-500">Sélectionner un scénario</option>
                {activeScenarios.map(scenario => (
                  <option key={scenario.id} value={scenario.id} className="bg-[#141414] text-white py-2">
                    {scenario.title}
                  </option>
                ))}
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-gray-400">
                <svg className="h-4 w-4 fill-current" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
                  <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
                </svg>
              </div>
            </div>
            
            {/* Description du scénario sélectionné */}
            {selectedScenario && (
              <div className="mt-4 p-4 rounded-xl bg-indigo-500/5 border border-indigo-500/10 flex items-start gap-3">
                <BookOpen className="w-5 h-5 text-indigo-400 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-bold text-indigo-400 mb-1">Détails du scénario</h4>
                  <p className="text-sm text-gray-300 leading-relaxed">
                    {selectedScenario.json_data?.description || "Aucune description disponible pour ce scénario pédagogique."}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="px-6 py-4 border-t border-white/5 bg-white/[0.02] flex items-center justify-end gap-3">
          <button 
            onClick={onClose}
            disabled={isLaunching}
            className="px-4 py-2 text-sm font-medium text-gray-400 hover:text-white transition-colors"
          >
            Annuler
          </button>
          <button 
            onClick={handleLaunch}
            disabled={isLaunching || !selectedType}
            className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-lg font-medium transition-all shadow-lg shadow-indigo-500/20 active:scale-95 disabled:opacity-50 disabled:active:scale-100"
          >
            {isLaunching ? <Loader2 className="w-4 h-4 animate-spin" /> : <ShieldAlert className="w-4 h-4" />}
            Lancer la campagne
          </button>
        </div>
      </div>
    </div>
  );
}

