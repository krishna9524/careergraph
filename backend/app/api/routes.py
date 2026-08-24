from fastapi import APIRouter, HTTPException, status
from typing import List
from backend.app.db.database import db
from backend.app.db import cypher_queries as queries
from backend.app.models.schemas import (
    HealthCheck, GraphOverview, StudentSummary, 
    StudentProfile, CareerRecommendation, SkillGapResponse,
    JobEntity, CompanyEntity, SkillEntity
)

router = APIRouter()

@router.get("/health", response_model=HealthCheck)
def get_health():
    is_connected = db.verify_connectivity()
    return HealthCheck(
        status="healthy" if is_connected else "degraded",
        database_connected=is_connected
    )

@router.get("/overview", response_model=GraphOverview)
def get_overview():
    res = db.execute_read(queries.GET_GRAPH_OVERVIEW)
    if not res:
        raise HTTPException(status_code=500, detail="Failed to retrieve graph overview metrics.")
    return res[0]

@router.get("/students", response_model=List[StudentSummary])
def list_students():
    return db.execute_read(queries.GET_ALL_STUDENTS)

@router.get("/students/{student_id}", response_model=StudentProfile)
def get_student(student_id: str):
    res = db.execute_read(queries.GET_STUDENT_BY_ID, {"student_id": student_id})
    if not res or not res[0]["id"]:
        raise HTTPException(status_code=404, detail=f"Student with ID '{student_id}' not found.")
    return res[0]

@router.get("/students/{student_id}/recommendations", response_model=List[CareerRecommendation])
def get_recommendations(student_id: str):
    return db.execute_read(queries.RECOMMEND_JOBS_FOR_STUDENT, {"student_id": student_id})

@router.get("/students/{student_id}/jobs/{job_id}/skill-gap", response_model=SkillGapResponse)
def get_skill_gap(student_id: str, job_id: str):
    results = db.execute_read(
        queries.SKILL_GAP_ANALYSIS, 
        {"student_id": student_id, "job_id": job_id}
    )
    
    if not results:
        student_exists = db.execute_read("MATCH (s:Student {id: $id}) RETURN s.id", {"id": student_id})
        job_exists = db.execute_read("MATCH (j:Job {id: $id}) RETURN j.id", {"id": job_id})
        
        if not student_exists:
            raise HTTPException(status_code=404, detail=f"Student ID '{student_id}' not found.")
        if not job_exists:
            raise HTTPException(status_code=404, detail=f"Job ID '{job_id}' not found.")
            
        raise HTTPException(
            status_code=404, 
            detail=f"No skill gap data found for student '{student_id}' and job '{job_id}'"
        )
        
    return results[0]

@router.get("/jobs", response_model=List[JobEntity])
def list_jobs():
    return db.execute_read(queries.GET_ALL_JOBS)

@router.get("/companies", response_model=List[CompanyEntity])
def list_companies():
    return db.execute_read(queries.GET_ALL_COMPANIES)

@router.get("/skills", response_model=List[SkillEntity])
def list_skills():
    return db.execute_read(queries.GET_ALL_SKILLS)

@router.get("/graph/network")
def get_graph_network():
    res = db.execute_read(queries.GET_FULL_GRAPH_NETWORK)
    if not res:
        return {"nodes": [], "relationships": []}
    return res[0]