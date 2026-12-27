# Experiment 12 - MERN Student Management System

A Vite React frontend with Express/Mongoose backend. Supports listing, adding and deleting students, plus a Dockerfile for the backend.

## Run locally
1. Backend: `cd backend && npm install`, copy `.env.example` to `.env`, set `MONGODB_URI`, then `npm run dev`.
2. Frontend: in another terminal, `cd frontend && npm install`, create `.env` from `.env.example`, then `npm run dev`.
3. Open the Vite URL printed in the terminal.

## Docker backend
From `backend/`: `docker build -t mern-student-api .`, then run with `-p 5000:5000` and a runtime `MONGODB_URI`.

For Render, deploy backend and frontend as separate services or configure the frontend build and backend service separately. Set environment variables in the Render dashboard; do not commit secrets.
