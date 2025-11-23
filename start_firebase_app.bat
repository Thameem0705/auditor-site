@echo off
echo Starting Auditor Site (Firebase Mode)...
echo Make sure you have updated src/firebase.js with your keys!

start "Auditor Site" cmd /k "npm run dev"

echo Frontend running at http://localhost:5173
