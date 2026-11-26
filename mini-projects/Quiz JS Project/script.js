const questions = [
  {
    id: 1,
    question: "How often do you trust your decisions?",
    options: [
      "Almost never",
      "Rarely",
      "Sometimes",
      "Usually",
      "Almost always",
    ],
  },
  {
    id: 2,
    question: "How often do you complete tasks on time?",
    options: [
      "Almost never",
      "Rarely",
      "Sometimes",
      "Usually",
      "Almost always",
    ],
  },
  {
    id: 3,
    question: "How confident are you when facing new challenges?",
    options: [
      "Not confident",
      "Slightly confident",
      "Moderately confident",
      "Very confident",
      "Extremely confident",
    ],
  },
  {
    id: 4,
    question: "How often do you learn from your mistakes?",
    options: [
      "Almost never",
      "Rarely",
      "Sometimes",
      "Usually",
      "Almost always",
    ],
  },
  {
    id: 5,
    question: "How well do you manage your time?",
    options: ["Very poorly", "Poorly", "Average", "Well", "Very well"],
  },
  {
    id: 6,
    question: "How often do you set goals for yourself?",
    options: [
      "Almost never",
      "Rarely",
      "Sometimes",
      "Usually",
      "Almost always",
    ],
  },
  {
    id: 7,
    question: "How comfortable are you speaking in front of others?",
    options: [
      "Very uncomfortable",
      "Uncomfortable",
      "Neutral",
      "Comfortable",
      "Very comfortable",
    ],
  },
  {
    id: 8,
    question: "How often do you stay focused on your work?",
    options: [
      "Almost never",
      "Rarely",
      "Sometimes",
      "Usually",
      "Almost always",
    ],
  },
  {
    id: 9,
    question: "How well do you handle unexpected problems?",
    options: ["Very poorly", "Poorly", "Average", "Well", "Very well"],
  },
  {
    id: 10,
    question: "How often do you step outside your comfort zone?",
    options: [
      "Almost never",
      "Rarely",
      "Sometimes",
      "Usually",
      "Almost always",
    ],
  },
  {
    id: 11,
    question: "How well do you accept constructive feedback?",
    options: ["Very poorly", "Poorly", "Average", "Well", "Very well"],
  },
  {
    id: 12,
    question: "How often do you maintain a consistent routine?",
    options: [
      "Almost never",
      "Rarely",
      "Sometimes",
      "Usually",
      "Almost always",
    ],
  },
  {
    id: 13,
    question: "How confident are you about your abilities?",
    options: [
      "Not confident",
      "Slightly confident",
      "Moderately confident",
      "Very confident",
      "Extremely confident",
    ],
  },
  {
    id: 14,
    question: "How often do you help others without being asked?",
    options: [
      "Almost never",
      "Rarely",
      "Sometimes",
      "Usually",
      "Almost always",
    ],
  },
  {
    id: 15,
    question:
      "How well do you control your emotions during stressful situations?",
    options: ["Very poorly", "Poorly", "Average", "Well", "Very well"],
  },
  {
    id: 16,
    question: "How often do you read or learn something new?",
    options: [
      "Almost never",
      "Rarely",
      "Sometimes",
      "Usually",
      "Almost always",
    ],
  },
  {
    id: 17,
    question: "How comfortable are you making decisions independently?",
    options: [
      "Very uncomfortable",
      "Uncomfortable",
      "Neutral",
      "Comfortable",
      "Very comfortable",
    ],
  },
  {
    id: 18,
    question: "How often do you keep promises you make to yourself?",
    options: [
      "Almost never",
      "Rarely",
      "Sometimes",
      "Usually",
      "Almost always",
    ],
  },
  {
    id: 19,
    question: "How well do you adapt to changes?",
    options: ["Very poorly", "Poorly", "Average", "Well", "Very well"],
  },
  {
    id: 20,
    question: "How often do you reflect on your personal growth?",
    options: [
      "Almost never",
      "Rarely",
      "Sometimes",
      "Usually",
      "Almost always",
    ],
  },
  {
    id: 21,
    question: "How effectively do you communicate your thoughts?",
    options: ["Very poorly", "Poorly", "Average", "Well", "Very well"],
  },
  {
    id: 22,
    question: "How often do you take responsibility for your actions?",
    options: [
      "Almost never",
      "Rarely",
      "Sometimes",
      "Usually",
      "Almost always",
    ],
  },
  {
    id: 23,
    question: "How well do you balance work and personal life?",
    options: ["Very poorly", "Poorly", "Average", "Well", "Very well"],
  },
  {
    id: 24,
    question: "How often do you work towards improving your weaknesses?",
    options: [
      "Almost never",
      "Rarely",
      "Sometimes",
      "Usually",
      "Almost always",
    ],
  },
  {
    id: 25,
    question: "How satisfied are you with your personal growth?",
    options: [
      "Very dissatisfied",
      "Dissatisfied",
      "Neutral",
      "Satisfied",
      "Very satisfied",
    ],
  },
];

let userAnswers = {};

const questionNumber = document.querySelector(".quiz-number");
const progressBar = document.querySelector(".progress-bar");
const questionElement = document.querySelector(".question");
const optionsContainer = document.querySelector(".quiz-options");

let nextbtn = document.querySelector("#next-btn");
let prevbtn = document.querySelector("#prev-btn");

let resetBtn = document.querySelector(".btn");

let currentQuestionIndex = 0;

function displayQuestions() {
  const currentQuestion = questions[currentQuestionIndex];
  questionElement.textContent = currentQuestion.question;
  optionsContainer.innerHTML = "";
  currentQuestion.options.forEach((optionElement, index) => {
    let eachElement = document.createElement("label");
    eachElement.classList.add("option");

    let input = document.createElement("input");
    input.type = "radio";
    input.name = "answer";
    input.value = `${index + 1}`;

    input.addEventListener("change", () => {
      userAnswers[currentQuestionIndex] = input.value;
    });

    input.checked = userAnswers[currentQuestionIndex] === input.value;

    let answer = document.createElement("span");
    answer.textContent = `${optionElement}`;

    eachElement.appendChild(input);
    eachElement.appendChild(answer);
    optionsContainer.appendChild(eachElement);
  });

  questionNumber.textContent = `${currentQuestionIndex + 1}/${questions.length}`;
  progressBar.style.width = `${((currentQuestionIndex + 1) / questions.length) * 100}%`;
}
displayQuestions();

nextbtn.addEventListener("click", () => {
  if (currentQuestionIndex < questions.length - 1) {
    currentQuestionIndex += 1;
    questionNumber.textContent = `${currentQuestionIndex + 1}/${questions.length}`;

    displayQuestions();
  } else {
    alert("error");
  }
});

prevbtn.addEventListener("click", () => {
  if (currentQuestionIndex > 0) {
    currentQuestionIndex = currentQuestionIndex - 1;
    questionNumber.textContent = `${currentQuestionIndex + 1}/${questions.length}`;
    displayQuestions();
  } else {
    alert("error");
  }
});

resetBtn.addEventListener("click", () => {
  currentQuestionIndex = 0;
  for (let key in userAnswers) {
    delete userAnswers[key];
  }
  displayQuestions();
});
