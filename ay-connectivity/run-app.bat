@echo off
echo Starting Ayurveda Full Stack Application...
echo.
echo 1. Setting up database (make sure PostgreSQL is running)
echo 2. Starting Spring Boot backend with embedded frontend
echo.

cd backend
echo Starting backend server...
mvn spring-boot:run

echo.
echo Application started!
echo Frontend: http://localhost:8080
echo Admin: http://localhost:8080/admin/login.html
echo API: http://localhost:8080/api
pause