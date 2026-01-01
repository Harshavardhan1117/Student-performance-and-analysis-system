# Quick Deployment Guide

## To make your app accessible 24/7:

### 1. Push to GitHub
Run the `setup_github.bat` file and follow the instructions to create a GitHub repository.

### 2. Deploy to Railway (Easiest - Free)
1. Go to https://railway.app
2. Sign up/Login
3. Click "New Project" → "Deploy from GitHub repo"
4. Select your repository
5. Railway will auto-deploy it
6. Get your URL: `https://your-app-name.up.railway.app`

### 3. Alternative: Deploy to Render (Free)
1. Go to https://render.com
2. Sign up/Login
3. "New +" → "Web Service"
4. Connect your GitHub repo
5. Settings:
   - Runtime: Python 3
   - Build: `pip install -r requirements.txt`
   - Start: `python app.py`
6. Deploy!

### Your app will be online 24/7 once deployed!