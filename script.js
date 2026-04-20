document.addEventListener('DOMContentLoaded', () => {
    
    /* =========================================
       Navigation & Scrolling
       ========================================= */
    const navbar = document.querySelector('.navbar');
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    
    // Scroll effect for navbar
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Mobile menu toggle
    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });

    // Close mobile menu when a link is clicked
    document.querySelectorAll('.nav-links li a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
        });
    });

    /* =========================================
       Prediction Form Logic (Mock ML Model)
       ========================================= */
    const predictionForm = document.getElementById('predictionForm');
    const resultCard = document.getElementById('resultCard');
    const resultStatus = document.getElementById('resultStatus');
    const resName = document.getElementById('resName');
    const resGrade = document.getElementById('resGrade');
    const aiSuggestion = document.getElementById('aiSuggestion');

    predictionForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // Get Input Values
        const name = document.getElementById('studentName').value;
        const attendance = parseFloat(document.getElementById('attendance').value);
        const studyHours = parseFloat(document.getElementById('studyHours').value);
        const prevMarks = parseFloat(document.getElementById('prevMarks').value);

        // Show Loading state
        resultCard.classList.remove('hidden');
        resultStatus.textContent = "Processing...";
        resultStatus.className = "status-badge";
        resName.textContent = name;
        resGrade.textContent = "-";
        aiSuggestion.innerHTML = "<i class='fa-solid fa-spinner fa-spin'></i> Running Random Forest Model...";

        // Simulate API call delay
        setTimeout(() => {
            // Mock Prediction Logic
            let predictedGrade = '';
            let statusClass = '';
            let suggestionText = '';

            // Simple mock algorithm based on inputs
            const score = (attendance * 0.4) + ((studyHours / 12) * 100 * 0.3) + (prevMarks * 0.3);

            if (score >= 80) {
                predictedGrade = 'Pass (Grade A)';
                statusClass = 'status-pass';
                resultStatus.textContent = 'Pass';
                suggestionText = `<strong>Excellent trajectory, ${name}!</strong> Keep maintaining your high attendance and steady study hours. Consider taking advanced courses.`;
            } else if (score >= 60) {
                predictedGrade = 'Pass (Grade B)';
                statusClass = 'status-pass';
                resultStatus.textContent = 'Pass';
                suggestionText = `<strong>Good job, ${name}.</strong> You are on track to pass. To improve to an A grade, try increasing your daily study hours by 1-2 hours.`;
            } else if (score >= 40) {
                predictedGrade = 'Pass (Grade C)';
                statusClass = 'status-warn';
                resultStatus.textContent = 'At Risk';
                suggestionText = `<strong>Warning, ${name}.</strong> You are passing but close to the margin. Focus on attending more classes and creating a stricter study schedule.`;
            } else {
                predictedGrade = 'Fail (Grade F)';
                statusClass = 'status-fail';
                resultStatus.textContent = 'Fail';
                suggestionText = `<strong>Critical Alert, ${name}.</strong> Current metrics indicate a high risk of failing. Please seek immediate assistance from tutors and drastically improve attendance.`;
            }

            // Update UI
            resultStatus.className = `status-badge ${statusClass}`;
            resGrade.textContent = predictedGrade;
            aiSuggestion.innerHTML = `<i class="fa-solid fa-robot"></i> ${suggestionText}`;

            // Scroll to result smoothly
            resultCard.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

        }, 1500); // 1.5s delay
    });

    /* =========================================
       Dashboard Charts (Chart.js)
       ========================================= */
    
    // Attendance vs Marks Chart (Line Chart)
    const ctxAttendance = document.getElementById('attendanceChart').getContext('2d');
    new Chart(ctxAttendance, {
        type: 'line',
        data: {
            labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4', 'Week 5', 'Week 6'],
            datasets: [
                {
                    label: 'Avg Attendance (%)',
                    data: [60, 65, 75, 80, 85, 90],
                    borderColor: '#2563eb',
                    backgroundColor: 'rgba(37, 99, 235, 0.1)',
                    tension: 0.4,
                    fill: true
                },
                {
                    label: 'Avg Marks (%)',
                    data: [55, 58, 65, 72, 78, 85],
                    borderColor: '#10b981',
                    backgroundColor: 'transparent',
                    tension: 0.4,
                    borderDash: [5, 5]
                }
            ]
        },
        options: {
            responsive: true,
            plugins: {
                legend: { position: 'bottom' }
            },
            scales: {
                y: { min: 0, max: 100 }
            }
        }
    });

    // Study Hours Impact (Bar Chart)
    const ctxStudy = document.getElementById('studyHoursChart').getContext('2d');
    new Chart(ctxStudy, {
        type: 'bar',
        data: {
            labels: ['< 2 hrs', '2-4 hrs', '4-6 hrs', '> 6 hrs'],
            datasets: [{
                label: 'Pass Rate (%)',
                data: [35, 65, 85, 95],
                backgroundColor: [
                    '#ef4444',
                    '#f59e0b',
                    '#3b82f6',
                    '#10b981'
                ],
                borderRadius: 5
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: { display: false }
            },
            scales: {
                y: { min: 0, max: 100 }
            }
        }
    });

});
