import React from 'react';
import { CareerRecommendation } from '../types';
import { Building2, MapPin, CheckCircle2, AlertCircle, ArrowRight } from 'lucide-react';

interface JobMatchCardProps {
  recommendation: CareerRecommendation;
  onSelectJob: (job: CareerRecommendation) => void;
}

export const JobMatchCard: React.FC<JobMatchCardProps> = ({ recommendation, onSelectJob }) => {
  const score = Math.round(recommendation.match_score);

  const getScoreColor = (val: number) => {
    if (val >= 75) return { stroke: '#22d3ee', text: 'text-cyan-400', bg: 'bg-cyan-500/10 border-cyan-500/30' };
    if (val >= 50) return { stroke: '#f59e0b', text: 'text-amber-400', bg: 'bg-amber-500/10 border-amber-500/30' };
    return { stroke: '#f43f5e', text: 'text-rose-400', bg: 'bg-rose-500/10 border-rose-500/30' };
  };

  const theme = getScoreColor(score);

  return (
    <div className="glass-panel-interactive p-5 rounded-xl flex flex-col justify-between">
      <div>
        {/* Header with Title and Match Ring */}
        <div className="flex items-start justify-between gap-3">
          <div>
            <span className="text-[10px] uppercase tracking-wider font-semibold px-2 py-0.5 rounded bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
              {recommendation.level || 'Mid-Senior'}
            </span>
            <h3 className="text-base font-bold text-slate-100 mt-2 tracking-tight">{recommendation.job_title}</h3>
            <div className="flex items-center gap-3 text-xs text-slate-400 mt-1">
              <span className="flex items-center gap-1">
                <Building2 className="w-3.5 h-3.5 text-slate-500" />
                {recommendation.company_name}
              </span>
              <span className="flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-slate-500" />
                {recommendation.location}
              </span>
            </div>
          </div>

          {/* Match Score Gauge */}
          <div className="relative w-14 h-14 shrink-0 flex items-center justify-center">
            <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
              <path
                className="text-slate-800"
                strokeWidth="3.5"
                stroke="currentColor"
                fill="none"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              />
              <path
                strokeWidth="3.5"
                strokeDasharray={`${score}, 100`}
                strokeLinecap="round"
                stroke={theme.stroke}
                fill="none"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className={`text-xs font-bold ${theme.text}`}>{score}%</span>
              <span className="text-[8px] text-slate-500 uppercase font-semibold">Match</span>
            </div>
          </div>
        </div>

        {/* Skill Badges */}
        <div className="mt-4 space-y-2">
          {recommendation.matched_skills.length > 0 && (
            <div>
              <p className="text-[10px] text-slate-500 uppercase font-semibold mb-1 flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3 text-emerald-400" /> Matched Skills ({recommendation.matched_skills.length})
              </p>
              <div className="flex flex-wrap gap-1.5">
                {recommendation.matched_skills.map((skill) => (
                  <span key={skill} className="px-2 py-0.5 rounded text-[11px] font-medium bg-emerald-500/10 text-emerald-300 border border-emerald-500/20">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          )}

          {recommendation.missing_skills.length > 0 && (
            <div>
              <p className="text-[10px] text-slate-500 uppercase font-semibold mb-1 flex items-center gap-1">
                <AlertCircle className="w-3 h-3 text-amber-400" /> Skill Gaps ({recommendation.missing_skills.length})
              </p>
              <div className="flex flex-wrap gap-1.5">
                {recommendation.missing_skills.map((skill) => (
                  <span key={skill} className="px-2 py-0.5 rounded text-[11px] font-medium bg-amber-500/10 text-amber-300 border border-amber-500/20">
                    + {skill}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      <button
        onClick={() => onSelectJob(recommendation)}
        className="mt-5 w-full flex items-center justify-center gap-2 py-2 px-4 rounded-lg bg-indigo-600/30 hover:bg-indigo-600 text-indigo-300 hover:text-white border border-indigo-500/40 text-xs font-semibold tracking-wide transition-all group"
      >
        <span>Analyze Skill Gap & Learning Path</span>
        <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
      </button>
    </div>
  );
};