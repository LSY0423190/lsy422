@echo off
chcp 65001 >nul
REM ============================================
REM  作者：刘思媛
REM  功能：一键停止古诗卡片数据服务（仅停 3004 端口的 node）
REM ============================================
setlocal

echo [1/2] 正在查找占用 3004 端口的进程 ...

REM --- 找监听 3004 端口的 PID（只针对本服务，不误杀其他 node） ---
set "lsy_pid="
for /f "tokens=5" %%a in ('netstat -ano ^| findstr ":3004" ^| findstr "LISTENING"') do set "lsy_pid=%%a"

if not defined lsy_pid (
  echo.
  echo [i] 没有发现正在运行的古诗数据服务（3004 端口空闲）。
  echo.
  pause
  exit /b 0
)

echo [2/2] 找到进程 PID=%lsy_pid%，正在停止 ...
taskkill /PID %lsy_pid% /F >nul 2>&1

REM --- 复查 ---
timeout /t 1 /nobreak >nul
netstat -ano | findstr ":3004" | findstr "LISTENING" >nul
if %errorlevel%==0 (
  echo [!] 停止失败，请手动关闭标题为 lsy-poems-server 的服务器窗口。
) else (
  echo.
  echo ============================================
  echo  古诗数据服务已停止 ✓（3004 端口已释放）
  echo ============================================
)
echo.
pause
endlocal
