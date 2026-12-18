@echo off
rem Start Douban AI Customer Service (Liu Siyuan 24002120422)
rem 1) cd to project root (absolute path)
cd /d "d:\联想\高级网页设计\四级项目3"

rem 2) kill old process holding port 8325 (fix EADDRINUSE)
echo Checking port 8325 ...
for /f "tokens=5" %%p in ('netstat -ano ^| findstr ":8325" ^| findstr "LISTENING"') do (
    echo Killing old process PID=%%p ...
    taskkill /F /PID %%p >nul 2>&1
)

rem 3) start server
echo.
echo ========================================
echo   Starting Douban AI CS server ...
echo   Open browser: http://localhost:8325/
echo   (close this window to stop)
echo ========================================
echo.
node backend\server.js

pause