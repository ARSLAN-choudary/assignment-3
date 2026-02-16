const quizData = [
  {
    question: "What is 2 + 2?",
    options: ["3", "4", "5", "6"],
    correct: 1
  },
  {
    question: "Which language runs in browser?",
    options: ["Python", "Java", "C++", "JavaScript"],
    correct: 3
  },
  {
    question: "What does HTML stand for?",
    options: [
      "Hyper Trainer Marking Language",
      "Hyper Text Markup Language",
      "High Text Machine Language",
      "None of these"
    ],
    correct: 1
  }
];

let currentIndex = 0;
let score = 0;

const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const feedbackEl = document.getElementById("feedback");
const nextBtn = document.getElementById("nextBtn");

// Load Question
function loadQuestion() {
  const currentQuestion = quizData[currentIndex];
  questionEl.innerText = currentQuestion.question;
  optionsEl.innerHTML = "";
  feedbackEl.innerText = "";
  nextBtn.disabled = true;

  currentQuestion.options.forEach((option, index) => {
    const div = document.createElement("div");
    div.innerText = option;
    div.classList.add("option");

    div.addEventListener("click", () => checkAnswer(index));
    optionsEl.appendChild(div);
  });
}

// Check Answer
function checkAnswer(selectedIndex) {
  const correctIndex = quizData[currentIndex].correct;
  const allOptions = document.querySelectorAll(".option");

  allOptions.forEach(option => option.style.pointerEvents = "none");

  if (selectedIndex === correctIndex) {
    score++;
    feedbackEl.innerText = "Correct!";
    allOptions[selectedIndex].classList.add("correct");
  } else {
    feedbackEl.innerText = "Wrong!";
    allOptions[selectedIndex].classList.add("wrong");
    allOptions[correctIndex].classList.add("correct");
  }

  nextBtn.disabled = false;
  console.log("Score:", score);
}

// Next Question
nextBtn.addEventListener("click", () => {
  currentIndex++;

  if (currentIndex < quizData.length) {
    loadQuestion();
  } else {
    showResult();
  }
});

// Show Final Result
function showResult() {
  const percentage = Math.round((score / quizData.length) * 100);

  questionEl.innerText = "Quiz Finished!";
  optionsEl.innerHTML = `
    <p>Total Score: ${score} / ${quizData.length}</p>
    <p>Percentage: ${percentage}%</p>
  `;
  feedbackEl.innerText = "";

  nextBtn.innerText = "Restart Quiz";
  nextBtn.disabled = false;

  nextBtn.onclick = restartQuiz;
}

// Restart Quiz
function restartQuiz() {
  currentIndex = 0;
  score = 0;
  nextBtn.innerText = "Next Question";
  loadQuestion();
}

// Start Quiz
loadQuestion();