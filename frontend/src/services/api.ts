import { 
  GraphOverview, StudentSummary, CareerRecommendation, 
  SkillGapData, GraphNetworkPayload 
} from '../types';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:8000/api';

async function fetchJSON<T>(endpoint: string): Promise<T> {
  const response = await fetch(`${API_BASE}${endpoint}`);
  if (!response.ok) {
    throw new Error(`API Request failed (${response.status}): ${response.statusText}`);
  }
  return response.json();
}

export const api = {
  checkHealth: () => fetchJSON<{ status: string; database_connected: bool }>(`/health`),
  getOverview: () => fetchJSON<GraphOverview>(`/overview`),
  getStudents: () => fetchJSON<StudentSummary[]>(`/students`),
  getRecommendations: (studentId: string) => 
    fetchJSON<CareerRecommendation[]>(`/students/${studentId}/recommendations`),
  getSkillGap: (studentId: string, jobId: string) => 
    fetchJSON<SkillGapData>(`/students/${studentId}/jobs/${jobId}/skill-gap`),
  getGraphNetwork: () => fetchJSON<GraphNetworkPayload>(`/graph/network`),
};