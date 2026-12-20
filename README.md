# Campus Placement Portal

A complete MERN Stack Student Placement Portal with React, Vite, Express, MongoDB, JWT auth, and role-based dashboards for students, companies, and admins.

## Features
- Public landing, about, contact, login, and register pages
- Student dashboard, profile, job listings, job details, and applied jobs
- Company dashboard, profile, add job, and manage jobs
- Admin dashboard and management screens
- JWT-based authentication and role-based access

## Project Structure
- client: React + Vite frontend
- server: Node + Express + MongoDB backend

## Setup
### Backend
1. cd server
2. npm install
3. Copy .env.example to .env and update values if needed
4. npm run seed
5. npm run dev

### Frontend
1. cd client
2. npm install
3. npm run dev

## API Base URL
The frontend uses /api and expects the backend on port 5000.

## Deployment to Vercel
1. Build the frontend with `npm run build`
2. Deploy the client folder to Vercel
3. Set the Vercel environment variables if needed
4. Ensure the backend is deployed separately (for example on Render or Railway) and update the API base URL
