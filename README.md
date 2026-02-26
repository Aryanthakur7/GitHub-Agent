# 🚀 GitHub Agent — Autonomous CI/CD Healing Agent

An AI-powered DevOps Agent that automatically detects, fixes, and verifies CI/CD failures in GitHub repositories.

Built for **RIFT 2026 Hackathon — AI/ML Track**

---

## 🌐 Live Deployment

Frontend URL: (Add after deployment)

---

## 🎥 Demo Video

LinkedIn Demo Link: (Add after recording)

---

## 👥 Team Details

Team Name: GitHub Agent  
Team Leader: Aryan  

---

## 🧠 Problem Statement

Modern CI/CD pipelines fail frequently due to:
- Syntax errors
- Linting issues
- Import errors
- Logical bugs
- Type errors

This agent autonomously:
- Clones GitHub repositories
- Runs tests
- Detects failures
- Applies fixes
- Creates new branch
- Commits with `[AI-AGENT]` prefix
- Re-runs CI until passing

---

## 🏗 Architecture Overview

Frontend (React + Tailwind)
↓
FastAPI Backend
↓
Multi-Agent Fix Engine
↓
Git Operations (Branch + Commit)
↓
Test Runner (Python / Node)
↓
Results JSON
↓
Dashboard Visualization

(Architecture diagram will be added here)

---

## ⚙ Tech Stack

### Frontend
- React (Vite)
- Tailwind CSS
- Zustand
- Axios
- Recharts

### Backend
- FastAPI
- GitPython
- Pytest
- Node subprocess runner
- Multi-agent fixer logic

---

## 🧪 Supported Bug Types

- LINTING
- SYNTAX
- LOGIC
- IMPORT
- TYPE_ERROR
- INDENTATION

---

## 🚀 Installation

### Backend

```bash
cd backend
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
uvicorn main:app --port 8000