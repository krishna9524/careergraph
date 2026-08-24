import React from 'react';
import { Search, Activity, Bell } from 'lucide-react';

interface HeaderProps {
  title: string;
  description: string;
  searchQuery?: string;
  setSearchQuery?: (q: string) => void;
}

export const Header: React.FC<HeaderProps> = ({ title, description, searchQuery, setSearchQuery }) => {
  return (
    <header className="h-20 border-b border-slate-800/80 bg-[#080d1a]/80 backdrop-blur-md px-8 flex items-center justify-between sticky top-0 z-20 shrink-0">
      <div>
        <h2 className="text-lg font-bold text-slate-100 tracking-tight">{title}</h2>
        <p className="text-xs text-slate-400 mt-0.5">{description}</p>
      </div>

      <div className="flex items-center gap-4">
        {setSearchQuery && (
          <div className="relative w-64">
            <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
            <input
              type="text"
              placeholder="Search graph nodes..."
              value={searchQuery || ''}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-slate-900/90 border border-slate-800 rounded-xl pl-9 pr-3 py-1.5 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition-all"
            />
          </div>
        )}

        <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-900/90 border border-slate-800 text-xs">
          <Activity className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
          <span className="text-slate-400">Traversal:</span>
          <span className="font-semibold text-slate-200">Active</span>
        </div>

        <button className="p-2 rounded-xl bg-slate-900/90 border border-slate-800 text-slate-400 hover:text-slate-200 transition-all">
          <Bell className="w-4 h-4" />
        </button>
      </div>
    </header>
  );
};