import { Student } from '../../types';
import { User, GraduationCap, ChevronRight } from 'lucide-react';

interface StudentCardProps {
  student: Student;
  isSelected: boolean;
  onClick: () => void;
}

export function StudentCard({ student, isSelected, onClick }: StudentCardProps) {
  return (
    <div 
      onClick={onClick}
      className={`
        relative p-4 rounded-xl border cursor-pointer transition-all duration-200
        ${isSelected 
          ? 'bg-brand-50 border-brand-500 shadow-sm ring-1 ring-brand-500' 
          : 'bg-white border-slate-200 hover:border-brand-300 hover:shadow-sm'
        }
      `}
    >
      <div className="flex items-start justify-between">
        <div className="flex items-center space-x-3">
          <div className={`p-2 rounded-lg ${isSelected ? 'bg-brand-100' : 'bg-slate-100'}`}>
            <User className={`w-5 h-5 ${isSelected ? 'text-brand-600' : 'text-slate-500'}`} />
          </div>
          <div>
            <h4 className="text-sm font-semibold text-slate-900">{student.name}</h4>
            {student.degree && (
              <div className="flex items-center text-xs text-slate-500 mt-1">
                <GraduationCap className="w-3.5 h-3.5 mr-1" />
                {student.degree}
              </div>
            )}
          </div>
        </div>
        <ChevronRight className={`w-5 h-5 ${isSelected ? 'text-brand-500' : 'text-slate-300'}`} />
      </div>
    </div>
  );
}