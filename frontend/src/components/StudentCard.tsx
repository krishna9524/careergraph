import React from 'react';
import { StudentSummary } from '../types';
import { GraduationCap, Award, ChevronRight } from 'lucide-react';

interface StudentCardProps {
  student: StudentSummary;
  isSelected: boolean;
  onSelect: (student: StudentSummary) => void;
}

export const StudentCard: React.FC<StudentCardProps> = ({ student, isSelected, onSelect }) => {
  const initials = student.name
    ? student.name.split(' ').map((n) => n[0]).join('').substring(0, 2).toUpperCase()
    : 'ST';

  return (
    <div
      onClick={() => onSelect(student)}
      className={`cursor-pointer rounded-xl p-4 transition-all ${
        isSelected
          ? 'bg-[#16243a] border-2 border-indigo-500 shadow-lg shadow-indigo-500/10'
          : 'glass-panel-interactive'
      }`}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold text-xs tracking-wider shadow-inner ${
            isSelected ? 'bg-indigo-600 text-white' : 'bg-slate-800 text-indigo-400 border border-slate-700'
          }`}>
            {initials}
          </div>
          <div>
            <h4 className="text-sm font-semibold text-slate-100 tracking-tight">{student.name}</h4>
            <div className="flex items-center gap-1.5 text-xs text-slate-400 mt-0.5">
              <GraduationCap className="w-3.5 h-3.5 text-slate-500" />
              <span>{student.degree || 'Computer Science Engineering'}</span>
            </div>
          </div>
        </div>
        <ChevronRight className={`w-4 h-4 transition-transform ${isSelected ? 'text-indigo-400 translate-x-1' : 'text-slate-600'}`} />
      </div>

      <div className="mt-3.5 pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs">
        <div className="flex items-center gap-1.5 text-slate-400">
          <Award className="w-3.5 h-3.5 text-cyan-400" />
          <span>{student.skills?.length || 0} Registered Skills</span>
        </div>
        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-800 text-slate-400 border border-slate-700">
          Class of {student.graduation_year || 2026}
        </span>
      </div>
    </div>
  );
};