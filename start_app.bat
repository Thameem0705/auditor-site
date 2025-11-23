@echo off
echo Starting Backend...
start "Backend Server" cmd /k "cd backend && node server.js"

echo Starting Frontend...
start "Frontend Server" cmd /k "npm run dev"

echo Application started!
echo Frontend: http://localhost:5173
echo Backend: http://localhost:3001
