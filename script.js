const lessonsData = [
    {
        id: "intro",
        title: "Introduction to Development",
        description: "Learn the basics of programming. This is made specifically for Python, but will teach you about the differences with other programming languages. This is also meant for people who know a bit about Python, but have never really programmed.",
        questions: [
            {
                q: `
                The first thing you need to know is that the best thing about computers (or programming in general), is that the CPU does <i>exactly</i>
                what you tell it to do. The worst part about computers is that they do <i>exactly</i> what you tell them to do.
                `,
                options: ["Hyper Text Markup Language", "High Text Market Language", "Hyperlink and Text Management"],
                answer: 0
            },
        ],
    },
];

// App State
let currentLesson = null;
let currentQuestionIndex = 0;
let score = 0;

// DOM Elements
const app = document.getElementById('app');
const homeBtn = document.getElementById('home-btn');

// Initialize App
function init() {
    renderDashboard();
    homeBtn.addEventListener('click', renderDashboard);
}

// View 1: Dashboard / Lesson Selector
function renderDashboard() {
    currentLesson = null;
    homeBtn.classList.add('hidden');
    
    let html = `
        <h2>Select a Lesson</h2>
        <div class="grid">
    `;
    
    lessonsData.forEach(lesson => {
        html += `
            <div class="card">
                <h3>${lesson.title}</h3>
                <p>${lesson.description}</p>
                <button class="btn" onclick="startLesson('${lesson.id}')">Start Quiz</button>
            </div>
        `;
    });
    
    html += `</div>`;
    app.innerHTML = html;
}

// Transition into a lesson
window.startLesson = function(id) {
    currentLesson = lessonsData.find(l => l.id === id);
    currentQuestionIndex = 0;
    score = 0;
    homeBtn.classList.remove('hidden');
    renderQuestion();
};

// View 2: Active Quiz Question
function renderQuestion() {
    const quiz = currentLesson.questions;
    
    if (currentQuestionIndex >= quiz.length) {
        renderResults();
        return;
    }
    
    const currentQ = quiz[currentQuestionIndex];
    
    let html = `
        <div class="quiz-container">
            <small>Lesson: ${currentLesson.title} | Question ${currentQuestionIndex + 1} of ${quiz.length}</small>
            <h2>${currentQ.q}</h2>
            <div>
    `;
    
    currentQ.options.forEach((option, index) => {
        html += `
            <button class="btn option-btn" onclick="handleAnswer(${index})">${option}</button>
        `;
    });
    
    html += `
            </div>
        </div>
    `;
    
    app.innerHTML = html;
}

// Process user answer selection
window.handleAnswer = function(selectedIndex) {
    const currentQ = currentLesson.questions[currentQuestionIndex];
    if (selectedIndex === currentQ.answer) {
        score++;
    }
    
    currentQuestionIndex++;
    renderQuestion();
};

// View 3: Results screen
function renderResults() {
    const total = currentLesson.questions.length;
    app.innerHTML = `
        <div class="quiz-container" style="text-align: center;">
            <h2>Quiz Complete! 🎉</h2>
            <p>You scored <strong>${score}</strong> out of <strong>${total}</strong>.</p>
            <button class="btn" onclick="renderDashboard()">Back to Dashboard</button>
        </div>
    `;
}

// Boot up the SPA
init();