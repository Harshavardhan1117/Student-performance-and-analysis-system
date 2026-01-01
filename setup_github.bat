@echo off
echo Setting up GitHub repository for Student Performance Analysis Dashboard
echo.
echo Step 1: Create a new repository on GitHub.com
echo - Go to https://github.com/new
echo - Repository name: student-performance-analysis
echo - Make it public or private
echo - DO NOT initialize with README, .gitignore, or license
echo.
echo Step 2: After creating the repo, copy the repository URL
echo It will look like: https://github.com/yourusername/student-performance-analysis.git
echo.
echo Step 3: Run the following commands (replace YOUR_REPO_URL with the actual URL):
echo.
echo git remote add origin YOUR_REPO_URL
echo git branch -M main
echo git push -u origin main
echo.
echo Press any key to continue with the setup...
pause >nul

echo.
echo Now enter your GitHub repository URL:
set /p repo_url="Repository URL: "

if "%repo_url%"=="" (
    echo No URL provided. Exiting.
    pause
    exit /b 1
)

echo Setting up remote origin...
git remote add origin %repo_url%

echo Switching to main branch...
git branch -M main

echo Pushing to GitHub...
git push -u origin main

if %errorlevel% equ 0 (
    echo.
    echo SUCCESS! Your app is now on GitHub.
    echo You can now deploy it to Railway, Render, or any other platform.
    echo.
    echo Deployment instructions are in README.md
) else (
    echo.
    echo ERROR: Failed to push to GitHub. Please check your repository URL and try again.
)

echo.
pause