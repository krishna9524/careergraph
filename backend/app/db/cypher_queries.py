# Graph Metrics Overview
GET_GRAPH_OVERVIEW = """
MATCH (s:Student) WITH count(s) as studentsCount
MATCH (j:Job) WITH studentsCount, count(j) as jobsCount
MATCH (sk:Skill) WITH studentsCount, jobsCount, count(sk) as skillsCount
MATCH (c:Company) WITH studentsCount, jobsCount, skillsCount, count(c) as companiesCount
MATCH (cr:Course) WITH studentsCount, jobsCount, skillsCount, companiesCount, count(cr) as coursesCount
RETURN studentsCount, jobsCount, skillsCount, companiesCount, coursesCount
"""

# Fetch All Students
GET_ALL_STUDENTS = """
MATCH (s:Student)
OPTIONAL MATCH (s)-[r:HAS_SKILL]->(sk:Skill)
RETURN s.id as id, s.name as name, s.email as email, s.degree as degree, 
       s.graduation_year as graduation_year, collect(sk.name) as skills
ORDER BY s.name ASC
"""

# Fetch Single Student Profile with Skills & Target Jobs
GET_STUDENT_BY_ID = """
MATCH (s:Student {id: $student_id})
OPTIONAL MATCH (s)-[h:HAS_SKILL]->(sk:Skill)
OPTIONAL MATCH (s)-[:INTERESTED_IN]->(j:Job)-[:OFFERED_BY]->(c:Company)
RETURN s.id as id, s.name as name, s.email as email, s.degree as degree, 
       s.graduation_year as graduation_year,
       collect(DISTINCT {id: sk.id, name: sk.name, category: sk.category, proficiency: h.proficiency}) as skills,
       collect(DISTINCT {id: j.id, title: j.title, company: c.name}) as target_jobs
"""

# 2-Hop Career Match Traversal
RECOMMEND_JOBS_FOR_STUDENT = """
MATCH (s:Student {id: $student_id})
MATCH (j:Job)-[:OFFERED_BY]->(comp:Company)
MATCH (j)-[:REQUIRES_SKILL]->(req:Skill)
WITH s, j, comp, collect(req) as required_skills, count(req) as total_required

OPTIONAL MATCH (s)-[h:HAS_SKILL]->(matched:Skill) WHERE matched IN required_skills
WITH s, j, comp, required_skills, total_required, collect(matched) as user_matched_skills, count(matched) as total_matched

WITH j, comp, total_required, total_matched,
     [sk IN required_skills | sk.name] as required_names,
     [sk IN user_matched_skills | sk.name] as matched_names,
     round((toFloat(total_matched) / toFloat(total_required)) * 1000) / 10.0 as match_score

RETURN j.id as job_id, j.title as job_title, j.level as level,
       comp.id as company_id, comp.name as company_name, comp.location as location,
       match_score, matched_names as matched_skills,
       [name IN required_names WHERE NOT name IN matched_names] as missing_skills,
       total_required as required_count, total_matched as matched_count
ORDER BY match_score DESC, j.title ASC
"""

SKILL_GAP_ANALYSIS = """
MATCH (s:Student {id: $student_id})
MATCH (j:Job {id: $job_id})

OPTIONAL MATCH (j)-[:OFFERED_BY]->(comp:Company)
OPTIONAL MATCH (j)-[:REQUIRES_SKILL]->(req:Skill)

OPTIONAL MATCH (s)-[h:HAS_SKILL]->(req)
WITH s, j, comp, req, (h IS NOT NULL) AS has_skill

WITH j, comp,
     collect(DISTINCT CASE WHEN req IS NOT NULL AND has_skill THEN {id: req.id, name: req.name} END) AS raw_matched,
     collect(DISTINCT CASE WHEN req IS NOT NULL AND NOT has_skill THEN {id: req.id, name: req.name} END) AS raw_missing,
     collect(DISTINCT CASE WHEN req IS NOT NULL AND NOT has_skill THEN req END) AS missing_nodes

UNWIND (CASE WHEN missing_nodes = [] THEN [null] ELSE missing_nodes END) AS missing_skill
OPTIONAL MATCH (c:Course)-[:TEACHES_SKILL]->(missing_skill)

WITH j, comp, raw_matched, raw_missing, missing_skill,
     collect(DISTINCT CASE WHEN c IS NOT NULL THEN {
         course_id: c.id,
         title: c.title,
         platform: coalesce(c.platform, "Online"),
         url: coalesce(c.url, "#"),
         duration_hours: coalesce(c.duration_hours, 0),
         rating: coalesce(c.rating, 0.0),
         teaches_skill: coalesce(missing_skill.name, "")
     } END) AS raw_recommendations

RETURN j.id AS job_id,
       j.title AS job_title,
       coalesce(comp.name, "Independent / Unknown") AS company_name,
       [x IN raw_matched WHERE x IS NOT NULL] AS matched_skills,
       [x IN raw_missing WHERE x IS NOT NULL] AS missing_skills,
       [r IN raw_recommendations WHERE r IS NOT NULL AND r.course_id IS NOT NULL] AS recommended_courses
"""
# Full Interactive Graph Visualization Network Payload
GET_FULL_GRAPH_NETWORK = """
MATCH (n)
OPTIONAL MATCH (n)-[r]->(m)
RETURN collect(DISTINCT {
  id: id(n),
  key: coalesce(n.id, toString(id(n))),
  label: coalesce(n.name, n.title, n.id),
  type: labels(n)[0]
}) as nodes,
collect(DISTINCT {
  source: coalesce(n.id, toString(id(n))),
  target: coalesce(m.id, toString(id(m))),
  relationship: type(r)
}) as relationships
"""

GET_ALL_JOBS = """
MATCH (j:Job)
OPTIONAL MATCH (c:Company)-[:POSTED]->(j)
OPTIONAL MATCH (j)-[:REQUIRES]->(s:Skill)
RETURN 
    j.id AS id, 
    j.title AS title, 
    coalesce(c.name, 'Independent') AS company,
    j.location AS location,
    j.salary AS salary,
    collect(DISTINCT s.name) AS required_skills
"""

GET_ALL_COMPANIES = """
MATCH (c:Company)
OPTIONAL MATCH (c)-[:POSTED]->(j:Job)
RETURN 
    c.id AS id, 
    c.name AS name, 
    coalesce(c.industry, 'Technology') AS industry,
    count(j) AS open_roles_count
"""

GET_ALL_SKILLS = """
MATCH (s:Skill)
RETURN 
    s.id AS id, 
    s.name AS name
"""