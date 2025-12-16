// Quiz Questions Array 
const quizQuestions = [
    {
        question: "Who was the first Sikh ruler of Punjab (after the Sikh Confederacy) ?",
        answer: "Maharaja Ranjit Singh ji"
    },
    {
        question: "Which festival is known as the festival of lights ?",
        answer: "diwali"
    },
    {
        question: "How many states are there in India ?",
        answer: "28"
    },
    {
        question: "Which is the national animal of India ?",
        answer: "tiger"
    },
    {
        question: "Which is the national bird of India ?",
        answer: "peacock"
    },
    {
        question: "Which is the national flower of India ?",
        answer:"lotus"
    },
    {
        question: "Who is the President of Inidia (as of 2025) ?",
        answer: "Droupadi Murmu"
    },
    {
        question: "Which animal is called the Ship of the Desert ?",
        answer: "camel"
    },
    {
        question: "Which is the smallest state in India ?",
        answer: "Goa"
    },
    {
        question: "What does a doctor use to listen to our airplane ?",
        answer: "pilot"
    }

];

function runQuiz() {
    let score = 0; 
    const totalQuestions = quizQuestions.length;

    for (let i = 0; i < totalQuestions; i++) {
        const currentQuizItem = quizQuestions[i];

        const userAnswer = prompt(currentQuizItem.question);

        if (userAnswer === null) {
            alert("Quiz interrupted. Exiting game.");
            return;
        }

        
        const normalizedUserAnswer = userAnswer.toLowerCase().trim();
        
        
        const acceptedAnswers = currentQuizItem.answer;

       
        if (acceptedAnswers.includes(normalizedUserAnswer)) {
            alert("Correct!");
            score++;
        } else {
        
            alert(`Wrong! A correct answer was: ${acceptedAnswers[0]}`);
        }
    }

    alert(`Quiz Over! Your final score is ${score} out of ${totalQuestions}.`);
}

function startGame() {
    let playAgain = true;

    while (playAgain) {
        runQuiz();

        playAgain = confirm("Do you want to play the Prompt Quizzer again?");
    }

    alert("Thanks for playing! Goodbye.");
}

startGame();