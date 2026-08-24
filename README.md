# CareerGraph Intelligence

CareerGraph Intelligence is a graph-based career exploration platform built with **FastAPI, React, TypeScript, Tailwind CSS, and CognoDB**.

The application models relationships between **Students, Skills, Jobs, Companies, and Courses** using a graph database. It helps users explore suitable career opportunities, identify missing skills for a job, and discover courses that can help develop those skills.

---

## 🎯 Problem Statement

Traditional job platforms usually treat students, skills, jobs, companies, and courses as separate records.

CareerGraph uses a graph structure to connect these entities and answer relationship-based questions such as:

* Which jobs match a student's current skills?
* Which skills are missing for a particular job?
* Which companies offer jobs requiring a particular skill?
* Which courses can help a student learn a missing skill?
* What other jobs are related to the student's existing skills?

---

## 💡 Why a Graph Database?

A graph database is a natural fit for CareerGraph because the main information in the application is based on **relationships**.

For example:

```text
Student
   │
   ├── HAS_SKILL ──> Skill
   │                    │
   │                    │ REQUIRED_BY
   │                    ▼
   │                   Job
   │                    │
   │                    │ POSTED_BY
   │                    ▼
   │                 Company
   │
   └── INTERESTED_IN ──> Job
```

A graph database makes multi-hop traversal straightforward. Instead of joining many relational tables, we can directly follow relationships such as:

```text
Student → Skill → Job → Company
```

This is useful for career matching, skill-gap analysis, and learning-path recommendations.

---

## 🏗️ System Architecture

```text
┌──────────────────────────────────────┐
│          React + TypeScript          │
│          Tailwind CSS + Vite         │
│              Frontend               │
└──────────────────┬───────────────────┘
                   │
                   │ HTTP / REST
                   ▼
┌──────────────────────────────────────┐
│              FastAPI                 │
│             Backend API              │
└──────────────────┬───────────────────┘
                   │
                   │ Official Neo4j Driver
                   │ Bolt / Bolt+s
                   ▼
┌──────────────────────────────────────┐
│              CognoDB                 │
│           Graph Database             │
│             openCypher               │
└──────────────────────────────────────┘
```

---

## ✨ Key Features

### 1. Career Matching

Find jobs based on the skills a student already has.

Example:

```text
Student Skills:
Python
React
SQL

        ↓

Matching Jobs:
Software Engineer Intern
Full Stack Developer Intern
Backend Developer Intern
```

The matching process uses graph relationships between students, skills, and jobs.

### 2. Skill Gap Analysis

For a selected student and job, the application compares:

```text
Student's Skills
       ↓
Required Job Skills
       ↓
Missing Skills
```

This helps identify which skills the student needs to develop.

### 3. Learning Pathway

Missing skills can be connected to courses through:

```text
Job
 ↓
REQUIRES
 ↓
Skill
 ↑
TEACHES_SKILL
 ↑
Course
```

This allows the application to recommend learning resources for missing skills.

### 4. Graph Explorer

The application provides a visual representation of nodes and relationships so users can explore the career graph.

### 5. Entity Management

The application provides views for:

* Students
* Skills
* Jobs
* Companies
* Courses

---

## 🧩 Graph Data Model

### Nodes

The application uses the following main node types:

```text
Student
Skill
Job
Company
Course
```

### Relationships

```text
Student ──HAS_SKILL──────> Skill

Student ──INTERESTED_IN──> Job

Job ──REQUIRES───────────> Skill

Job ──POSTED_BY──────────> Company

Company ──OFFERS─────────> Job

Course ──TEACHES_SKILL───> Skill

Skill ──RELATED_TO───────> Skill
```

### Example Graph

```text
                  ┌──────────────┐
                  │   Company    │
                  └──────┬───────┘
                         │
                     POSTED_BY
                         │
                         ▼
┌─────────┐          ┌─────────┐
│ Student │          │   Job   │
└────┬────┘          └────┬────┘
     │                    │
 HAS_SKILL             REQUIRES
     │                    │
     ▼                    ▼
┌─────────┐          ┌─────────┐
│  Skill  │◄─────────│  Skill  │
└────┬────┘ RELATED  └─────────┘
     │
 TEACHES_SKILL
     │
     ▼
┌─────────┐
│ Course  │
└─────────┘
```

---

## 🛠️ Tech Stack

| Area            | Technology                   |
| --------------- | ---------------------------- |
| Frontend        | React, TypeScript, Vite      |
| Styling         | Tailwind CSS                 |
| Backend         | Python, FastAPI              |
| Validation      | Pydantic                     |
| Database        | CognoDB                      |
| Query Language  | openCypher                   |
| Database Driver | Official Neo4j Python Driver |
| API Server      | Uvicorn                      |

---

## 📁 Project Structure

```text
careergraph/
│
├── backend/
│   ├── app/
│   │   ├── api/
│   │   │   └── routes.py
│   │   │
│   │   ├── core/
│   │   │   └── config.py
│   │   │
│   │   ├── db/
│   │   │   ├── database.py
│   │   │   └── cypher_queries.py
│   │   │
│   │   ├── models/
│   │   │   └── schemas.py
│   │   │
│   │   └── main.py
│   │
│   └── scripts/
│       └── seed.py
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── views/
│   │   ├── types/
│   │   ├── App.tsx
│   │   ├── main.tsx
│   │   └── index.css
│   │
│   ├── package.json
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   └── vite.config.ts
│
├── .env.example
├── .gitignore
└── README.md
```

> `.env` contains private database credentials and must **not** be committed to GitHub.

---

# ⚡ Quick Start

## Prerequisites

Install:

* Python 3.10+
* Node.js 18+
* npm 9+

You also need a CognoDB Cloud instance.

The assignment specifies that CognoDB provides a free instance and uses an official Neo4j driver through Bolt.

---

## 1. Clone the Repository

```bash
git clone <YOUR_GITHUB_REPOSITORY_URL>

cd careergraph
```

---

## 2. Backend Setup

Create a Python virtual environment:

```bash
python -m venv venv
```

### Windows

```bash
.\venv\Scripts\activate
```

### macOS / Linux

```bash
source venv/bin/activate
```

Install dependencies:

```bash
pip install fastapi uvicorn neo4j pydantic pydantic-settings python-dotenv
```

---

## 3. Configure Environment Variables

Create a `.env` file in the project root:

```env
PROJECT_NAME=CareerGraph Intelligence

COGNODB_URI=your_cognodb_bolt_uri
COGNODB_USERNAME=cognodb
COGNODB_PASSWORD=your_cognodb_password

FRONTEND_ORIGIN=http://localhost:5173
```

**Never commit `.env` to GitHub.**

Use `.env.example` for the required variable names:

```env
PROJECT_NAME=CareerGraph Intelligence
COGNODB_URI=
COGNODB_USERNAME=cognodb
COGNODB_PASSWORD=
FRONTEND_ORIGIN=http://localhost:5173
```

---

## 4. Create the CognoDB Database

1. Create an account on CognoDB Cloud.
2. Create a free database instance.
3. Copy the Bolt connection URI.
4. Save the generated password.
5. Add the credentials to your `.env` file.

The database password should be stored securely because the assignment states that the generated password is shown only once.

---

## 5. Seed the Database

Run:

```bash
python -m backend.scripts.seed
```

The seed script creates the initial graph data using parameterised Cypher queries.

Example entities include:

```text
Students
Skills
Jobs
Companies
Courses
```

---

## 6. Start the Backend

From the project root:

```bash
uvicorn backend.app.main:app --reload --port 8000
```

Backend:

```text
http://localhost:8000
```

FastAPI documentation:

```text
http://localhost:8000/docs
```

---

## 7. Start the Frontend

Open another terminal:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start Vite:

```bash
npm run dev
```

The frontend will normally run at:

```text
http://localhost:5173
```

---

# 📡 API Reference

| Method | Endpoint                                             | Description                 |
| ------ | ---------------------------------------------------- | --------------------------- |
| GET    | `/api/health`                                        | Check database connectivity |
| GET    | `/api/overview`                                      | Get graph overview          |
| GET    | `/api/students`                                      | List students               |
| GET    | `/api/students/{id}`                                 | Get a student               |
| GET    | `/api/students/{id}/recommendations`                 | Get recommended jobs        |
| GET    | `/api/students/{student_id}/jobs/{job_id}/skill-gap` | Analyse missing skills      |
| GET    | `/api/jobs`                                          | List jobs                   |
| GET    | `/api/companies`                                     | List companies              |
| GET    | `/api/skills`                                        | List skills                 |
| GET    | `/api/graph/network`                                 | Get graph network data      |

---

# 🔍 Important Graph Queries

## Find Jobs Requiring a Skill

```cypher
MATCH (job:Job)-[:REQUIRES]->(skill:Skill)
WHERE skill.name = $skill_name
RETURN job
```

The query uses a parameter instead of directly concatenating user input.

---

## Multi-Hop Career Matching

One of the main graph traversals is:

```text
Student
   ↓
HAS_SKILL
   ↓
Skill
   ↓
REQUIRES
   ↑
Job
   ↓
POSTED_BY
   ↓
Company
```

Example Cypher:

```cypher
MATCH (student:Student {id: $student_id})
      -[:HAS_SKILL]->(skill:Skill)
      <-[:REQUIRES]-(job:Job)
      -[:POSTED_BY]->(company:Company)
RETURN student, skill, job, company
```

This demonstrates a multi-hop graph traversal required by the assignment.

---

## Skill Gap Analysis

The application can identify required skills that a student does not currently have.

Conceptually:

```text
Student Skills
      ↓
Compare
      ↓
Job Required Skills
      ↓
Missing Skills
```

The graph can then be traversed from a missing skill to courses:

```text
Job
 ↓
REQUIRES
 ↓
Skill
 ↑
TEACHES_SKILL
 ↑
Course
```

---

# 🔐 Security & Configuration

Database credentials are loaded through environment variables.

Example:

```env
COGNODB_URI=...
COGNODB_USERNAME=...
COGNODB_PASSWORD=...
```

Sensitive values are not stored directly in source code.

`.gitignore` should include:

```text
.env
venv/
__pycache__/
node_modules/
dist/
```

---

# ⚠️ Error Handling

The application handles common failures such as:

* Database unavailable
* Invalid API requests
* Empty graph results
* Invalid student or job IDs
* Backend unavailable
* Frontend API errors

The UI provides appropriate loading, empty, and error states.

This is important because the assignment specifically asks for graceful handling when the database is unreachable and intentional UI/UX.

---

# 📊 Screenshots

Add screenshots of the completed application here.

### Dashboard

```text
[Add dashboard screenshot]
```

### Job Explorer

```text
[Add job explorer screenshot]
```

### Skill Gap Analysis

```text
[Add skill gap screenshot]
```

### Graph Explorer

```text
[Add graph visualization screenshot]
```

The assignment asks for screenshots of the UI in the README.

---

# 🚀 Live Demo

**Hosted Application:**

```text
<YOUR_DEPLOYED_APPLICATION_URL>
```

---

# 🎥 Demo Video

**Screen Recording:**

```text
<YOUR_SCREEN_RECORDING_URL>
```

The hosted application and short screen recording are mandatory deliverables for the assignment.

---

# 🧠 What This Project Demonstrates

CareerGraph demonstrates:

* Graph data modelling
* Multi-hop graph traversal
* Parameterised Cypher queries
* REST API development
* React frontend development
* CognoDB integration
* Skill-gap analysis
* Career recommendation
* Error handling
* Environment-based configuration
* Full-stack application architecture

---

# 📌 Future Improvements

Possible future improvements include:

* Authentication and user accounts
* More advanced job-ranking algorithms
* Personalised learning recommendations
* Larger career datasets
* Graph-based similarity scoring
* Advanced graph visualisation
* Resume-to-job skill extraction

---

# 📄 Assignment Requirements

This project was created for the **Wexa AI CognoDB Take-Home Assignment**.

The assignment requires:

* A working graph-backed application
* Thoughtful graph data modelling
* Realistic seed data
* Multi-hop Cypher queries
* Parameterised queries
* Functional web application
* Clean UI/UX
* Environment-based database configuration
* Error handling
* GitHub repository
* README documentation
* Hosted application
* Short screen recording

---

## 📬 Submission

Submit the GitHub repository URL and hosted demo link to:

```text
hr@wexa.ai
```

Use the required subject:

```text
CognoDB Assignment 2 – <Your Name>
```

The assignment specifies submission within 48 hours of receiving it.

## Backend Setup (Windows)

1. **Create and activate a virtual environment:**
   ```bash
   python -m venv venv
   venv\Scripts\activate
# 1. Seed Database
python -m backend.scripts.seed

# 2. Run Backend API
uvicorn backend.app.main:app --reload --port 8000

# 3. Run Frontend
cd frontend


npm run dev
