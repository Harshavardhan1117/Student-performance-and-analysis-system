document.addEventListener('DOMContentLoaded', function() {
    // Analysis functionality
    document.getElementById('analyze-btn').addEventListener('click', analyzeMarks);
});

async function analyzeMarks() {
    const name = document.getElementById('student-name').value.trim() || 'Student';
    const maths = parseFloat(document.getElementById('maths').value) || 0;
    const physics = parseFloat(document.getElementById('physics').value) || 0;
    const chemistry = parseFloat(document.getElementById('chemistry').value) || 0;
    const english = parseFloat(document.getElementById('english').value) || 0;

    if (maths === 0 && physics === 0 && chemistry === 0 && english === 0) {
        alert('Please enter at least one mark');
        return;
    }

    try {
        const response = await fetch('/api/analyze', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                name: name,
                maths: maths,
                physics: physics,
                chemistry: chemistry,
                english: english
            })
        });

        const analysis = await response.json();
        displayAnalysis(analysis);

    } catch (error) {
        console.error('Error analyzing marks:', error);
        alert('Error analyzing marks. Please try again.');
    }
}

function displayAnalysis(analysis) {
    // Show results section
    document.getElementById('results').style.display = 'block';

    // Update student name
    document.getElementById('student-result-name').textContent = `Analysis for: ${analysis.name}`;

    // Update result cards
    document.getElementById('total-marks').textContent = analysis.total_marks;
    document.getElementById('percentage').textContent = analysis.percentage + '%';

    // Create analysis chart
    createAnalysisChart(analysis);

    // Update lacking areas list
    const lackingList = document.getElementById('lacking-list');
    lackingList.innerHTML = '';
    analysis.lacking_areas.forEach(area => {
        const li = document.createElement('li');
        if (area.subject === "No lacking areas") {
            li.className = 'strong'; // Green for success message
            li.textContent = area.score; // Show "All subjects passed!"
        } else {
            li.className = 'lacking';
            li.textContent = `${area.subject}: ${area.score}`;
        }
        lackingList.appendChild(li);
    });

    // Update strong areas list
    const strongList = document.getElementById('strong-list');
    strongList.innerHTML = '';
    analysis.strong_areas.forEach(area => {
        const li = document.createElement('li');
        li.className = 'strong';
        li.textContent = `${area.subject}: ${area.score}`;
        strongList.appendChild(li);
    });

    // Update status message
    const statusDiv = document.getElementById('status-message');
    if (analysis.status_message) {
        statusDiv.textContent = analysis.status_message;
        statusDiv.className = 'status-message failed';
        statusDiv.style.display = 'block';
    } else {
        statusDiv.style.display = 'none';
    }
}

function createAnalysisChart(analysis) {
    const canvas = document.getElementById('analysisChart');
    const ctx = canvas.getContext('2d');
    
    // Destroy existing chart if it exists
    if (window.analysisChart && typeof window.analysisChart.destroy === 'function') {
        window.analysisChart.destroy();
    }

    // Clear the canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const subjects = Object.keys(analysis.marks);
    const scores = Object.values(analysis.marks);
    
    // Create array of subject-score pairs for sorting
    const subjectScorePairs = subjects.map((subject, index) => ({
        subject: subject,
        score: scores[index],
        index: index
    }));
    
    // Sort by score descending to find highest, second, third
    const sortedPairs = [...subjectScorePairs].sort((a, b) => b.score - a.score);
    
    // Color coding logic:
    // - Red for scores < 60 (lacking)
    // - Dark green for highest score
    // - Light green for second highest
    // - Blue for third highest
    const colors = subjectScorePairs.map(pair => {
        if (pair.score < 60) {
            return '#dc3545'; // Red for lacking
        } else {
            // Find position in sorted array
            const position = sortedPairs.findIndex(sorted => sorted.index === pair.index);
            switch (position) {
                case 0: return '#28a745'; // Dark green for highest
                case 1: return '#90EE90'; // Light green for second highest
                case 2: return '#007bff'; // Blue for third highest
                default: return '#6c757d'; // Gray for any additional subjects
            }
        }
    });

    window.analysisChart = new Chart(ctx, {
        type: 'pie',
        data: {
            labels: subjects,
            datasets: [{
                data: scores,
                backgroundColor: colors,
                borderColor: '#ffffff',
                borderWidth: 2
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        padding: 20,
                        usePointStyle: true,
                        font: {
                            size: 12
                        }
                    }
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            const score = context.parsed;
                            const percentage = ((score / 100) * 100).toFixed(1);
                            return `${context.label}: ${score} marks (${percentage}%)`;
                        }
                    }
                }
            },
            layout: {
                padding: {
                    top: 20,
                    bottom: 20,
                    left: 20,
                    right: 20
                }
            }
        }
    });
}