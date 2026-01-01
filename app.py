from flask import Flask, jsonify, request, send_from_directory

app = Flask(__name__)

@app.route('/')
def index():
    return send_from_directory('.', 'index.html')

@app.route('/style.css')
def serve_css():
    return send_from_directory('.', 'style.css')

@app.route('/dashboard.js')
def serve_js():
    return send_from_directory('.', 'dashboard.js')

@app.route('/api/analyze', methods=['POST'])
def analyze_marks():
    data = request.get_json()

    name = data.get('name', 'Student')
    maths = data.get('maths', 0)
    physics = data.get('physics', 0)
    chemistry = data.get('chemistry', 0)
    english = data.get('english', 0)

    marks = [maths, physics, chemistry, english]
    subjects = ['Maths', 'Physics', 'Chemistry', 'English']

    total = sum(marks)
    percentage = total / 4

    # Identify lacking areas (scores below 60)
    lacking_areas = []
    strong_areas = []

    for subject, mark in zip(subjects, marks):
        if mark < 60:
            lacking_areas.append({'subject': subject, 'score': mark})
        else:
            strong_areas.append({'subject': subject, 'score': mark})

    # Special case handling
    all_passed = all(mark >= 60 for mark in marks)
    all_failed = all(mark < 60 for mark in marks)
    
    status_message = ""
    if all_passed:
        lacking_areas = [{"subject": "No lacking areas", "score": "All subjects passed!"}]
    elif all_failed:
        status_message = "Student Failed"

    analysis = {
        'name': name,
        'total_marks': total,
        'percentage': round(percentage, 2),
        'lacking_areas': lacking_areas,
        'strong_areas': strong_areas,
        'marks': dict(zip(subjects, marks)),
        'status_message': status_message
    }

    return jsonify(analysis)

if __name__ == '__main__':
    import os
    port = int(os.environ.get('PORT', 5000))
    app.run(host='0.0.0.0', port=port)