export interface HealthCheck {
  status: string;
  database_connected: boolean;
  version?: string;
}

export interface GraphOverview {
  studentsCount: number;
  jobsCount: number;
  skillsCount: number;
  companiesCount: number;
  coursesCount: number;
}

export interface SkillItem {
  id: string;
  name: string;
  category?: string;
  proficiency?: string;
}

export interface StudentSummary {
  id: string;
  name: string;
  email?: string;
  degree?: string;
  graduation_year?: number;
  skills?: string[];
}

export interface StudentProfile {
  id: string;
  name: string;
  email?: string;
  degree?: string;
  graduation_year?: number;
  skills: SkillItem[];
  target_jobs?: any[];
}

export interface CareerRecommendation {
  job_id: string;
  job_title: string;
  level: string;
  company_id: string;
  company_name: string;
  location: string;
  match_score: number;
  matched_skills: string[];
  missing_skills: string[];
  required_count: number;
  matched_count: number;
}

export interface CourseRecommendation {
  course_id?: string;
  title?: string;
  platform?: string;
  url?: string;
  duration_hours?: number;
  rating?: number;
  teaches_skill: string;
}

export interface SkillGapResponse {
  job_id: string;
  job_title: string;
  company_name: string;
  matched_skills: { id: string; name: string }[];
  missing_skills: { id: string; name: string }[];
  recommended_courses: CourseRecommendation[];
}

export interface GraphNode {
  id: string;
  label: string;
  type: 'Student' | 'Skill' | 'Job' | 'Company' | 'Course';
  category?: string;
}

export interface GraphLink {
  source: string;
  target: string;
  type: string;
}

export interface NetworkGraphData {
  nodes: GraphNode[];
  relationships: GraphLink[];
}