
var questions = [

    {
        question: "Which keyword is used to declare a variable in JavaScript?",
        options: ["var", "print", "style", "html"],
        answer: 0
    },

    {
        question: "Which symbol is used for single-line comments?",
        options: ["##", "//", "**", "<!--"],
        answer: 1
    },

    {
        question: "Which method displays an alert box?",
        options: ["display()", "show()", "alert()", "message()"],
        answer: 2
    },

    {
        question: "Which operator is used for addition?",
        options: ["-", "*", "/", "+"],
        answer: 3
    },

    {
        question: "Which keyword is used for a condition?",
        options: ["if", "for", "var", "function"],
        answer: 0
    },

    {
        question: "Which function is used to show output in the console?",
        options: ["alert()", "console.log()", "print()", "write()"],
        answer: 1
    },

    {
        question: "Which loop runs while a condition is true?",
        options: ["if", "switch", "while", "else"],
        answer: 2
    },

    {
        question: "Which symbol is used for strict equality?",
        options: ["=", "==", "!=", "==="],
        answer: 3
    },

    {
        question: "Which keyword is used to create a function?",
        options: ["function", "var", "return", "loop"],
        answer: 0
    },

    {
        question: "Which method selects an HTML element by its ID?",
        options: ["getElements()", "getElementById()", "queryID()", "selectId()"],
        answer: 1
    }

];

var currentQuestion = 0;
var score = 0;
var selected = false;

function showQuestion() {

    selected = false;

    document.getElementById("result").innerHTML = "";
    document.getElementById("nextBtn").style.display = "none";

    var q = questions[currentQuestion];

    document.getElementById("questionNumber").innerHTML =
        "Question " + (currentQuestion + 1) + " of 10";

    document.getElementById("question").innerHTML = q.question;

    var buttons = document.getElementsByClassName("option");

    for (var i = 0; i < buttons.length; i++) {

        buttons[i].innerHTML = q.options[i];
        buttons[i].disabled = false;
        buttons[i].style.backgroundColor = "#f1f5ff";

    }

}

function checkAnswer(index) {

    if (selected == true) {
        return;
    }

    selected = true;

    var correctAnswer = questions[currentQuestion].answer;
    var buttons = document.getElementsByClassName("option");

    if (index == correctAnswer) {

        score++;

        document.getElementById("result").innerHTML = "Correct Answer!";
        document.getElementById("result").style.color = "green";

    } else {

        document.getElementById("result").innerHTML = "Wrong Answer!";
        document.getElementById("result").style.color = "red";

    }

    buttons[correctAnswer].style.backgroundColor = "#b7edc5";

    for (var i = 0; i < buttons.length; i++) {
        buttons[i].disabled = true;
    }

    document.getElementById("nextBtn").style.display = "inline-block";

}

function nextQuestion() {

    currentQuestion++;

    if (currentQuestion < questions.length) {

        showQuestion();

    } else {

        document.getElementById("quiz").style.display = "none";
        document.getElementById("questionNumber").style.display = "none";

        document.getElementById("scoreBox").style.display = "block";

        var percentage = (score / questions.length) * 100;

        document.getElementById("score").innerHTML =
            "Your Score: " + score + " / 10";

        document.getElementById("percentage").innerHTML =
            "Percentage: " + percentage + "%";

    }

}

function restartQuiz() {

    currentQuestion = 0;
    score = 0;

    document.getElementById("quiz").style.display = "block";
    document.getElementById("scoreBox").style.display = "none";
    document.getElementById("questionNumber").style.display = "block";

    showQuestion();

}

showQuestion();
