@echo off
chcp 65001 >nul
REM ============================================
REM  作者：刘思媛
REM  功能：一键启动古诗卡片数据服务并打开页面
REM  流程：启动 Express(3004) -> 等待接口就绪 -> 打开 lsy_poems.html
REM ============================================
setlocal

REM --- 切到 db 文件夹（server.js 所在目录） ---
cd /d "%~dp0db"

echo [1/3] 正在启动古诗数据服务 http://localhost:3004/api/poems ...
REM 后台新窗口启动 node 服务器，关掉该窗口即停止服务
start "lsy-poems-server" node server.js

REM --- 等待接口就绪（最多等 10 秒） ---
echo [2/3] 等待数据接口就绪 ...
set /a lsy_wait=0
:waitloop
timeout /t 1 /nobreak >nul
powershell -NoProfile -Command "try { $r = Invoke-WebRequest -UseBasicParsing -Uri 'http://localhost:3004/api/poems' -TimeoutSec 1; if ($r.StatusCode -eq 200) { exit 0 } } catch { exit 1 }"
if %errorlevel%==0 goto ready
set /a lsy_wait+=1
if %lsy_wait% lss 10 goto waitloop

echo.
echo [!] 接口未就绪，可能是 node_modules 未安装。请先在 db 文件夹执行：npm install
echo.
pause
exit /b 1

:ready
echo [3/3] 数据服务已就绪，正在打开古诗卡片页面 ...
REM --- 用默认浏览器打开前端页面 ---
start "" "%~dp0lsy_poems.html"

echo.
echo ============================================
echo  古诗卡片已启动！
echo  - 数据服务窗口标题：lsy-poems-server
echo  - 关闭那个黑色服务器窗口即可停止服务
echo ============================================
echo.
endlocal
