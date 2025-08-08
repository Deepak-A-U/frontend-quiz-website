const questionText = document.getElementById("question-text");
const answerOptions = document.getElementById("answer-options");
const submitButton = document.getElementById("submit-btn");
const nextButton = document.getElementById('next-btn');
const feedbackText = document.getElementById("feedback-text");
const progressText = document.getElementById("progress-text");
const progressBarFull = document.getElementById("progress-bar-full");

let currentQuestionIndex = 0;
let score = 0;

const quizData = [
    {
        question: "What does the HTML acronym 'div' stand for?",
        options: ["Division", "Document", "Divider", "Detailed View"],
        correctAnswer: "Division"
    },
    {
        question: "Which CSS property is used to change the text color of an element?",
        options: ["font-color", "text-color", "color", "font-style"],
        correctAnswer: "color"
    },
    {
        question: "In JavaScript, which of these is NOT a primitive data type?",
        options: ["String", "Number", "Object", "Boolean"],
        correctAnswer: "Object"
    },
    {
        question: "Which HTML tag is used to define an unordered list?",
        options: ["<ol>", "<li>", "<list>", "<ul>"],
        correctAnswer: "<ul>"
    },
    {
        question: "What is the correct CSS syntax for making all <p> elements bold?",
        options: ["p {font-weight: bold;}", "p {text-style: bold;}", "<p style='font-weight: bold;'>", "p {style: bold;}"],
        correctAnswer: "p {font-weight: bold;}"
    },
    {
        question: "How do you call a function named 'myFunction' in JavaScript?",
        options: ["call function myFunction()", "myFunction()", "call myFunction", "exec myFunction()"],
        correctAnswer: "myFunction()"
    },
    {
        question: "Which HTML attribute specifies an alternate text for an image, if the image cannot be displayed?",
        options: ["title", "src", "alt", "longdesc"],
        correctAnswer: "alt"
    },
    {
        question: "How do you select an element with id 'demo' in CSS?",
        options: [".demo", "demo", "#demo", "*demo"],
        correctAnswer: "#demo"
    },
    {
        question: "How do you write a single-line comment in JavaScript?",
        options: ["<!-- This is a comment -->", "/* This is a comment */", "// This is a comment", "'' This is a comment"],
        correctAnswer: "// This is a comment"
    },
    {
        question: "What does CSS stand for?",
        options: ["Creative Style Sheets", "Cascading Style Sheets", "Computer Style Sheets", "Colorful Style Sheets"],
        correctAnswer: "Cascading Style Sheets"
    }
];

function loadQuiz(){
    feedbackText.textContent = '';
    const currentQuestionData = quizData[currentQuestionIndex];

    progressText.textContent = `Question ${currentQuestionIndex + 1} of ${quizData.length}`;
    progressBarFull.style.width = `${((currentQuestionIndex + 1) / quizData.length) * 100}%`;

    questionText.textContent = currentQuestionData.question;
    answerOptions.innerHTML = '';

    // NEW, SAFER CODE
    currentQuestionData.options.forEach((option, index) => {
        const optionElement = document.createElement('li');
        const uniqueId = `option${index}`;

        // Create the radio button
        const radioBtn = document.createElement('input');
        radioBtn.type = 'radio';
        radioBtn.name = 'answer';
        radioBtn.value = option;
        radioBtn.id = uniqueId;
        radioBtn.className = 'radio-btn';

        // Create the label
        const label = document.createElement('label');
        label.htmlFor = uniqueId;
        label.className = 'answer-label';
        label.textContent = option; // This is the key change!

        // Add the new elements to the list item
        optionElement.appendChild(radioBtn);
        optionElement.appendChild(label);

        // Add the list item to the options list
        answerOptions.appendChild(optionElement);
    });
}

submitButton.addEventListener('click', () => {
    const selectedAnswerInput = document.querySelector('input[name="answer"]:checked');
    if (!selectedAnswerInput) {
        feedbackText.textContent = "Please select an answer!";
        feedbackText.style.color = "#E879F9"; // A gentle warning color
        return;
    }

    const userAnswer = selectedAnswerInput.value;
    const correctAnswer = quizData[currentQuestionIndex].correctAnswer;

    if (userAnswer === correctAnswer) {
        feedbackText.textContent = "Correct!";
        feedbackText.style.color = "#34D399"; // Green for correct
        score++;
    } else {
        feedbackText.textContent = `Wrong! The correct answer was: ${correctAnswer}`;
        feedbackText.style.color = "#F87171"; // Red for wrong
    }

    submitButton.style.display = 'none';
    nextButton.style.display = 'inline-block';
});

nextButton.addEventListener('click', () => {
    currentQuestionIndex++;
    if (currentQuestionIndex < quizData.length) {
        loadQuiz();
        nextButton.style.display = 'none';
        submitButton.style.display = 'inline-block';
    } else {
        questionText.textContent = "Quiz Complete!";
        answerOptions.innerHTML = `<p class="final-score">You scored ${score} out of ${quizData.length}!</p>`;
        feedbackText.textContent = "Great job! Keep learning and building.";
        nextButton.style.display = 'none';
        submitButton.style.display = 'none';
        progressText.style.display = 'none';
        document.getElementById('progress-bar').style.display = 'none';
    }
});

loadQuiz();
