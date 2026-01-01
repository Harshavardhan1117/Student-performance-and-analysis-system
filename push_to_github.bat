@echo off
echo ========================================
echo PUSH TO GITHUB - Student Performance App
echo ========================================
echo.
echo Your repository URL should look like:
echo https://github.com/YOUR_USERNAME/student-performance-and-analysis-system.git
echo.
echo To get this URL:
echo 1. Go to your GitHub repository
echo 2. Click the green "Code" button
echo 3. Copy the HTTPS URL
echo.
set /p repo_url="Paste your repository URL here: "

if "%repo_url%"=="" (
    echo No URL provided. Exiting.
    pause
    exit /b 1
)

echo.
echo Adding remote origin...
git remote add origin %repo_url%

echo Switching to main branch...
git branch -M main

echo Pushing to GitHub...
git push -u origin main

if %errorlevel% equ 0 (
    echo.
    echo ========================================
    echo 🎉 SUCCESS! Your app is now on GitHub!
    echo ========================================
    echo.
    echo Next steps:
    echo 1. Go to https://railway.app
    echo 2. Sign up/Login
    echo 3. Click "New Project" → "Deploy from GitHub repo"
    echo 4. Select your "student-performance-and-analysis-system" repository
    echo 5. Railway will auto-deploy it!
    echo.
    echo You'll get a permanent URL like: https://your-app-name.up.railway.app
    echo.
) else (
    echo.
    echo ❌ ERROR: Failed to push to GitHub.
    echo Possible issues:
    echo - Wrong repository URL
    echo - Repository doesn't exist
    echo - Authentication issues
    echo.
    echo Try again or check your repository URL.
)

echo.
pause