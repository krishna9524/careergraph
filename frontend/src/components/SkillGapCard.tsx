import React from 'react';
import { SkillGapData } from '../types';

interface SkillGapCardProps {
  data: SkillGapData | null;
  loading: boolean;
}

export const SkillGapCard: React.FC<SkillGapCardProps> = ({ data, loading }) => {
  if (loading) {
    return (
      <div className="p-6 bg-slate-900 border border-slate-800 rounded-2xl animate-pulse space-y-4">
        <div className="h-4 bg-slate-800 rounded w-1/3" />
        <div className="h-20 bg-slate-800/50 rounded-xl" />
      </div>
    );
  }

  if (!data) return null;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-6">
      <div className="border-b border-slate-800 pb-4">
        <span className="text-xs font-semibold text-indigo-400 uppercase tracking-wider">Skill Gap & Traversal Analysis</span>
        <h3 className="text-xl font-bold text-slate-100">{data.job_title}</h3>
        <p className="text-xs text-slate-400">Target Employer: {data.company_name}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Matched Skills */}
        <div className="space-y-3">
          <h4 className="text-xs font-bold text-emerald-400 uppercase tracking-wide flex items-center space-x-1">
            <span>✓ Verified Graph Skills</span>
            <span className="text-slate-500">({data.matched_skills.length})</span>
          </h4>
          <div className="flex flex-wrap gap-2">
            {data.matched_skills.map(sk => (
              <span key={sk.id || sk.name} className="px-3 py-1 rounded-lg text-xs bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-medium">
                {sk.name}
              </span>
            ))}
          </div>
        </div>

        {/* Missing Skills */}
        <div className="space-y-3">
          <h4 className="text-xs font-bold text-rose-400 uppercase tracking-wide flex items-center space-x-1">
            <span>○ Missing Requirements</span>
            <span className="text-slate-500">({data.missing_skills.length})</span>
          </h4>
          <div className="flex flex-wrap gap-2">
            {data.missing_skills.map(sk => (
              <span key={sk.id || sk.name} className="px-3 py-1 rounded-lg text-xs bg-rose-500/10 text-rose-400 border border-rose-500/20 font-medium">
                {sk.name}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Recommended Courses */}
      <div className="border-t border-slate-800 pt-5 space-y-3">
        <h4 className="text-xs font-bold text-indigo-400 uppercase tracking-wide">
          Graph Recommended Courses (3-Hop Resolution)
        </h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {data.recommended_courses.map((course, idx) => (
            <a
              key={idx}
              href={course.url || '#'}
              target="_blank"
              rel="noopener noreferrer"
              className="p-4 bg-slate-950 border border-slate-800 rounded-xl hover:border-indigo-500/50 transition-all group block"
            >
              <div className="flex justify-between items-start">
                <span className="text-xs font-semibold text-slate-300 group-hover:text-indigo-400 transition-colors">
                  {course.title}
                </span>
                <span className="text-xs text-amber-400 font-bold">★ {course.rating}</span>
              </div>
              <div className="mt-2 flex items-center justify-between text-xs text-slate-500">
                <span>{course.platform}</span>
                <span className="text-indigo-400 font-medium">Teaches: {course.teaches_skill}</span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
};