import React from 'react';
import { Lightbulb, AlertCircle } from 'lucide-react';

interface AnalyticalSummaryProps {
  safePct: number;
  averageScore: number;
  participationRate: number;
}

export function AnalyticalSummary({ safePct, averageScore, participationRate }: AnalyticalSummaryProps) {
  let message = '';
  let title = '';
  let trend: 'positive' | 'warning' | 'negative' = 'positive';

  if (participationRate < 20) {
    title = 'Déploiement en cours';
    message = "La plateforme vient d'être déployée. L'analyse détaillée sera disponible quand davantage de collaborateurs auront interagi avec le bot Teams.";
    trend = 'warning';
  } else if (averageScore < 50) {
    title = 'Vigilance Critique Recommandée';
    message = `Avec un score moyen de ${averageScore.toFixed(0)}/100, des vulnérabilités importantes sont présentes. Seuls ${safePct.toFixed(0)}% des collaborateurs ont les bons réflexes.`;
    trend = 'negative';
  } else if (averageScore < 80) {
    title = 'Posture Cyber Moyenne';
    message = `Score de ${averageScore.toFixed(0)}/100 dénote une assimilation à renforcer, notamment pour les utilisateurs en zone d'alerte.`;
    trend = 'warning';
  } else {
    title = 'Excellente Culture Cyber';
    message = `Avec un score moyen de ${averageScore.toFixed(0)}/100, la flotte démontre une très bonne résilience face aux menaces simulées.`;
    trend = 'positive';
  }

  return (
    <div className={`rounded-2xl p-6 border shadow-2xl backdrop-blur-xl transition-all duration-300 col-span-1 flex flex-col justify-center
      ${trend === 'positive' ? 'bg-emerald-500/10 border-emerald-500/20' : 
        trend === 'warning' ? 'bg-amber-500/10 border-amber-500/20' : 
        'bg-rose-500/10 border-rose-500/20'}`}
    >
      <div className="flex items-start gap-4 mb-3">
        <div className={`mt-1 p-2 rounded-xl flex-shrink-0 border
          ${trend === 'positive' ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30' : 
            trend === 'warning' ? 'bg-amber-500/20 text-amber-400 border-amber-500/30' : 
            'bg-rose-500/20 text-rose-400 border-rose-500/30'}`}>
          {trend === 'positive' ? <Lightbulb className="w-5 h-5" /> : <AlertCircle className="w-5 h-5" />}
        </div>
        <div>
          <h3 className={`text-sm font-bold tracking-tight mb-2
            ${trend === 'positive' ? 'text-emerald-400' : 
              trend === 'warning' ? 'text-amber-400' : 
              'text-rose-400'}`}>
            Synthèse Intelligence IA
          </h3>
          <p className="text-xl font-bold text-white leading-tight mb-3 tracking-tight">
            {title}
          </p>
          <p className="text-sm text-gray-300 leading-relaxed font-medium">
            {message}
          </p>
        </div>
      </div>
    </div>
  );
}
