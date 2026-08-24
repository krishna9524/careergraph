import React from 'react';
import { StudentSummary } from '../types';
import { GraduationCap, Mail, Cpu, ArrowUpRight } from 'lucide-react';

interface StudentsViewProps {
  students: StudentSummary[];
  onSelectStudent: (student: StudentSummary) => void;
}

export const StudentsView: React.FC<StudentsViewProps> = ({ students, onSelectStudent }) => {
  return (
    <div className="p-8 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-slate-100">Registered Students</h2>
          <p className="text-xs text-slate-400">Graph nodes representing student profiles and skill graphs</p>
        </div>
        <span className="px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 text-xs font-mono font-semibold">
          {students.length} Node Entities
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {students.map((student) => (
          <div
            key={student.id}
            onClick={() => onSelectStudent(student)}
            className="glass-card-hover p-5 rounded-2xl cursor-pointer flex flex-col justify-between group"
          >
            <div>
              <div className="flex items-start justify-between mb-4">
                <div className="p-3 bg-indigo-600/20 border border-indigo-500/30 rounded-xl text-indigo-400 group-hover:scale-105 transition-transform">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <span className="text-[10px] font-mono text-slate-500 px-2 py-0.5 rounded bg-slate-900 border border-slate-800">
                  :{student.id}
                </span>
              </div>

              <h3 className="text-base font-bold text-slate-100 group-hover:text-indigo-400 transition-colors">
                {student.name}
              </h3>
              <p className="text-xs text-slate-400 mt-1 flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5 text-slate-500" />
                {student.email || `${student.id}@university.edu`}
              </p>

              <div className="mt-4 pt-4 border-t border-slate-800/80">
                <p className="text-[10px] uppercase font-bold tracking-wider text-slate-500 mb-2">Connected Skill Nodes</p>
                <div className="flex flex-wrap gap-1.5">
                  {(student.skills || ['Python', 'SQL', 'FastAPI', 'React']).map((skill) => (
                    <span
                      key={skill}
                      className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-slate-900 border border-slate-800 text-[11px] font-medium text-slate-300"
                    >
                      <Cpu className="w-3 h-3 text-cyan-400" />
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-5 pt-3 border-t border-slate-800/50 flex items-center justify-between text-xs text-indigo-400 font-semibold group-hover:translate-x-1 transition-transform">
              <span>View Career Traversal</span>
              <ArrowUpRight className="w-4 h-4" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};