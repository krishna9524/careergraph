import React, { useState, useEffect } from 'react';
import { StudentSummary, CareerRecommendation, SkillGapResponse } from '../types';
import { GraphVisualization } from '../components/GraphVisualization';
import { SkillGapView } from '../components/SkillGapView';
import { LearningPathView } from '../components/LearningPathView';
import { Compass, Search, UserCheck, Briefcase } from 'lucide-react';

interface ExplorerViewProps {
  students: StudentSummary[];
  selectedStudent: StudentSummary | null;
  setSelectedStudent: (s: StudentSummary) => void;
  recommendations: CareerRecommendation[];
  fetchSkillGap: (studentId: str, jobId: str) => Promise<SkillGapResponse | null>;
}

export const ExplorerView: React.FC<ExplorerViewProps> = ({
  students,
  selectedStudent,
  setSelectedStudent,
  recommendations,
  fetchSkillGap,
}) => {
  const [selectedJob, setSelectedJob] = useState<CareerRecommendation | null>(null);
  const [skillGapData, setSkillGapData] = useState<SkillGapResponse | null>(null);
  const [loading, setLoading] = useState<boolean>(false);

  useEffect(() => {
    if (recommendations.length > 0 && !selectedJob) {
      setSelectedJob(recommendations[0]);
    }
  }, [recommendations]);

  useEffect(() => {
    if (selectedStudent && selectedJob) {
      setLoading(true);
      fetchSkillGap(selectedStudent.id, selectedJob.job_id).then((res) => {
        setSkillGapData(res);
        setLoading(false);
      });
    }
  }, [selectedStudent, selectedJob]);

  return (
    <div className="p-8 space-y-8 bg-grid-pattern min-h-screen">
      {/* View Header */}
      <div className="flex items-center justify-between glass-panel p-6 rounded-xl border-indigo-500/20">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-xl bg-indigo-600/20 border border-indigo-500/30 text-indigo-400">
            <Compass className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-100">Career Graph Traversal Workspace</h2>
            <p className="text-xs text-slate-400">Trace multi-hop relationships across candidates, skills, and target roles</p>
          </div>
        </div>

        {/* Student Selector Dropdown */}
        <div className="flex items-center gap-3">
          <span className="text-xs text-slate-400 font-medium">Active Candidate:</span>
          <select
            value={selectedStudent?.id || ''}
            onChange={(e) => {
              const s = students.find((item) => item.id === e.target.value);
              if (s) setSelectedStudent(s);
            }}
            className="bg-[#111d31] border border-slate-700 rounded-lg px-3 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-indigo-500"
          >
            {students.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name} ({s.degree || 'BE CS'})
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* 3-Column Analytics Layout */}
      <div className="grid grid-cols-12 gap-8">
        {/* Left: Recommended Roles List */}
        <div className="col-span-4 space-y-4">
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Target Roles</h3>
          <div className="space-y-3">
            {recommendations.map((job) => (
              <div
                key={job.job_id}
                onClick={() => setSelectedJob(job)}
                className={`p-4 rounded-xl cursor-pointer transition-all ${
                  selectedJob?.job_id === job.job_id
                    ? 'bg-[#16243a] border-2 border-indigo-500'
                    : 'glass-panel-interactive'
                }`}
              >
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="text-sm font-bold text-slate-100">{job.job_title}</h4>
                    <p className="text-xs text-slate-400">{job.company_name}</p>
                  </div>
                  <span className="text-xs font-bold text-cyan-400 px-2 py-0.5 rounded bg-cyan-500/10 border border-cyan-500/20">
                    {Math.round(job.match_score)}%
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Center & Right: Graph, Gap, and Courses */}
        <div className="col-span-8 space-y-6">
          <GraphVisualization
            studentName={selectedStudent?.name}
            jobTitle={selectedJob?.job_title}
            matchedSkills={selectedJob?.matched_skills}
            missingSkills={selectedJob?.missing_skills}
          />

          {skillGapData && (
            <div className="grid grid-cols-2 gap-6">
              <SkillGapView data={skillGapData} />
              <LearningPathView courses={skillGapData.recommended_courses} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};