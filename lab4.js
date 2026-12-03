// Array of quiz questions and answers
const quizQuestions = [
  {
    question: "What is the capital of France?",
    answer: "paris"
  },
  {
    question: "Which planet is known as the Red Planet?",
    answer: "mars"
  },
  {
    question: "What is 5 + 7?",
    answer: "12"
  },
  {
    question: "Who is President of Russia?",
    answer: "vladimir putin"
  },
  {
    question: "Which language is used for web development?",
    answer: "javascript"
  }
];

// Function to run the quiz in the console
function runQuiz() {
  let score = 0;

  for (let i = 0; i < quizQuestions.length; i++) {
    let userInput = prompt(quizQuestions[i].question);

    if (userInput === null) {
      alert("Wrong! The correct answer is: " + quizQuestions[i].answer);
      continue;
    }

    let cleanedAnswer = userInput.toLowerCase().trim();
    let correctAnswer = quizQuestions[i].answer.toLowerCase().trim();

    if (cleanedAnswer === correctAnswer) {
      alert("Correct!");
      score++;
    } else {
      alert("Wrong! The correct answer is: " + quizQuestions[i].answer);
    }
  }

  alert("Quiz Over! Your final score is " + score + " out of " + quizQuestions.length);
}

// Start the quiz
runQuiz();