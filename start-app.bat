@echo off
echo Starting VITSPECT MERN Stack...

start "VITSPECT Backend" cmd /k "cd vitspect-mern\backend && npm run dev"
start "VITSPECT Frontend" cmd /k "cd vitspect-mern\frontend && npm run dev"

echo Servers starting...
echo Backend: http://localhost:5000
echo Frontend: http://localhost:5173
pause
