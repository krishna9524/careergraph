import React from 'react';
import { Briefcase, Building2, Cpu, MapPin, DollarSign } from 'lucide-react';

export interface JobEntity {
  id: string;
  title: string;
  company: string;
  location?: string;
  type?: string;
  salary?: string;
  required_skills: string[];
}

interface JobsViewProps {
  jobs: JobEntity[];
}

export const JobsView: React.FC<JobsViewProps> = ({ jobs }) => {
  return (
    <div className="p-8 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-slate-100">Target Job Opportunities</h2>
          <p className="text-xs text-slate-400">Industry roles and required skill node dependencies</p>
        </div>
        <span className="px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 text-xs font-mono font-semibold">
          {jobs.length} Active Positions
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {jobs.map((job) => (
          <div key={job.id} className="glass-card p-6 rounded-2xl border-slate-800 space-y-4">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-cyan-500/20 border border-cyan-500/30 rounded-xl text-cyan-300">
                  <Briefcase className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-100">{job.title}</h3>
                  <p className="text-xs text-slate-400 flex items-center gap-1.5 mt-0.5">
                    <Building2 className="w-3.5 h-3.5 text-slate-500" />
                    {job.company}
                  </p>
                </div>
              </div>
              <span className="text-[10px] font-mono text-cyan-400 px-2 py-1 rounded-lg bg-cyan-500/10 border border-cyan-500/20">
                :TargetJob
              </span>
            </div>

            <div className="flex items-center gap-4 text-xs text-slate-400 pt-1">
              <span className="flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-slate-500" /> {job.location || 'Remote / Hybrid'}
              </span>
              <span className="flex items-center gap-1">
                <DollarSign className="w-3.5 h-3.5 text-slate-500" /> {job.salary || '$90k - $130k'}
              </span>
            </div>

            <div className="pt-3 border-t border-slate-800">
              <p className="text-[10px] uppercase font-bold tracking-wider text-slate-500 mb-2">Required Graph Skill Nodes</p>
              <div className="flex flex-wrap gap-1.5">
                {job.required_skills.map((skill) => (
                  <span
                    key={skill}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800 text-[11px] font-medium text-slate-300"
                  >
                    <Cpu className="w-3 h-3 text-cyan-400" />
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};