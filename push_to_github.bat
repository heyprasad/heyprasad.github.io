@echo off
cd /d "%~dp0"

set REPO_URL=https://github.com/heyprasad/heyprasad.github.io.git

echo Preparing to push updates to %REPO_URL%...
git remote set-url origin %REPO_URL%
git add .

set /p commit_msg="Enter commit message (or press enter for 'Auto-update'): "
if "%commit_msg%"=="" set commit_msg=Auto-update

git commit -m "%commit_msg%"
git push -u origin main

if %errorlevel% neq 0 (
    echo.
    echo ====================================
    echo Push failed! Check the error above.
    echo ====================================
    pause
    exit /b %errorlevel%
)

echo.
echo ====================================
echo Done! Live at https://heyprasad.github.io
echo ====================================
pause
