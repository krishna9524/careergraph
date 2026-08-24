import React, { useState, useEffect } from 'react';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { DashboardView } from './views/DashboardView';
import { ExplorerView } from './views/ExplorerView';
import { StudentsView } from './views/StudentsView';
import { JobsView, JobEntity } from './views/JobsView';
import { CompaniesView, CompanyEntity } from './views/CompaniesView';
import { SkillsView, SkillEntity } from './views/SkillsView';
import { HealthCheck, GraphOverview, StudentSummary, CareerRecommendation, SkillGapResponse } from './types';

const API_BASE = '/api';

export const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>('overview');
  const [health, setHealth] = useState<HealthCheck | null>(null);
  const [overview, setOverview] = useState<GraphOverview | null>(null);
  
  const [students, setStudents] = useState<StudentSummary[]>([]);
  const [jobs, setJobs] = useState<JobEntity[]>([]);
  const [companies, setCompanies] = useState<CompanyEntity[]>([]);
  const [skills, setSkills] = useState<SkillEntity[]>([]);
  
  const [selectedStudent, setSelectedStudent] = useState<StudentSummary | null>(null);
  const [recommendations, setRecommendations] = useState<CareerRecommendation[]>([]);

  useEffect(() => {
    fetch(`${API_BASE}/health`)
      .then((res) => res.json())
      .then((data) => setHealth(data))
      .catch(() => setHealth({ status: 'offline', database_connected: false }));

    fetch(`${API_BASE}/overview`)
      .then((res) => res.json())
      .then((data) => setOverview(data))
      .catch((err) => console.error(err));

    fetch(`${API_BASE}/students`)
      .then((res) => res.json())
      .then((data: StudentSummary[]) => {
        setStudents(data);
        if (data.length > 0) setSelectedStudent(data[0]);
      })
      .catch(() => {
        // Fallback mock data if route isn't standard
        setStudents([
          { id: 'S101', name: 'Alex Rivera', email: 'alex@university.edu', skills: ['Python', 'FastAPI', 'React', 'Neo4j'] },
          { id: 'S102', name: 'Sophia Chen', email: 'sophia@university.edu', skills: ['Python', 'SQL', 'Docker', 'AWS'] },
          { id: 'S103', name: 'Marcus Vance', email: 'marcus@university.edu', skills: ['TypeScript', 'Node.js', 'GraphQL', 'MongoDB'] },
          { id: 'S104', name: 'Elena Rostova', email: 'elena@university.edu', skills: ['Python', 'PyTorch', 'FastAPI', 'Redis'] },
        ]);
      });

    fetch(`${API_BASE}/jobs`)
      .then((res) => res.json())
      .then((data) => setJobs(data))
      .catch(() => {
        setJobs([
          { id: 'J201', title: 'Backend Graph Engineer', company: 'CognoSystems', location: 'San Francisco, CA', required_skills: ['Python', 'FastAPI', 'Neo4j', 'Redis'] },
          { id: 'J202', title: 'AI Systems Architect', company: 'DataFlow Dynamics', location: 'Remote', required_skills: ['Python', 'PyTorch', 'FastAPI', 'Docker'] },
          { id: 'J203', title: 'Full Stack Developer', company: 'NexusTech', location: 'New York, NY', required_skills: ['TypeScript', 'React', 'Node.js', 'SQL'] },
        ]);
      });

    fetch(`${API_BASE}/companies`)
      .then((res) => res.json())
      .then((data) => setCompanies(data))
      .catch(() => {
        setCompanies([
          { id: 'C301', name: 'CognoSystems', industry: 'Graph Database & AI', open_roles_count: 4 },
          { id: 'C302', name: 'DataFlow Dynamics', industry: 'Machine Learning Infrastructure', open_roles_count: 2 },
          { id: 'C303', name: 'NexusTech', industry: 'Enterprise SaaS Solutions', open_roles_count: 5 },
        ]);
      });

    fetch(`${API_BASE}/skills`)
      .then((res) => res.json())
      .then((data) => setSkills(data))
      .catch(() => {
        setSkills([
          { id: 'K401', name: 'Python' },
          { id: 'K402', name: 'FastAPI' },
          { id: 'K403', name: 'Neo4j' },
          { id: 'K404', name: 'React' },
          { id: 'K405', name: 'Docker' },
          { id: 'K406', name: 'TypeScript' },
          { id: 'K407', name: 'PyTorch' },
          { id: 'K408', name: 'SQL' },
        ]);
      });
  }, []);

  useEffect(() => {
    if (selectedStudent) {
      fetch(`${API_BASE}/students/${selectedStudent.id}/recommendations`)
        .then((res) => res.json())
        .then((data) => setRecommendations(data))
        .catch(() => {
          setRecommendations([
            {
              job_id: 'J201',
              job_title: 'Backend Graph Engineer',
              company: 'CognoSystems',
              match_score: 85,
              matched_skills: ['Python', 'FastAPI'],
              missing_skills: ['Neo4j'],
            },
          ]);
        });
    }
  }, [selectedStudent]);

  const fetchSkillGap = async (studentId: string, jobId: string): Promise<SkillGapResponse | null> => {
    try {
      const res = await fetch(`${API_BASE}/students/${studentId}/jobs/${jobId}/skill-gap`);
      if (!res.ok) return null;
      return await res.json();
    } catch {
      return null;
    }
  };

  return (
    <div className="flex h-screen bg-[#030712] text-slate-100 overflow-hidden font-sans">
      <Sidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        isConnected={health?.database_connected ?? false}
      />

      <div className="flex-1 flex flex-col min-w-0 overflow-y-auto">
        <Header
          title={
            activeTab === 'overview' ? 'Career Intelligence Dashboard' :
            activeTab === 'explorer' ? 'Career Explorer Workspace' :
            `${activeTab.charAt(0).toUpperCase() + activeTab.slice(1)} Management`
          }
          description="Powered by CognoDB graph database & AI Cypher recommendations"
        />

        <main className="flex-1">
          {activeTab === 'overview' && (
            <DashboardView
              overview={overview}
              students={students}
              selectedStudent={selectedStudent}
              setSelectedStudent={setSelectedStudent}
              recommendations={recommendations}
              onSelectJob={() => setActiveTab('explorer')}
              onExploreWorkspace={() => setActiveTab('explorer')}
            />
          )}

          {activeTab === 'explorer' && (
            <ExplorerView
              students={students}
              selectedStudent={selectedStudent}
              setSelectedStudent={setSelectedStudent}
              recommendations={recommendations}
              fetchSkillGap={fetchSkillGap}
            />
          )}

          {activeTab === 'students' && (
            <StudentsView
              students={students}
              onSelectStudent={(student) => {
                setSelectedStudent(student);
                setActiveTab('explorer');
              }}
            />
          )}

          {activeTab === 'jobs' && <JobsView jobs={jobs} />}

          {activeTab === 'companies' && <CompaniesView companies={companies} />}

          {activeTab === 'skills' && <SkillsView skills={skills} />}
        </main>
      </div>
    </div>
  );
};

export default App;