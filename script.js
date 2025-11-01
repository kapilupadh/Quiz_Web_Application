const OBJ_QUESTION = {
    "what is the capital of india": "delhi",
    "Which planet is known as the Red Planet": "Mars",
    "who wrote the Ramayana": "Valmiki",
    "what is the largest ocean on Earth": "Pacific",
    "what gas do plants release during photosynthesis": "Oxygen",
    "what metal is liquid at room tempreture": "Mercury",
    "which organ pumps blood in the human body": "Heart",
    "who is known as the Father of Computers": "Babbage",
    "what is the hardest natural substance on Earth": "Diamond",
    "How many bones does a human body have ": "206"
}
//getting the element 
let theButton = document.getElementById("start-button");
theButton.addEventListener("click", startGame);
let theScore = document.getElementById("score-value");
let theLosses = document.getElementById("losses-value");
let theQuestionTag = document.querySelector("#question-text"); //this text need to change to the question when submit button clicked .
let theInput = document.getElementById("answer-input"); //input box
let theSubmitButton = document.getElementById("submit-button");
theSubmitButton.addEventListener("click", checkAnswer);
let theFinalScore = document.getElementById("final-score");
let theFinalLosses = document.getElementById("final-losses");
let thePlayAgainButton = document.getElementById("play-again-button");
thePlayAgainButton.addEventListener("click", playAgain);
let theFeedback = document.getElementById("feedback-text");
// hide show screens 

let theShowScreen = document.getElementById("start-screen");
let theQuizScreen = document.getElementById("quiz-screen");

let theEndScreen = document.getElementById("end-screen");

let countPoints = 0;
let countLosses = 0;
let currentCorrectAnswer = "";

function startGame() {
    theShowScreen.classList.add("hidden");
    theQuizScreen.classList.remove("hidden");
    countPoints = 0;
    countLosses = 0;

    theScore.textContent = countPoints;
    theLosses.textContent = countLosses;


    //creates a new array of questions 
    allQuestions = Object.keys(OBJ_QUESTION);

    showNewQuestion();

}

function showNewQuestion() {
    if (allQuestions.length > 0) {
        let randomIndex = Math.floor(Math.random() * allQuestions.length);
        let randomQuestion = allQuestions[randomIndex];
        let correctAnswer = OBJ_QUESTION[randomQuestion];
        currentCorrectAnswer = correctAnswer;
        theQuestionTag.textContent = randomQuestion;
        allQuestions.splice(randomIndex, 1);
    } else {
        endGame();
    }
}

function endGame() {
    theQuizScreen.classList.add("hidden");
    theEndScreen.classList.remove("hidden");

    theFinalScore.textContent = countPoints;
    theFinalLosses.textContent = countLosses;
}
function checkAnswer() {
    let userAnswer = theInput.value;
    if (userAnswer.trim().toLowerCase() === currentCorrectAnswer.trim().toLowerCase()) {
        theFeedback.textContent = "Correct Answer .";
        countPoints++;
    } else {
        theFeedback.textContent = "Wrong Answer, Try again.";
        countLosses++;
    }
    theScore.textContent = countPoints;
    theLosses.textContent = countLosses;

    setTimeout(() => {
        theFeedback.textContent = "";
        theInput.value = "";
        if (allQuestions.length > 0) {
            showNewQuestion();
        } else {
            endGame();
        }
    }, 500);

}

function playAgain() {
    theEndScreen.classList.add("hidden");
    startGame();
}
