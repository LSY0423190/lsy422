@echo off
rem 姓名：刘思媛 | 学号：24002120422 | 时间：2026-11-20 | 大模型：DeepSeek-V4.1-Flash
rem 说明：双击启动后端服务，自动定位到 backend 目录并执行 npm start

chcp 65001 >nul
title 刘思媛 - 高级网页设计后端服务

cd /d "%~dp0backend"

if errorlevel 1 (
  echo [错误] 未找到 backend 目录，请确认本文件位于项目根目录。
  pause
  exit /b 1
)

echo ========================================
echo  启动后端服务（http://localhost:8422）
echo ========================================

npm start

echo.
echo [提示] 服务已停止或启动失败，请查看上方日志。
pause
