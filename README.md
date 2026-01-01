# Student Mark Analysis Tool

A focused web application for analyzing individual student performance with intelligent pie chart visualization.

## Features

- **Student Mark Analysis**: Input marks and get instant analysis with pie chart showing lacking areas
- **Responsive Design**: Modern HTML/CSS interface

## Project Structure

```
student-mark-analysis/
├── app.py                 # Flask application
├── index.html            # Main HTML page
├── style.css             # CSS styling
├── dashboard.js          # JavaScript functionality
├── APP_URL.txt           # Direct link to open the app
├── requirements.txt      # Python dependencies
└── README.md            # This file
```

## Installation

1. Install Python dependencies:
   ```bash
   pip install -r requirements.txt
   ```

2. Run the Flask application:
   ```bash
   python app.py
   ```

3. Open your browser and navigate to `http://127.0.0.1:5000`
   (Or simply open the `APP_URL.txt` file and click the link)

## API Endpoints

- `GET /` - Main analysis page
- `POST /api/analyze` - Analyze input marks and return performance analysis

## How to Use

Enter marks for Maths, Physics, Chemistry, and English in the input fields and click "Analyze Marks" to get:

- **Total Marks**: Sum of all subject marks
- **Percentage**: Average percentage across all subjects
- **Performance Pie Chart**: Visual representation with smart coloring:
  - 🔴 **Red**: Subjects where marks are below 60 (lacking areas)
  - 🟢 **Dark Green**: Subject with highest marks
  - 🟢 **Light Green**: Subject with second highest marks
  - 🔵 **Blue**: Subject with third highest marks
- **Lacking Areas**: 
  - Shows subjects needing improvement (< 60 marks)
  - Displays "No lacking areas - All subjects passed!" if all scores ≥ 60
- **Strong Areas**: Subjects performing well (≥ 60 marks)
- **Status Message**: Shows "Student Failed" if all scores are below 60

## Deploy to Railway (Recommended for 24/7 Access)

### Option 1: Railway (Free tier available)
1. Go to [Railway.app](https://railway.app) and sign up/login
2. Click "New Project" → "Deploy from GitHub repo"
3. Connect your GitHub account and select this repository
4. Railway will automatically detect it's a Python app and deploy it
5. Once deployed, you'll get a URL like `https://your-app-name.up.railway.app`

### Option 2: Render (Free tier available)
1. Go to [Render.com](https://render.com) and sign up/login
2. Click "New +" → "Web Service"
3. Connect your GitHub repo
4. Configure:
   - Runtime: Python 3
   - Build Command: `pip install -r requirements.txt`
   - Start Command: `python app.py`
5. Click "Create Web Service"
6. You'll get a URL like `https://your-app-name.onrender.com`

### Option 3: Heroku
1. Install Heroku CLI
2. Login: `heroku login`
3. Create app: `heroku create your-app-name`
4. Deploy: `git push heroku main`
5. Open: `heroku open`