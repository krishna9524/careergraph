from typing import List, Optional
from pydantic import BaseModel, Field
class JobEntity(BaseModel):
    id: str
    title: str
    company: str
    location: Optional[str] = "Remote"
    salary: Optional[str] = "Competitive"
    required_skills: List[str] = []

class CompanyEntity(BaseModel):
    id: str
    name: str
    industry: Optional[str] = "Technology"
    open_roles_count: Optional[int] = 0

class SkillEntity(BaseModel):
    id: str
    name: str
class HealthCheck(BaseModel):
    status: str
    database_connected: bool
    version: str = "1.0.0"

class GraphOverview(BaseModel):
    studentsCount: int
    jobsCount: int
    skillsCount: int
    companiesCount: int
    coursesCount: int

class SkillItem(BaseModel):
    id: str
    name: str
    category: Optional[str] = "General"
    proficiency: Optional[str] = "Intermediate"

class StudentSummary(BaseModel):
    id: str
    name: str
    email: Optional[str] = ""
    degree: Optional[str] = ""
    graduation_year: Optional[int] = 2026
    skills: List[str] = []

class StudentProfile(BaseModel):
    id: str
    name: str
    email: Optional[str] = ""
    degree: Optional[str] = ""
    graduation_year: Optional[int] = 2026
    skills: List[SkillItem] = []
    target_jobs: List[dict] = []

class CareerRecommendation(BaseModel):
    job_id: str
    job_title: str
    level: str
    company_id: str
    company_name: str
    location: str
    match_score: float
    matched_skills: List[str]
    missing_skills: List[str]
    required_count: int
    matched_count: int

class CourseRecommendation(BaseModel):
    course_id: Optional[str] = None
    title: Optional[str] = None
    platform: Optional[str] = None
    url: Optional[str] = None
    duration_hours: Optional[int] = 0
    rating: Optional[float] = 0.0
    teaches_skill: str

class SkillGapResponse(BaseModel):
    job_id: str
    job_title: str
    company_name: str
    matched_skills: List[dict]
    missing_skills: List[dict]
    recommended_courses: List[CourseRecommendation]