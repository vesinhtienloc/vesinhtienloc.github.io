@echo off
chcp 65001 >nul
cd /d "%~dp0"
echo Dang cap nhat website tu data\site-data.js ...
echo.
node build\build.js
if errorlevel 1 (
  echo.
  echo LOI: Kiem tra lai file data\site-data.js ^(thieu dau phay, dau nhay?^)
  echo Neu bao "node khong duoc nhan dien", hay cai Node.js tai https://nodejs.org
)
echo.
pause
