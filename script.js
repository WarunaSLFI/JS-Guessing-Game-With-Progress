const guessForm = document.getElementById("guessForm");
const guessInput = document.getElementById("guessInput");
const attemptsEl = document.getElementById("attempts");
const statusEl = document.getElementById("status");
const messageEl = document.getElementById("message");
const resetBtn = document.getElementById("resetBtn");
const proximityBar = document.getElementById("proximityBar");
const card = document.querySelector(".card");

let secretNumber = 0;
let attempts = 0;
let solved = false;

const setMessage = (text, tone = "") => {
  messageEl.className = "message";
  if (tone) messageEl.classList.add(tone);
  messageEl.textContent = text;
  messageEl.classList.remove("pulse");
  void messageEl.offsetWidth;
  messageEl.classList.add("pulse");
};

const startNewGame = () => {
  secretNumber = Math.floor(Math.random() * 10) + 1;
  attempts = 0;
  solved = false;
  attemptsEl.textContent = attempts.toString();
  statusEl.textContent = "Waiting for your first guess";
  setMessage("Make a guess to begin.", "warn");
  proximityBar.style.width = "0%";
  guessInput.value = "";
  guessInput.focus();
};

const validateGuess = (value) => {
  if (!Number.isInteger(value)) {
    return "Enter a whole number from 1 to 10.";
  }
  if (value < 1 || value > 10) {
    return "Your number must be between 1 and 10.";
  }
  return "";
};

guessForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (solved) {
    setMessage("You already solved it. Start a new game.", "warn");
    return;
  }

  const value = Number(guessInput.value);
  const error = validateGuess(value);

  if (error) {
    attempts += 1;
    attemptsEl.textContent = attempts.toString();
    statusEl.textContent = `Attempt ${attempts}`;
    setMessage(error, "error");
    card.classList.remove("pulse");
    void card.offsetWidth;
    card.classList.add("pulse");
    return;
  }

  attempts += 1;
  attemptsEl.textContent = attempts.toString();
  statusEl.textContent = `Attempt ${attempts}`;

  if (value === secretNumber) {
    solved = true;
    setMessage(`Correct! You found ${secretNumber} in ${attempts} attempts.`, "success");
    statusEl.textContent = "Solved";
    proximityBar.style.width = "100%";
    return;
  }

  const distance = Math.abs(secretNumber - value);
  const proximity = Math.max(0, Math.min(100, (1 - distance / 9) * 100));
  proximityBar.style.width = `${proximity.toFixed(0)}%`;

  if (value < secretNumber) {
    setMessage("Too low. Aim higher.", "warn");
  } else {
    setMessage("Too high. Go lower.", "warn");
  }
});

resetBtn.addEventListener("click", startNewGame);

startNewGame();
