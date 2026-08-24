import React from 'react';
import { SkillGapResponse } from '../types';
import { CheckCircle2, Circle, Sparkles, Target } from 'lucide-react';

interface SkillGapViewProps {
  data: SkillGapResponse;
}

export const SkillGapView: React.FC<SkillGapViewProps> = ({ data }) => {
  const total = data.matched_skills.length + data.missing_skills.length;
  const matchPercent = total > 0 ? Math.round((data.matched_skills.length / total) * 100) : 0;

  return (
    <div className="glass-panel p-6 rounded-xl space-y-6">
      <div className="flex items-center justify-between border-b border-slate-800/80 pb-4">
        <div>
          <span className="text-[10px] text-slate-500 uppercase tracking-wider font-semibold">Skill Gap Diagnosis</span>
          <h3 className="text-base font-bold text-slate-100 tracking-tight mt-0.5">{data.job_title}</h3>
          <p className="text-xs text-slate-400">{data.company_name}</p>
        </div>

        <div className="text-right">
          <div className="text-2xl font-bold text-cyan-400">{matchPercent}%</div>
          <p className="text-[10px] text-slate-500 font-medium uppercase">Career Readiness</p>
        </div>
      </div>

      {/* Progress Bar */}
      <div>
        <div className="flex justify-between text-xs text-slate-400 mb-1.5 font-medium">
          <span>Acquired Skills ({data.matched_skills.length})</span>
          <span>Target Requirement ({total})</span>
        </div>
        <div className="w-full h-2.5 bg-slate-800 rounded-full overflow-hidden flex p-0.5">
          <div
            className="h-full bg-gradient-to-r from-indigo-500 to-cyan-400 rounded-full transition-all duration-500"
            style={{ width: `${matchPercent}%` }}
          />
        </div>
      </div>

      {/* Skill Matrices */}
      <div className="grid grid-cols-2 gap-4">
        <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800">
          <h4 className="text-xs font-semibold text-emerald-400 uppercase tracking-wider flex items-center gap-1.5 mb-3">
            <CheckCircle2 className="w-4 h-4" /> Verified Skills
          </h4>
          <div className="space-y-1.5">
            {data.matched_skills.map((skill) => (
              <div key={skill.id} className="flex items-center gap-2 text-xs text-slate-200">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                <span>{skill.name}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800">
          <h4 className="text-xs font-semibold text-amber-400 uppercase tracking-wider flex items-center gap-1.5 mb-3">
            <Circle className="w-4 h-4 text-amber-400" /> Missing Competencies
          </h4>
          <div className="space-y-1.5">
            {data.missing_skills.map((skill) => (
              <div key={skill.id} className="flex items-center gap-2 text-xs text-slate-300">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
                <span>{skill.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};