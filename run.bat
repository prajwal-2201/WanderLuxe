@echo off
title Trip Tour Booking System Launcher
echo =======================================================
echo     Starting Trip Tour Package Booking System...
echo =======================================================
echo.
echo Make sure you have entered your MySQL password in:
echo backend\src\main\resources\application.properties
echo.
echo Note: You must have Maven (mvn) and Node (npm) installed on Windows!
echo.
pause

:: Start the Spring Boot Backend in a new command prompt window
echo Starting Spring Boot Backend...
start "Backend API Server" cmd /k "cd backend && mvn spring-boot:run"

:: Wait a brief moment to let backend start up
timeout /t 5 /nobreak >nul

:: Start the React Vite Frontend in a new command prompt window
echo Starting React Frontend...
start "Frontend UI Server" cmd /k "cd frontend && npm install && npm run dev"

echo.
echo Both servers are launching in separate windows!
echo Once they load, open your browser and go to:
echo http://localhost:5173
echo.
pause
