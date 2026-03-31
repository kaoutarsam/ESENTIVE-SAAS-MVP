import React from 'react';
import { LayoutDashboard, Users, ShieldAlert, Settings, LogOut, FileBarChart, Zap, BookOpen } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import clsx from 'clsx';

interface SidebarProps {
  crisisMode?: boolean;
}

export function Sidebar({ crisisMode }: SidebarProps) {
  const navItems = [
    { icon: LayoutDashboard, label: 'Vue Globale', path: '/' },
    { icon: Users, label: 'Collaborateurs', path: '/users' },
    { icon: BookOpen, label: 'Programmes', path: '/programs' },
    { icon: ShieldAlert, label: 'Campagnes', path: '/campaigns' },
    { icon: FileBarChart, label: 'Analytics', path: '/analytics' },
    { icon: Settings, label: 'Paramètres', path: '/settings' },
  ];

  return (
    <aside className={clsx(
      "w-64 flex flex-col h-screen border-r hidden md:flex font-sans shadow-[1px_0_10px_rgba(0,0,0,0.5)] transition-colors duration-500",
      crisisMode ? "bg-red-950/80 border-red-900" : "bg-[#09090b] border-white/5"
    )}>
      {/* Brand Logo Area */}
      <div className={clsx("h-16 flex items-center px-6 border-b mt-2", crisisMode ? "border-red-900" : "border-white/5")}>
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center">
            <Zap className={clsx("w-4 h-4", crisisMode ? "text-white" : "text-gray-400")} />
          </div>
          <span className="text-gray-200 font-bold text-lg tracking-wider lowercase flex items-baseline">
            esentive<span className={clsx("text-xl leading-none ml-0.5", crisisMode ? "text-red-500" : "text-gray-500")}>.</span>
          </span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 py-6 px-4 space-y-1.5 overflow-y-auto">
        <div className="text-[10px] font-bold text-gray-600 uppercase tracking-widest mb-4 px-2">
          Pilotage
        </div>
        {navItems.map((item) => (
          <NavLink
            key={item.label}
            to={item.path}
            className={({ isActive }) => clsx(
              "group w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 outline-none focus-visible:ring-2",
              isActive 
                ? crisisMode 
                  ? "bg-red-900/40 text-red-300 shadow-[inset_2px_0_0_0_#ef4444]" 
                  : "bg-white/10 text-white shadow-[inset_2px_0_0_0_#ffffff]"
                : "text-gray-500 hover:bg-white/5 hover:text-gray-300 block"
            )}
          >
            {({ isActive }) => (
              <>
                <item.icon className={clsx(
                  "w-5 h-5 transition-colors", 
                  isActive 
                    ? crisisMode ? "text-red-400" : "text-gray-300" 
                    : "text-gray-600 group-hover:text-gray-400"
                )} />
                {item.label}
              </>
            )}
          </NavLink>
        ))}
      </nav>

      {/* Footer Profil */}
      <div className={clsx("p-4 border-t", crisisMode ? "border-red-900" : "border-white/5")}>
        <div className="flex items-center gap-3 px-3 py-3 mb-2 rounded-xl bg-white/5 border border-white/5 hover:border-white/10 transition-colors cursor-pointer outline-none focus-visible:ring-2">
          <div className="w-9 h-9 rounded-full bg-white/10 border border-white/10 text-gray-300 flex items-center justify-center font-bold text-sm shadow-inner">
            JD
          </div>
          <div className="flex-1 min-w-0 text-left">
            <p className="text-sm font-bold text-gray-200 truncate">Admin</p>
            <p className="text-xs text-gray-500 font-medium truncate">SecOps</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
