import React from 'react';
import { LucideIcon } from 'lucide-react';

interface MetricCardProps {
  title: string;
  value: number | string;
  subtitle: string;
  icon: LucideIcon;
  accentColor?: 'blue' | 'indigo' | 'cyan' | 'emerald';
}

export const MetricCard: React.FC<MetricCardProps> = ({
  title,
  value,
  subtitle,
  icon: Icon,
  accentColor = 'indigo',
}) => {
  const colorStyles = {
    blue: 'from-blue-500/20 to-indigo-500/5 text-blue-400 border-blue-500/30',
    indigo: 'from-indigo-500/20 to-purple-500/5 text-indigo-400 border-indigo-500/30',
    cyan: 'from-cyan-500/20 to-teal-500/5 text-cyan-400 border-cyan-500/30',
    emerald: 'from-emerald-500/20 to-teal-500/5 text-emerald-400 border-emerald-500/30',
  };

  return (
    <div className="glass-panel p-5 rounded-xl relative overflow-hidden group">
      <div className={`absolute top-0 right-0 w-24 h-24 bg-gradient-to-br ${colorStyles[accentColor]} rounded-full blur-2xl opacity-40 group-hover:opacity-70 transition-opacity`} />
      <div className="flex items-start justify-between relative z-10">
        <div>
          <span className="text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
            {title}
          </span>
          <div className="text-2xl font-bold text-slate-100 mt-1 tracking-tight">
            {value}
          </div>
          <p className="text-xs text-slate-400 mt-1 font-medium">{subtitle}</p>
        </div>
        <div className={`p-2.5 rounded-lg bg-slate-900/90 border ${colorStyles[accentColor]} shadow-inner`}>
          <Icon className="w-5 h-5" />
        </div>
      </div>
    </div>
  );
};