import logging
from backend.app.db.database import db

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger("seed")

SEED_CYPHER = """
// 1. Create Constraints & Nodes (Idempotent MERGE)
MERGE (sk1:Skill {id: 'sk-python'}) ON CREATE SET sk1.name = 'Python', sk1.category = 'Backend', sk1.demand_score = 95
MERGE (sk2:Skill {id: 'sk-fastapi'}) ON CREATE SET sk2.name = 'FastAPI', sk2.category = 'Backend', sk2.demand_score = 88
MERGE (sk3:Skill {id: 'sk-neo4j'}) ON CREATE SET sk3.name = 'Neo4j / CognoDB', sk3.category = 'Database', sk3.demand_score = 92
MERGE (sk4:Skill {id: 'sk-react'}) ON CREATE SET sk4.name = 'React', sk4.category = 'Frontend', sk4.demand_score = 90
MERGE (sk5:Skill {id: 'sk-ts'}) ON CREATE SET sk5.name = 'TypeScript', sk5.category = 'Frontend', sk5.demand_score = 91
MERGE (sk6:Skill {id: 'sk-docker'}) ON CREATE SET sk6.name = 'Docker', sk6.category = 'DevOps', sk6.demand_score = 85
MERGE (sk7:Skill {id: 'sk-sysdesign'}) ON CREATE SET sk7.name = 'System Design', sk7.category = 'Architecture', sk7.demand_score = 94

MERGE (c1:Company {id: 'comp-wexa'}) ON CREATE SET c1.name = 'Wexa AI', c1.industry = 'Artificial Intelligence', c1.location = 'San Francisco, CA'
MERGE (c2:Company {id: 'comp-graphlabs'}) ON CREATE SET c2.name = 'GraphLabs Corp', c2.industry = 'Graph Analytics', c2.location = 'New York, NY'

MERGE (j1:Job {id: 'job-backend-graph'}) ON CREATE SET j1.title = 'Senior Graph Systems Engineer', j1.level = 'Senior', j1.min_salary = 140000, j1.max_salary = 180000
MERGE (j2:Job {id: 'job-fullstack'}) ON CREATE SET j2.title = 'Full Stack AI Engineer', j2.level = 'Mid-Senior', j2.min_salary = 120000, j2.max_salary = 160000

MERGE (st1:Student {id: 'st-alex'}) ON CREATE SET st1.name = 'Alex Chen', st1.email = 'alex.chen@ngit.edu.in', st1.degree = 'B.E. Computer Science Engineering', st1.graduation_year = 2026
MERGE (st2:Student {id: 'st-priya'}) ON CREATE SET st2.name = 'Priya Sharma', st2.email = 'priya.sharma@ngit.edu.in', st2.degree = 'B.Tech Data Science', st2.graduation_year = 2026

MERGE (cr1:Course {id: 'cr-graph-mastery'}) ON CREATE SET cr1.title = 'Graph Databases & Cypher Mastery', cr1.platform = 'CognoDB Academy', cr1.url = 'https://cognodb.com/courses/graph-mastery', cr1.duration_hours = 18, cr1.rating = 4.9
MERGE (cr2:Course {id: 'cr-system-design'}) ON CREATE SET cr2.title = 'Large Scale Distributed Systems', cr2.platform = 'Educative', cr2.url = 'https://educative.io/courses/system-design', cr2.duration_hours = 25, cr2.rating = 4.8

// 2. Establish Graph Relationships (Idempotent MERGE)
MERGE (j1)-[:OFFERED_BY]->(c1)
MERGE (j2)-[:OFFERED_BY]->(c2)

MERGE (j1)-[:REQUIRES_SKILL]->(sk1)
MERGE (j1)-[:REQUIRES_SKILL]->(sk2)
MERGE (j1)-[:REQUIRES_SKILL]->(sk3)
MERGE (j1)-[:REQUIRES_SKILL]->(sk7)

MERGE (j2)-[:REQUIRES_SKILL]->(sk1)
MERGE (j2)-[:REQUIRES_SKILL]->(sk4)
MERGE (j2)-[:REQUIRES_SKILL]->(sk5)
MERGE (j2)-[:REQUIRES_SKILL]->(sk6)

MERGE (st1)-[:HAS_SKILL {proficiency: 'Advanced'}]->(sk1)
MERGE (st1)-[:HAS_SKILL {proficiency: 'Advanced'}]->(sk2)
MERGE (st1)-[:HAS_SKILL {proficiency: 'Intermediate'}]->(sk4)
MERGE (st1)-[:HAS_SKILL {proficiency: 'Intermediate'}]->(sk5)

MERGE (st2)-[:HAS_SKILL {proficiency: 'Advanced'}]->(sk1)
MERGE (st2)-[:HAS_SKILL {proficiency: 'Expert'}]->(sk3)

MERGE (cr1)-[:TEACHES_SKILL]->(sk3)
MERGE (cr2)-[:TEACHES_SKILL]->(sk7)
"""

def seed_database():
    logger.info("Connecting to CognoDB instance...")
    db.connect()
    logger.info("Executing idempotent database seed Cypher query...")
    try:
        db.execute_write(SEED_CYPHER)
        logger.info("Successfully seeded CareerGraph Intelligence graph database!")
    except Exception as e:
        logger.error(f"Seeding failed: {str(e)}")
    finally:
        db.close()

if __name__ == "__main__":
    seed_database()