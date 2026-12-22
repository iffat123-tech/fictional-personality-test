/* =========================================
   THE CHARACTER TEST
   Main JavaScript File
========================================= */

/* =========================================
   1. CHARACTER DATABASE
========================================= */

/*
Each character has a personality profile.

The numbers range from 1 to 5.

1 = Low
3 = Medium
5 = High

The dimensions are:

social       = Introversion / Extroversion
night        = Morning person / Night person
thinking     = Instinctive / Analytical
expression   = Reserved / Expressive
humor        = Serious / Playful
independence = Group-oriented / Independent
guarded      = Open / Private
style        = Practical / Refined

These are initial creative estimates.
We can adjust them later.
*/

const characters = [
  {
    id: "zade",

    name: "Zade Meadows",

    book: "Haunting Adeline",

    title: "The intense and mysterious one",

    profile: {
      social: 2,
      night: 5,
      thinking: 3,
      expression: 1,
      humor: 2,
      independence: 5,
      guarded: 5,
      style: 3,
    },

    traits: ["Intense", "Private", "Independent", "Night owl", "Mysterious"],

    description:
      "You have an intense and private personality. " +
      "You value independence, prefer keeping your own space, " +
      "and tend to have a strong presence. " +
      "You are also more comfortable during the late hours " +
      "than the early morning.",

    explanation:
      "Your answers show a preference for independence, " +
      "privacy, and late-night energy. " +
      "These characteristics make Zade your closest " +
      "fictional personality match.",
  },

  {
    id: "warner",

    name: "Aaron Warner",

    book: "Shatter Me",

    title: "The intellectual observer",

    profile: {
      social: 1,
      night: 3,
      thinking: 5,
      expression: 1,
      humor: 2,
      independence: 5,
      guarded: 4,
      style: 5,
    },

    traits: [
      "Intellectual",
      "Observant",
      "Introverted",
      "Independent",
      "Sophisticated",
    ],

    description:
      "You are naturally observant and intellectually curious. " +
      "You appreciate meaningful conversations, value your " +
      "personal space, and prefer thinking things through " +
      "rather than making impulsive decisions. " +
      "You also appreciate elegance and attention to detail.",

    explanation:
      "Your answers indicate analytical thinking, " +
      "introversion, independence, and a preference " +
      "for sophistication. Aaron Warner is your closest match.",
  },

  {
    id: "kenji",

    name: "Kenji Kishimoto",

    book: "Shatter Me",

    title: "The charismatic sunshine friend",

    profile: {
      social: 5,
      night: 3,
      thinking: 2,
      expression: 5,
      humor: 5,
      independence: 2,
      guarded: 1,
      style: 3,
    },

    traits: ["Extroverted", "Funny", "Expressive", "Social", "Playful"],

    description:
      "You have an expressive and energetic personality. " +
      "You enjoy social interactions, appreciate humour, " +
      "and rarely miss an opportunity to make people laugh. " +
      "You bring a lively presence wherever you go.",

    explanation:
      "Your answers reveal strong social energy, " +
      "a playful sense of humour, and an expressive nature. " +
      "Kenji is your closest fictional personality match.",
  },

  {
    id: "cardan",

    name: "Cardan Greenbriar",

    book: "The Folk of the Air",

    title: "The witty and complicated one",

    profile: {
      social: 3,
      night: 4,
      thinking: 4,
      expression: 2,
      humor: 4,
      independence: 4,
      guarded: 4,
      style: 5,
    },

    traits: [
      "Witty",
      "Independent",
      "Sharp-minded",
      "Private",
      "Sophisticated",
    ],

    description:
      "You have a sharp and complicated personality. " +
      "You appreciate clever humour, value independence, " +
      "and don't necessarily reveal everything you think. " +
      "You have a particular appreciation for elegance " +
      "and individuality.",

    explanation:
      "Your answers suggest a combination of independence, " +
      "analytical thinking, private emotions, and playful wit. " +
      "Cardan is your closest match.",
  },

  {
    id: "jacks",

    name: "Jacks",

    book: "Once Upon a Broken Heart",

    title: "The enigmatic wildcard",

    profile: {
      social: 1,
      night: 5,
      thinking: 4,
      expression: 1,
      humor: 2,
      independence: 5,
      guarded: 5,
      style: 4,
    },

    traits: ["Mysterious", "Reserved", "Independent", "Observant", "Enigmatic"],

    description:
      "You are naturally reserved and independent. " +
      "You prefer observing rather than constantly expressing " +
      "yourself, and you have an unpredictable, mysterious " +
      "side to your personality. You value your own space.",

    explanation:
      "Your answers point towards independence, " +
      "a reserved personality, and a preference for privacy. " +
      "Jacks is your closest fictional personality match.",
  },
];

/* =========================================
   2. QUIZ QUESTIONS
========================================= */

/*
Each question measures one personality dimension.

Each answer has a value:

1 = One side of the personality scale
5 = The opposite side

JavaScript collects these values
to create an overall personality profile.
*/

const questions = [
  {
    question: "How would you describe your social personality?",

    dimension: "social",

    options: [
      {
        text: "Introverted and reserved",
        value: 1,
      },

      {
        text: "Extroverted and outgoing",
        value: 5,
      },
    ],
  },

  {
    question: "Are you more of a morning person or a night person?",

    dimension: "night",

    options: [
      {
        text: "Definitely a morning person",
        value: 1,
      },

      {
        text: "Definitely a night person",
        value: 5,
      },
    ],
  },

  {
    question: "How do you usually approach decisions?",

    dimension: "thinking",

    options: [
      {
        text: "I follow my instincts",
        value: 1,
      },

      {
        text: "I analyse things carefully",
        value: 5,
      },
    ],
  },

  {
    question: "How expressive are you?",

    dimension: "expression",

    options: [
      {
        text: "I keep most things to myself",
        value: 1,
      },

      {
        text: "I openly express myself",
        value: 5,
      },
    ],
  },

  {
    question: "What describes your sense of humour?",

    dimension: "humor",

    options: [
      {
        text: "Dry, sarcastic and subtle",
        value: 1,
      },

      {
        text: "Playful, funny and energetic",
        value: 5,
      },
    ],
  },

  {
    question: "How important is personal independence to you?",

    dimension: "independence",

    options: [
      {
        text: "I prefer doing things with others",
        value: 1,
      },

      {
        text: "I strongly value my independence",
        value: 5,
      },
    ],
  },

  {
    question: "How would you describe your emotional nature?",

    dimension: "guarded",

    options: [
      {
        text: "Open and expressive about my feelings",
        value: 1,
      },

      {
        text: "Private and selective about my feelings",
        value: 5,
      },
    ],
  },

  {
    question: "What matters more to you when it comes to style?",

    dimension: "style",

    options: [
      {
        text: "Comfort and practicality",
        value: 1,
      },

      {
        text: "Elegance and attention to detail",
        value: 5,
      },
    ],
  },

  {
    question: "How do you recharge your social energy?",

    dimension: "social",

    options: [
      {
        text: "By spending time alone",
        value: 1,
      },

      {
        text: "By spending time with people",
        value: 5,
      },
    ],
  },

  {
    question: "Which describes your thinking style better?",

    dimension: "thinking",

    options: [
      {
        text: "Spontaneous and instinctive",
        value: 1,
      },

      {
        text: "Logical and analytical",
        value: 5,
      },
    ],
  },

  {
    question: "How would people describe your personality?",

    dimension: "expression",

    options: [
      {
        text: "Quiet and observant",
        value: 1,
      },

      {
        text: "Expressive and talkative",
        value: 5,
      },
    ],
  },

  {
    question: "Which sounds more like you?",

    dimension: "humor",

    options: [
      {
        text: "Serious with occasional dry humour",
        value: 1,
      },

      {
        text: "Naturally playful and humorous",
        value: 5,
      },
    ],
  },
];

/* =========================================
   3. VARIABLES
========================================= */

let currentQuestion = 0;

let userAnswers = [];

/* =========================================
   4. GET HTML ELEMENTS
========================================= */

const welcomeScreen = document.getElementById("welcome-screen");

const quizScreen = document.getElementById("quiz-screen");

const loadingScreen = document.getElementById("loading-screen");

const resultScreen = document.getElementById("result-screen");

const startButton = document.getElementById("start-btn");

const backButton = document.getElementById("back-btn");

const restartButton = document.getElementById("restart-btn");

const questionText = document.getElementById("question-text");

const answerOptions = document.getElementById("answer-options");

const questionNumber = document.getElementById("question-number");

const progressPercentage = document.getElementById("progress-percentage");

const progressBar = document.getElementById("progress-bar");

/* =========================================
   5. SCREEN MANAGEMENT
========================================= */

function showScreen(screen) {
  welcomeScreen.classList.add("hidden");

  quizScreen.classList.add("hidden");

  loadingScreen.classList.add("hidden");

  resultScreen.classList.add("hidden");

  screen.classList.remove("hidden");
}

/* =========================================
   6. START THE QUIZ
========================================= */

function startQuiz() {
  currentQuestion = 0;

  userAnswers = [];

  showScreen(quizScreen);

  displayQuestion();
}

/* =========================================
   7. DISPLAY QUESTIONS
========================================= */

function displayQuestion() {
  const question = questions[currentQuestion];

  questionText.textContent = question.question;

  // Update question number

  questionNumber.textContent = `QUESTION ${String(currentQuestion + 1).padStart(2, "0")} / ${questions.length}`;

  // Update progress

  const progress = ((currentQuestion + 1) / questions.length) * 100;

  progressBar.style.width = progress + "%";

  progressPercentage.textContent = Math.round(progress) + "%";

  // Clear previous answers

  answerOptions.innerHTML = "";

  // Create answer buttons

  question.options.forEach((option, index) => {
    const button = document.createElement("button");

    button.classList.add("answer-btn");

    button.textContent = option.text;

    // Check if the user previously selected this answer

    if (
      userAnswers[currentQuestion] &&
      userAnswers[currentQuestion].value === option.value
    ) {
      button.classList.add("selected");
    }

    // Answer click event

    button.addEventListener("click", () => {
      selectAnswer(option);
    });

    answerOptions.appendChild(button);
  });

  // Disable previous button on first question

  backButton.disabled = currentQuestion === 0;
}

/* =========================================
   8. SELECT AN ANSWER
========================================= */

function selectAnswer(option) {
  const question = questions[currentQuestion];

  // Save the answer

  userAnswers[currentQuestion] = {
    dimension: question.dimension,

    value: option.value,
  };

  // Highlight selected answer

  const buttons = document.querySelectorAll(".answer-btn");

  buttons.forEach((button) => {
    button.classList.remove("selected");
  });

  const selectedButton = [...buttons].find(
    (button) => button.textContent === option.text,
  );

  if (selectedButton) {
    selectedButton.classList.add("selected");
  }

  // Move to next question

  setTimeout(() => {
    if (currentQuestion < questions.length - 1) {
      currentQuestion++;

      displayQuestion();
    } else {
      finishQuiz();
    }
  }, 200);
}

/* =========================================
   9. GO BACK TO PREVIOUS QUESTION
========================================= */

function goBack() {
  if (currentQuestion > 0) {
    currentQuestion--;

    displayQuestion();
  }
}

/* =========================================
   10. CREATE USER PERSONALITY PROFILE
========================================= */

function createPersonalityProfile() {
  const profile = {};

  // Collect all personality dimensions

  userAnswers.forEach((answer) => {
    const dimension = answer.dimension;

    if (!profile[dimension]) {
      profile[dimension] = [];
    }

    profile[dimension].push(answer.value);
  });

  // Calculate the average value for each dimension

  const averages = {};

  for (const dimension in profile) {
    const values = profile[dimension];

    const total = values.reduce((sum, value) => sum + value, 0);

    averages[dimension] = total / values.length;
  }

  return averages;
}

/* =========================================
   11. COMPARE USER WITH CHARACTERS
========================================= */

function calculateCharacterMatch(userProfile) {
  const results = [];

  characters.forEach((character) => {
    let totalDifference = 0;

    let dimensionsCompared = 0;

    // Compare every available personality dimension

    for (const dimension in userProfile) {
      const userValue = userProfile[dimension];

      const characterValue = character.profile[dimension];

      // Calculate the difference

      const difference = Math.abs(userValue - characterValue);

      totalDifference += difference;

      dimensionsCompared++;
    }

    // Calculate average difference

    const averageDifference = totalDifference / dimensionsCompared;

    // Convert difference into a compatibility percentage

    const compatibility = Math.round(100 - (averageDifference / 4) * 100);

    results.push({
      character: character,

      compatibility: compatibility,

      difference: averageDifference,
    });
  });

  // Sort characters from closest to furthest match

  results.sort((a, b) => {
    return a.difference - b.difference;
  });

  // Return exactly ONE character

  return results[0];
}

/* =========================================
   12. FINISH THE QUIZ
========================================= */

function finishQuiz() {
  showScreen(loadingScreen);

  // Analyse after a short transition

  setTimeout(() => {
    const userProfile = createPersonalityProfile();

    const finalMatch = calculateCharacterMatch(userProfile);

    displayResult(finalMatch);
  }, 1800);
}

/* =========================================
   13. DISPLAY FINAL RESULT
========================================= */

function displayResult(match) {
  const character = match.character;

  document.getElementById("character-name").textContent = character.name;

  document.getElementById("character-book").textContent = character.book;

  document.getElementById("character-title").textContent = character.title;

  document.getElementById("character-description").textContent =
    character.description;

  document.getElementById("character-explanation").textContent =
    character.explanation;

  // Display personality traits

  const traitsContainer = document.getElementById("character-traits");

  traitsContainer.innerHTML = "";

  character.traits.forEach((trait) => {
    const element = document.createElement("span");

    element.classList.add("trait");

    element.textContent = trait;

    traitsContainer.appendChild(element);
  });

  showScreen(resultScreen);
}

/* =========================================
   14. RESTART THE QUIZ
========================================= */

function restartQuiz() {
  currentQuestion = 0;

  userAnswers = [];

  showScreen(welcomeScreen);
}

/* =========================================
   15. BUTTON EVENT LISTENERS
========================================= */

startButton.addEventListener("click", startQuiz);

backButton.addEventListener("click", goBack);

restartButton.addEventListener("click", restartQuiz);
