// Quiz Game wrapped in IIFE (Immediately Invoked Function Expression)
const QuizGame = (function() {
    'use strict';
    
    // Questions stored in array of objects
    const questions = [
        {
            question: "What does IIFE stand for in JavaScript?",
            options: [
                "Immediately Invoked Function Expression",
                "Instantly Initialized Function Execution",
                "Internal Invoked Function Element",
                "Immediate Instance Function Expression"
            ],
            correctAnswer: 0
        },
        {
            question: "What is a callback function?",
            options: [
                "A function that calls itself",
                "A function passed as an argument to another function",
                "A function that returns another function",
                "A function that runs automatically"
            ],
            correctAnswer: 1
        },
        {
            question: "Which keyword is used to declare a block-scoped variable?",
            options: [
                "var",
                "function",
                "let",
                "const"
            ],
            correctAnswer: 2
        },
        {
            question: "What is a nested function?",
            options: [
                "A function inside an array",
                "A function defined inside another function",
                "A function with multiple parameters",
                "A function that returns an object"
            ],
            correctAnswer: 1
        },
        {
            question: "What does 'use strict' do in JavaScript?",
            options: [
                "Makes code run faster",
                "Enables strict mode for safer code",
                "Prevents all errors",
                "Compiles the code"
            ],
            correctAnswer: 1
        },
        {
            question: "What is closure in JavaScript?",
            options: [
                "A way to close the browser",
                "A function with access to its outer scope",
                "A method to end a program",
                "A type of loop"
            ],
            correctAnswer: 1
        },
        {
            question: "Which method is used to add an element to the end of an array?",
            options: [
                "shift()",
                "unshift()",
                "push()",
                "pop()"
            ],
            correctAnswer: 2
        },
        {
            question: "What is the purpose of the 'this' keyword?",
            options: [
                "To create a new variable",
                "To refer to the current object",
                "To declare a function",
                "To import modules"
            ],
            correctAnswer: 1
        }
    ];
    
    // Private variables
    let currentQuestionIndex = 0;
    let score = 0;
    let answered = false;
    
    // DOM elements
    const questionElement = document.getElementById('question');
    const optionsElement = document.getElementById('options');
    const nextButton = document.getElementById('next-btn');
    const scoreContainer = document.getElementById('score-container');
    const questionContainer = document.getElementById('question-container');
    const finalScoreElement = document.getElementById('final-score');
    const restartButton = document.getElementById('restart-btn');
    
    // Nested function to check answer (callback pattern)
    function checkAnswer(selectedIndex, correctIndex, callback) {
        const isCorrect = selectedIndex === correctIndex;
        
        // Execute callback with result
        if (callback && typeof callback === 'function') {
            callback(isCorrect);
        }
        
        return isCorrect;
    }
    
    // Nested function to update score
    function updateScore(isCorrect) {
        if (isCorrect) {
            score++;
        }
    }
    
    // Display current question
    function displayQuestion() {
        answered = false;
        const currentQuestion = questions[currentQuestionIndex];
        
        questionElement.textContent = `Question ${currentQuestionIndex + 1}: ${currentQuestion.question}`;
        optionsElement.innerHTML = '';
        
        // Create option buttons
        currentQuestion.options.forEach((option, index) => {
            const optionDiv = document.createElement('div');
            optionDiv.className = 'option';
            optionDiv.textContent = option;
            
            // Add click event with callback
            optionDiv.addEventListener('click', function() {
                if (!answered) {
                    handleAnswer(index, currentQuestion.correctAnswer, optionDiv);
                }
            });
            
            optionsElement.appendChild(optionDiv);
        });
        
        nextButton.style.display = 'none';
    }
    
    // Handle answer selection with callback
    function handleAnswer(selectedIndex, correctIndex, selectedElement) {
        answered = true;
        
        // Use checkAnswer with callback
        checkAnswer(selectedIndex, correctIndex, function(isCorrect) {
            // Callback function to handle the result
            updateScore(isCorrect);
            
            // Visual feedback
            const allOptions = document.querySelectorAll('.option');
            allOptions.forEach((option, index) => {
                option.classList.add('disabled');
                if (index === correctIndex) {
                    option.classList.add('correct');
                }
            });
            
            if (!isCorrect) {
                selectedElement.classList.add('incorrect');
            }
            
            nextButton.style.display = 'block';
        });
    }
    
    // Move to next question
    function nextQuestion() {
        currentQuestionIndex++;
        
        if (currentQuestionIndex < questions.length) {
            displayQuestion();
        } else {
            showResults();
        }
    }
    
    // Show final results
    function showResults() {
        questionContainer.style.display = 'none';
        nextButton.style.display = 'none';
        scoreContainer.style.display = 'block';
        
        const percentage = Math.round((score / questions.length) * 100);
        finalScoreElement.textContent = `You scored ${score} out of ${questions.length} (${percentage}%)`;
    }
    
    // Restart quiz
    function restartQuiz() {
        currentQuestionIndex = 0;
        score = 0;
        answered = false;
        
        questionContainer.style.display = 'block';
        scoreContainer.style.display = 'none';
        
        displayQuestion();
    }
    
    // Initialize quiz
    function init() {
        displayQuestion();
        
        // Event listeners
        nextButton.addEventListener('click', nextQuestion);
        restartButton.addEventListener('click', restartQuiz);
    }
    
    // Public API
    return {
        start: init
    };
    
})(); // IIFE ends here

// Start the quiz when page loads
document.addEventListener('DOMContentLoaded', function() {
    QuizGame.start();
});