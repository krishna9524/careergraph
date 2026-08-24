import React from 'react';
import { CourseRecommendation } from '../types';
import { BookOpen, Star, ExternalLink, ArrowRight, CheckCircle2 } from 'lucide-react';

interface LearningPathViewProps {
  courses: CourseRecommendation[];
}

export const LearningPathView: React.FC<LearningPathViewProps> = ({ courses }) => {
  return (
    <div className="glass-panel p-6 rounded-xl space-y-5">
      <div className="flex items-center gap-2">
        <BookOpen className="w-5 h-5 text-indigo-400" />
        <div>
          <h3 className="text-sm font-bold text-slate-200 tracking-tight">AI Generated Learning Pipeline</h3>
          <p className="text-xs text-slate-400">Shortest sequence to bridge candidate skill gap</p>
        </div>
      </div>

      <div className="relative pl-6 space-y-6 before:absolute before:left-2.5 before:top-2 before:bottom-2 before:w-0.5 before:bg-gradient-to-b before:from-indigo-500 before:via-cyan-500 before:to-emerald-500">
        {courses.map((course, idx) => (
          <div key={idx} className="relative group">
            <div className="absolute -left-[23px] top-1.5 w-4 h-4 rounded-full bg-slate-900 border-2 border-indigo-400 flex items-center justify-center text-[9px] font-bold text-indigo-300">
              {idx + 1}
            </div>

            <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 hover:border-indigo-500/40 transition-all flex items-start justify-between gap-4">
              <div>
                <span className="text-[10px] font-semibold uppercase px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                  Bridge: {course.teaches_skill}
                </span>
                <h4 className="text-sm font-semibold text-slate-100 mt-1.5">{course.title || 'Advanced Skill Course'}</h4>
                <div className="flex items-center gap-3 text-xs text-slate-400 mt-2">
                  <span>{course.platform || 'Coursera / Udemy'}</span>
                  <span>•</span>
                  <span>{course.duration_hours || 12} Hours</span>
                  <span>•</span>
                  <span className="flex items-center gap-1 text-amber-400">
                    <Star className="w-3 h-3 fill-amber-400" /> {course.rating || 4.8}
                  </span>
                </div>
              </div>

              {course.url && (
                <a
                  href={course.url}
                  target="_blank"
                  rel="noreferrer"
                  className="p-2 rounded-lg bg-slate-800 hover:bg-indigo-600 text-slate-300 hover:text-white border border-slate-700 transition-all shrink-0"
                >
                  <ExternalLink className="w-4 h-4" />
                </a>
              )}
            </div>
          </div>
        ))}

        {/* Terminal Pipeline Ready State */}
        <div className="relative group">
          <div className="absolute -left-[23px] top-1.5 w-4 h-4 rounded-full bg-emerald-500 flex items-center justify-center text-[9px] text-slate-950 font-bold">
            ✓
          </div>
          <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-between text-emerald-300 text-xs font-semibold">
            <span>JOB READY CERTIFICATION LEVEL</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          </div>
        </div>
      </div>
    </div>
  );
};