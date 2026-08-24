import React from 'react';
import { Network, Cpu, Briefcase, GraduationCap, BookOpen } from 'lucide-react';

interface GraphVisualizationProps {
  studentName?: string;
  jobTitle?: string;
  matchedSkills?: string[];
  missingSkills?: string[];
}

export const GraphVisualization: React.FC<GraphVisualizationProps> = ({
  studentName = 'Selected Student',
  jobTitle = 'Target Role',
  matchedSkills = ['Python', 'FastAPI', 'React'],
  missingSkills = ['Neo4j'],
}) => {
  return (
    <div className="glass-card p-6 rounded-2xl relative overflow-hidden">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Network className="w-4 h-4 text-indigo-400" />
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-300">Cypher Knowledge Graph Representation</h3>
        </div>
        <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
          2-Hop Path
        </span>
      </div>

      <div className="w-full h-80 bg-[#030712]/90 rounded-xl border border-slate-800/80 relative flex items-center justify-center overflow-hidden bg-grid-mesh">
        {/* SVG Node Connection Paths */}
        <svg className="absolute inset-0 w-full h-full stroke-slate-700/60" strokeWidth="1.5">
          <line x1="18%" y1="50%" x2="50%" y2="22%" stroke="#6366f1" strokeDasharray="4" className="animate-pulse" />
          <line x1="18%" y1="50%" x2="50%" y2="50%" stroke="#06b6d4" strokeDasharray="4" className="animate-pulse" />
          <line x1="18%" y1="50%" x2="50%" y2="78%" stroke="#f59e0b" strokeDasharray="4" className="animate-pulse" />
          <line x1="50%" y1="22%" x2="82%" y2="50%" stroke="#6366f1" />
          <line x1="50%" y1="50%" x2="82%" y2="50%" stroke="#06b6d4" />
          <line x1="50%" y1="78%" x2="82%" y2="50%" stroke="#f59e0b" />
        </svg>

        {/* Candidate Node */}
        <div className="absolute left-[8%] top-[38%] flex flex-col items-center">
          <div className="w-14 h-14 rounded-2xl bg-indigo-600/20 border-2 border-indigo-500 flex items-center justify-center glow-indigo text-indigo-300">
            <GraduationCap className="w-6 h-6" />
          </div>
          <span className="mt-2 text-xs font-semibold text-slate-100 bg-slate-900/90 px-2.5 py-1 rounded-lg border border-slate-800 shadow-md">
            {studentName}
          </span>
          <span className="text-[9px] text-indigo-400 font-mono mt-0.5">:Student</span>
        </div>

        {/* Skill Nodes */}
        <div className="absolute left-[45%] top-[12%] flex flex-col items-center">
          <div className="w-9 h-9 rounded-xl bg-cyan-500/20 border border-cyan-400 flex items-center justify-center text-cyan-300 glow-cyan">
            <Cpu className="w-4 h-4" />
          </div>
          <span className="mt-1 text-[10px] font-medium text-slate-300 bg-slate-900 px-2 py-0.5 rounded border border-slate-800">
            {matchedSkills[0] || 'Core Skill'}
          </span>
        </div>

        <div className="absolute left-[45%] top-[40%] flex flex-col items-center">
          <div className="w-9 h-9 rounded-xl bg-indigo-500/20 border border-indigo-400 flex items-center justify-center text-indigo-300 glow-indigo">
            <Cpu className="w-4 h-4" />
          </div>
          <span className="mt-1 text-[10px] font-medium text-slate-300 bg-slate-900 px-2 py-0.5 rounded border border-slate-800">
            {matchedSkills[1] || 'Framework'}
          </span>
        </div>

        <div className="absolute left-[45%] top-[68%] flex flex-col items-center">
          <div className="w-9 h-9 rounded-xl bg-amber-500/20 border border-amber-400 flex items-center justify-center text-amber-300">
            <BookOpen className="w-4 h-4" />
          </div>
          <span className="mt-1 text-[10px] font-medium text-slate-300 bg-slate-900 px-2 py-0.5 rounded border border-slate-800">
            {missingSkills[0] || 'Gap Skill'}
          </span>
        </div>

        {/* Target Job Node */}
        <div className="absolute right-[8%] top-[38%] flex flex-col items-center">
          <div className="w-14 h-14 rounded-2xl bg-cyan-600/20 border-2 border-cyan-400 flex items-center justify-center glow-cyan text-cyan-300">
            <Briefcase className="w-6 h-6" />
          </div>
          <span className="mt-2 text-xs font-semibold text-slate-100 bg-slate-900/90 px-2.5 py-1 rounded-lg border border-slate-800 shadow-md max-w-[130px] truncate text-center">
            {jobTitle}
          </span>
          <span className="text-[9px] text-cyan-400 font-mono mt-0.5">:TargetJob</span>
        </div>
      </div>
    </div>
  );
};