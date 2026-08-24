import { JobRecommendation } from '../../types';
import { Briefcase, Building, Target, CheckCircle2, XCircle } from 'lucide-react';

interface JobMatchListProps {
  recommendation: JobRecommendation;
  onExplore: (jobId: string) => void;
}

export function JobMatchList({ recommendation, onExplore }: JobMatchListProps) {
  return (
    <div className="bg-white rounded-xl border border-slate-200 overflow-hidden hover:shadow-md transition-shadow">
      <div className="p-5 border-b border-slate-100">
        <div className="flex justify-between items-start">
          <div>
            <h3 className="text-lg font-semibold text-slate-900 flex items-center gap-2">
              <Briefcase className="w-5 h-5 text-brand-600" />
              {recommendation.job.title}
            </h3>
            <div className="flex items-center gap-2 text-sm text-slate-500 mt-1">
              <Building className="w-4 h-4" />
              {recommendation.job.company}
            </div>
          </div>
          <div className="flex flex-col items-end">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Match Score</span>
            <div className="flex items-center gap-1.5 text-lg font-bold text-brand-600 bg-brand-50 px-3 py-1 rounded-full">
              <Target className="w-5 h-5" />
              {Math.round(recommendation.match_score * 100)}%
            </div>
          </div>
        </div>
        {recommendation.explanation && (
          <p className="mt-3 text-sm text-slate-600 italic">"{recommendation.explanation}"</p>
        )}
      </div>

      <div className="px-5 py-4 bg-slate-50 grid grid-cols-2 gap-4">
        <div>
          <h4 className="text-xs font-semibold text-slate-500 uppercase flex items-center gap-1.5 mb-2">
            <CheckCircle2 className="w-4 h-4 text-green-500" /> Matching Skills
          </h4>
          <div className="flex flex-wrap gap-1.5">
            {recommendation.matching_skills.length > 0 ? recommendation.matching_skills.map(skill => (
              <span key={skill.id} className="px-2 py-1 bg-green-100 text-green-700 text-xs rounded-md font-medium">
                {skill.name}
              </span>
            )) : <span className="text-xs text-slate-400">None found</span>}
          </div>
        </div>
        <div>
          <h4 className="text-xs font-semibold text-slate-500 uppercase flex items-center gap-1.5 mb-2">
            <XCircle className="w-4 h-4 text-orange-500" /> Missing Skills
          </h4>
          <div className="flex flex-wrap gap-1.5">
            {recommendation.missing_skills.length > 0 ? recommendation.missing_skills.map(skill => (
              <span key={skill.id} className="px-2 py-1 bg-orange-100 text-orange-700 text-xs rounded-md font-medium">
                {skill.name}
              </span>
            )) : <span className="text-xs text-slate-400">None</span>}
          </div>
        </div>
      </div>
      
      <div className="p-4 bg-white border-t border-slate-100">
        <button 
          onClick={() => onExplore(recommendation.job.id)}
          className="w-full py-2 bg-slate-900 text-white rounded-lg text-sm font-medium hover:bg-slate-800 transition-colors"
        >
          Explore Career Path
        </button>
      </div>
    </div>
  );
}