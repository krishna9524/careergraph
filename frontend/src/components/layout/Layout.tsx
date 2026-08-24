import { useState, useEffect } from 'react';
import { Outlet, NavLink } from 'react-router-dom';
import { Network, LayoutDashboard, Database, Briefcase, Users, Building, Activity } from 'lucide-react';
import { api } from '../../services/api';

export function Layout() {
  const [isConnected, setIsConnected] = useState<boolean | null>(null);

  useEffect(() => {
    api.getHealth()
      .then((res) => setIsConnected(res.db_connected))
      .catch(() => setIsConnected(false));
  }, []);

  const navItems = [
    { to: "/dashboard", icon: LayoutDashboard, label: "Dashboard" },
    { to: "/explorer", icon: Network, label: "Graph Explorer" },
  ];

  return (
    <div className="flex h-screen bg-slate-50">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-slate-200 flex flex-col">
        <div className="h-16 flex items-center px-6 border-b border-slate-200">
          <Network className="w-6 h-6 text-brand-600 mr-2" />
          <span className="text-lg font-bold text-slate-900 tracking-tight">CareerGraph</span>
        </div>
        
        <nav className="flex-1 px-4 py-6 space-y-1 overflow-y-auto">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) => 
                `flex items-center px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  isActive ? 'bg-brand-50 text-brand-600' : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                }`
              }
            >
              <item.icon className="w-5 h-5 mr-3 flex-shrink-0" />
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Status indicator */}
        <div className="p-4 border-t border-slate-200">
          <div className="flex items-center space-x-2 text-xs font-medium">
            <Activity className="w-4 h-4 text-slate-400" />
            <span className="text-slate-600">System Status:</span>
          </div>
          <div className="mt-2 flex items-center space-x-2">
            <div className={`w-2.5 h-2.5 rounded-full ${
              isConnected === true ? 'bg-green-500' : 
              isConnected === false ? 'bg-red-500' : 'bg-yellow-500'
            }`} />
            <span className="text-sm font-medium text-slate-900">
              {isConnected === true ? 'CognoDB Connected' : 
               isConnected === false ? 'Backend Offline' : 'Checking...'}
            </span>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <div className="flex-1 overflow-y-auto p-8">
          <Outlet />
        </div>
      </main>
    </div>
  );
}