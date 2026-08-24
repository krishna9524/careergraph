import React from 'react';

interface NavbarProps {
  activeTab: 'overview' | 'explorer';
  setActiveTab: (tab: 'overview' | 'explorer') => void;
  dbConnected: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({ activeTab, setActiveTab, dbConnected }) => {
  return (
    <header className="bg-slate-900 border-b border-slate-800 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-9 h-9 rounded-lg bg-indigo-600 flex items-center justify-center font-bold text-white shadow-lg shadow-indigo-500/20">
            CG
          </div>
          <div>
            <h1 className="text-lg font-bold text-slate-100 tracking-tight">CareerGraph Intelligence</h1>
            <p className="text-xs text-slate-400">CognoDB Graph Analytics SaaS</p>
          </div>
        </div>

        <div className="flex items-center space-x-2 bg-slate-950 p-1 rounded-xl border border-slate-800">
          <button
            onClick={() => setActiveTab('overview')}
            className={`px-4 py-1.5 text-xs font-semibold rounded-lg transition-all ${
              activeTab === 'overview'
                ? 'bg-indigo-600 text-white shadow-md'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Dashboard
          </button>
          <button
            onClick={() => setActiveTab('explorer')}
            className={`px-4 py-1.5 text-xs font-semibold rounded-lg transition-all ${
              activeTab === 'explorer'
                ? 'bg-indigo-600 text-white shadow-md'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Career Explorer
          </button>
        </div>

        <div className="flex items-center space-x-2">
          <span className={`w-2.5 h-2.5 rounded-full ${dbConnected ? 'bg-emerald-500 animate-pulse' : 'bg-rose-500'}`} />
          <span className="text-xs text-slate-300 font-mono">
            {dbConnected ? 'CognoDB Active' : 'DB Disconnected'}
          </span>
        </div>
      </div>
    </header>
  );
};