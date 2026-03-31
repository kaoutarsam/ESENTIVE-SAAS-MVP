import React, { useState, useRef, useEffect } from 'react';
import { Download, ChevronDown, FileText, FileSpreadsheet, Search, Bell, AlertTriangle } from 'lucide-react';
import { useSupabase } from '../../hooks/useSupabase';
import { exportToExcel, exportToPDF } from '../../services/exportService';
import { useNavigate } from 'react-router-dom';
import clsx from 'clsx';

interface HeaderProps {
  crisisMode?: boolean;
  onToggleCrisis?: () => void;
}

export function Header({ crisisMode, onToggleCrisis }: HeaderProps) {
  const [exportOpen, setExportOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const { users } = useSupabase();
  const navigate = useNavigate();

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setExportOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleExportCsv = () => {
    exportToExcel(users);
    setExportOpen(false);
  };

  const handleExportPdf = () => {
    exportToPDF(users);
    setExportOpen(false);
  };

  const handleLaunchCampaign = () => {
    navigate('/campaigns');
  };

  return (
    <header className={clsx(
      "border-b px-8 py-4 flex flex-col sm:flex-row sm:justify-between sm:items-center sticky top-0 z-20 font-sans shadow-sm transition-colors duration-500",
      crisisMode ? "bg-red-950/90 border-red-900" : "bg-[#09090b]/90 backdrop-blur-md border-white/5"
    )}>
      <div className="flex items-center gap-4 mb-4 sm:mb-0">
        <div>
          <h1 className={clsx("text-2xl font-bold tracking-tight leading-tight", crisisMode ? "text-white" : "text-gray-100")}>
            Dashboard Posture
          </h1>
          <div className="flex items-center gap-2 mt-1">
            <span className={clsx("flex h-2 w-2 rounded-full", crisisMode ? "bg-red-500" : "bg-emerald-500")}></span>
            <p className={clsx("text-sm font-medium", crisisMode ? "text-red-300" : "text-gray-500")}>
              {crisisMode ? "ALERTE SÉCURITÉ ACTIVE" : "Synchronisé avec Supabase"}
            </p>
          </div>
        </div>
      </div>
      
      <div className="flex items-center gap-4">
        {/* Toggle Crisis Mode */}
        <button 
          onClick={onToggleCrisis}
          className={clsx(
            "flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-bold transition-all border",
            crisisMode 
              ? "bg-red-600 text-white border-red-500 shadow-[0_0_15px_rgba(239,68,68,0.5)]" 
              : "bg-transparent text-gray-500 border-gray-700 hover:text-red-400 hover:border-red-900/50"
          )}
        >
          <AlertTriangle className="w-4 h-4" />
          CRISIS MODE
        </button>

        {/* Export Button with Dropdown */}
        <div className="relative hidden sm:block" ref={dropdownRef}>
          <button 
            onClick={() => setExportOpen(!exportOpen)}
            className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-300 bg-white/5 border border-white/10 rounded-lg hover:bg-white/10 focus:outline-none transition-all shadow-sm"
          >
            <Download className="w-4 h-4 text-gray-400" />
            Export Center
            <ChevronDown className={`w-4 h-4 text-gray-500 transition-transform ${exportOpen ? 'rotate-180' : ''}`} />
          </button>

          {exportOpen && (
            <div className="absolute right-0 mt-2 w-56 bg-[#1a1a1a] rounded-xl shadow-2xl border border-white/10 py-1 z-30 overflow-hidden transform opacity-100 scale-100 transition-all origin-top-right">
              <div className="px-3 py-2 text-xs font-semibold text-gray-500 uppercase tracking-wider bg-white/5">Formats</div>
              <button 
                onClick={handleExportCsv}
                className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-gray-300 hover:bg-white/5 hover:text-white transition-colors"
              >
                <FileSpreadsheet className="w-4 h-4 text-emerald-500" />
                <div className="flex flex-col text-left">
                  <span>Export Excel (XLSX)</span>
                  <span className="text-xs text-gray-500 font-medium">Immédiat</span>
                </div>
              </button>
              <button 
                onClick={handleExportPdf}
                className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-gray-300 hover:bg-white/5 hover:text-white transition-colors group"
              >
                <FileText className="w-4 h-4 text-rose-500" />
                <div className="flex flex-col text-left">
                  <span>Rapport d'Audit (PDF)</span>
                  <span className="text-xs text-gray-500">Format Pro</span>
                </div>
              </button>
            </div>
          )}
        </div>

        {/* Launch Campaign */}
        <button
          onClick={handleLaunchCampaign}
          className="px-5 py-2 text-sm font-semibold text-[#09090b] bg-white rounded-lg hover:bg-gray-200 transition-all shadow-md active:scale-95 flex items-center gap-2"
        >
          Nouvelle Campagne
        </button>
      </div>
    </header>
  );
}
