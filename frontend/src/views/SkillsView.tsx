import React from 'react';
import { Cpu, Network, BookOpen } from 'lucide-react';

export interface SkillEntity {
  id: string;
  name: string;
  category?: string;
  candidate_count?: number;
  job_demand_count?: number;
}

interface SkillsViewProps {
  skills: SkillEntity[];
}

export const SkillsView: React.FC<SkillsViewProps> = ({ skills }) => {
  return (
    <div className="p-8 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-slate-100">Knowledge Graph Skill Nodes</h2>
          <p className="text-xs text-slate-400">Core competencies mapped across candidates and requirements</p>
        </div>
        <span className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-mono font-semibold">
          {skills.length} Registered Skills
        </span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
        {skills.map((skill) => (
          <div key={skill.id} className="glass-card p-4 rounded-xl border-slate-800 flex flex-col items-center text-center space-y-2">
            <div className="p-2.5 bg-emerald-500/20 border border-emerald-500/30 rounded-xl text-emerald-300">
              <Cpu className="w-5 h-5" />
            </div>
            <h4 className="text-xs font-bold text-slate-200">{skill.name}</h4>
            <span className="text-[9px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
              :Skill
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};