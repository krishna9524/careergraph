import React from 'react';
import { MetricCard } from '../components/MetricCard';
import { StudentCard } from '../components/StudentCard';
import { JobMatchCard } from '../components/JobMatchCard';
import { GraphVisualization } from '../components/GraphVisualization';
import { StudentSummary, CareerRecommendation, GraphOverview } from '../types';
import { Users, Briefcase, Cpu, Building2, Sparkles, Compass } from 'lucide-react';

interface DashboardViewProps {
  overview: GraphOverview | null;
  students: StudentSummary[];
  selectedStudent: StudentSummary | null;
  setSelectedStudent: (s: StudentSummary) => void;
  recommendations: CareerRecommendation[];
  onSelectJob: (job: CareerRecommendation) => void;
  onExploreWorkspace: () => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  overview,
  students,
  selectedStudent,
  setSelectedStudent,
  recommendations,
  onSelectJob,
  onExploreWorkspace,
}) => {
  return (
    <div className="p-8 space-y-8 bg-grid-mesh">
      {/* Hero Glass Banner */}
      <div className="glass-card p-8 rounded-2xl relative overflow-hidden border-indigo-500/20">
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-indigo-500/20 via-cyan-500/10 to-transparent rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-3xl space-y-3 relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>AI Cypher Recommendation Engine</span>
          </div>
          <h1 className="text-2xl md:text-3xl font-extrabold text-slate-100 tracking-tight leading-tight">
            Discover the shortest path from skills to target career roles.
          </h1>
          <p className="text-xs md:text-sm text-slate-400 leading-relaxed">
            CareerGraph uses Cypher graph traversal across candidates, skill nodes, job requirements, and targeted learning resources to diagnose readiness in real time.
          </p>
          <div className="pt-2">
            <button
              onClick={onExploreWorkspace}
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-cyan-500 hover:from-indigo-500 hover:to-cyan-400 text-white font-semibold text-xs tracking-wide shadow-lg shadow-indigo-500/25 flex items-center gap-2 transition-all"
            >
              <Compass className="w-4 h-4" /> Open Explorer Workspace
            </button>
          </div>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <MetricCard title="Students" value={overview?.studentsCount ?? '—'} subtitle="Registered Candidates" icon={Users} accentColor="indigo" />
        <MetricCard title="Target Roles" value={overview?.jobsCount ?? '—'} subtitle="Industry Opportunities" icon={Briefcase} accentColor="cyan" />
        <MetricCard title="Skills Mapped" value={overview?.skillsCount ?? '—'} subtitle="Graph Competencies" icon={Cpu} accentColor="emerald" />
        <MetricCard title="Companies" value={overview?.companiesCount ?? '—'} subtitle="Partner Entities" icon={Building2} accentColor="blue" />
      </div>

      {/* Main Grid Workspace */}
      <div className="grid grid-cols-12 gap-8">
        {/* Candidate Directory Column */}
        <div className="col-span-12 lg:col-span-4 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Candidate Directory</h3>
            <span className="text-xs font-medium text-slate-500">{students.length} Profiles</span>
          </div>
          <div className="space-y-3 max-h-[620px] overflow-y-auto pr-1">
            {students.map((student) => (
              <StudentCard
                key={student.id}
                student={student}
                isSelected={selectedStudent?.id === student.id}
                onSelect={setSelectedStudent}
              />
            ))}
          </div>
        </div>

        {/* Graph & Recommendation Column */}
        <div className="col-span-12 lg:col-span-8 space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-bold text-slate-100">
                Recommended Paths for {selectedStudent?.name || 'Selected Student'}
              </h3>
              <p className="text-xs text-slate-400">Ranked by Cypher graph match percentage</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {recommendations.slice(0, 2).map((rec) => (
              <JobMatchCard key={rec.job_id} recommendation={rec} onSelectJob={onSelectJob} />
            ))}
          </div>

          <GraphVisualization
            studentName={selectedStudent?.name}
            jobTitle={recommendations[0]?.job_title}
            matchedSkills={recommendations[0]?.matched_skills}
            missingSkills={recommendations[0]?.missing_skills}
          />
        </div>
      </div>
    </div>
  );
};