
var questions = [
    {
        question: "What does HTML stand for?",
        options: [
            "Hyper Text Markup Language",
            "High Text Machine Language",
            "Hyper Tool Multi Language",
            "Home Text Markup Language"
        ],
        answer: 0
    },

    {
        question: "Which language is used for styling websites?",
        options: [
            "HTML",
            "CSS",
            "JavaScript",
            "Python"
        ],
        answer: 1
    },

    {
        question: "Which keyword is used to declare a variable?",
        options: [
            "print",
            "style",
            "var",
            "color"
        ],
        answer: 2
    },

    {
        question: "Which symbol is used for comments in JavaScript?",
        options: [
            "//",
            "##",
            "<!--",
            "**"
        ],
        answer: 0
    },

    {
        question: "Which method displays a message in the console?",
        options: [
            "alert()",
            "console.log()",
            "document.write()",
            "prompt()"
        ],
        answer: 1
    }
];

var currentQuestion = 0;
var score = 0;
var answered = false;

var question = document.getElementById("question");
var options = document.getElementsByClassName("option");
var result = document.getElementById("result");
var nextBtn = document.getElementById("nextBtn");

function showQuestion() {

    answered = false;

    result.innerHTML = "";

    nextBtn.style.display = "none";

    question.innerHTML = questions[currentQuestion].question;

    document.getElementById("questionNumber").innerHTML =
        "Question " + (currentQuestion + 1) + " of " + questions.length;

    for (var i = 0; i < 4; i++) {
        options[i].innerHTML = questions[currentQuestion].options[i];
        options[i].disabled = false;
        options[i].style.background = "#393354";
    }
}

function checkAnswer(selected) {

    if (answered == true) {
        return;
    }

    answered = true;

    var correct = questions[currentQuestion].answer;

    if (selected == correct) {
        score++;
        result.innerHTML = "Correct Answer!";
        result.style.color = "#4ade80";
    } else {
        result.innerHTML = "Wrong Answer!";
        result.style.color = "#fb7185";
    }

    for (var i = 0; i < 4; i++) {

        options[i].disabled = true;

        if (i == correct) {
            options[i].style.background = "#15803d";
        } else if (i == selected) {
            options[i].style.background = "#be123c";
        }
    }

    nextBtn.style.display = "inline-block";
}

function nextQuestion() {

    currentQuestion++;

    if (currentQuestion < questions.length) {
        showQuestion();
    } else {

        question.innerHTML = "Quiz Completed!";

        document.getElementById("options").style.display = "none";

        document.getElementById("questionNumber").style.display = "none";

        result.innerHTML = "";

        nextBtn.style.display = "none";

        document.getElementById("score").innerHTML =
            "Your Score: " + score + " / " + questions.length;

    }
}

showQuestion();
