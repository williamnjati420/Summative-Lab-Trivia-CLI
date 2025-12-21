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

let questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons");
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
    resetState();
    let questionNo = currentQuestionIndex + 1;
    let currentQuestion = questions[currentQuestionIndex];
    questionElement.innerHTML = questionNo + "." + currentQuestion.question;

    currentQuestion.answers.forEach(answer => {
        const button = document.createElement("button");
        console.log (button);
        button.innerHTML = answer.text;
        button.classList.add("btn");
        answerButtons.appendChild(button);
        if(answer.correct) {
            button.dataset.correct = answer.correct;
        }

        button.addEventListener("click", selectAnswer);
    })
}

function resetState() {
    // nextButton.style.display = "none";
    while(answerButtons.firstChild) {
        answerButtons.removeChild(answerButtons.firstChild)}
}

function selectAnswer(e) {
    const selectedBtn = e.target;
    const isCorrect = selectedBtn.dataset.correct === "true";
    if (isCorrect){
        selectedBtn.classList.add("correct");
        score++;
    }
    else {
        selectedBtn.classList.add("incorrect");
    }

    Array.from(answerButtons.children).forEach(button => {
        if(button.dataset.correct === true) {
            button.classList.add("correct");
        }
        button.disabled = true;
    })
 }

nextButton.addEventListener("click", () => {
    if(currentQuestionIndex < questions.length) {
        handleNextButton();
    }
    else {
        startQuiz ();
    }
} )

function handleNextButton() {
    currentQuestionIndex ++;
    if (currentQuestionIndex < questions.length){
        showQuestion();
    }
    else {
        showScore();
    }
} 

function showScore () {
    resetState();
    questionElement.innerHTML = `You scored ${score} out of ${questions.length}!`
    nextButton.innerHTML = `Play again!`
    nextButton.style.display = "block";
}


startQuiz();
