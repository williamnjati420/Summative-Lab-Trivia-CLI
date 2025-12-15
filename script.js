const questions = [
    {
        question: "How many days are there in a weak?",
        answers: [
            {text: "Seven", correct: false},
            {text: "Thirty", correct: false},
            {text: "None", correct: true},
            {text: "Fourteen", correct: false},
        ]
    },
        {
        question: "Which is the tallest mountain in Kenya?",
        answers: [
            {text: "Mt. Kenya", correct: true},
            {text: "Mt. Elgon", correct: false},
            {text: "Mt. Kilimanjaro", correct: false},
            {text: "Mt. Everest", correct: false},
        ]
    },
        {
        question: "Which is the most popular phone brand?",
        answers: [
            {text: "Samsung", correct: true},
            {text: "iPhone", correct: false},
            {text: "Bontel", correct: false},
            {text: "Infinix", correct: false},
        ]
    },
        {
        question: "Does God exist?",
        answers: [
            {text: "Yes", correct: false},
            {text: "No", correct: false},
            {text: "I don't know", correct: false},
            {text: "I prefer not to answer", correct: true},
        ]
    }
]; 

const questionElement = document.getElementById("question");
const answerButton = document.getElementById("answer-buttons");
const nextButton = document.getElementById("next-btn");

let currentQuestionIndex = 0;
let score = 0; 

function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    nextButton.innerHTML = "Next";
    showQuestion();
}

function showQuestion() {
    let currentQuestion = questions[currentQuestionIndex];
    let questionNo = currentQuestionIndex + 1;
    questionElement.innerHTML = questionNo + "." + currentQuestion.question;

    currentQuestion.answers.forEach(answer => {
        const button = document.createElement("button");
        console.log (button);
        button.innerHTML = answer.text;
        button.classList.add("btn");
        answerButton.appendChild(button)
    })
}

startQuiz();

 
