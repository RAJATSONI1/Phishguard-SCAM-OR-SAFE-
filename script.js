const scenarios = [
  {
    text: "Your bank emails asking for your password urgently.",
    answer: "Phishing",
    explanation: "Banks never ask for passwords via email."
  },
  {
    text: "Email from your school domain about exam schedule.",
    answer: "Safe",
    explanation: "Trusted domain and expected message."
  },
  {
    text: "You won a lottery you never entered. Click to claim.",
    answer: "Phishing",
    explanation: "Classic scam tactic."
  },
  {
    text: "Official company HR email for interview scheduling.",
    answer: "Safe",
    explanation: "Legitimate and expected communication."
  },
  {
    text: "Message saying your account will be blocked unless you click link.",
    answer: "Phishing",
    explanation: "Creates urgency to trick users."
  },
  {
    text: "Amazon email confirming your recent purchase.",
    answer: "Safe",
    explanation: "Normal transactional email."
  },
  {
    text: "Unknown sender asking for OTP to verify your account.",
    answer: "Phishing",
    explanation: "OTP should never be shared."
  },
  {
    text: "Google security alert about new login from your device.",
    answer: "Safe",
    explanation: "Valid alert if from official source."
  }
];

let current = 0;
let score = 0;

const scenarioEl = document.getElementById("scenario");
const feedbackEl = document.getElementById("feedback");
const scoreEl = document.getElementById("score");
const progressEl = document.getElementById("progress");

function loadScenario() {
  const s = scenarios[current];

  scenarioEl.textContent = s.text;
  feedbackEl.textContent = "";
  progressEl.textContent = `Scenario ${current + 1} of ${scenarios.length}`;

  document.getElementById("safeBtn").disabled = false;
  document.getElementById("phishBtn").disabled = false;
}

function checkAnswer(choice) {
  const correct = scenarios[current].answer;

  document.getElementById("safeBtn").disabled = true;
  document.getElementById("phishBtn").disabled = true;

  if (choice === correct) {
    score += 2;
    feedbackEl.textContent = "✅ Correct! " + scenarios[current].explanation;
    feedbackEl.className = "correct";
  } else {
    score -= 1;
    feedbackEl.textContent = "❌ Wrong! " + scenarios[current].explanation;
    feedbackEl.className = "wrong";
  }
}

document.getElementById("safeBtn").onclick = () => checkAnswer("Safe");
document.getElementById("phishBtn").onclick = () => checkAnswer("Phishing");

document.getElementById("nextBtn").onclick = () => {
  current++;

  if (current < scenarios.length) {
    loadScenario();
  } else {
    scenarioEl.textContent = "🧠 Simulation Complete";
    feedbackEl.textContent = "";
    progressEl.textContent = "";
    document.querySelector(".buttons").style.display = "none";
    document.getElementById("nextBtn").style.display = "none";

    scoreEl.textContent = `Final Score: ${score}/${scenarios.length * 2}`;
  }
};

loadScenario();