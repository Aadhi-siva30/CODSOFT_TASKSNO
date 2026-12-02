"use strict";

const calculatorForm = document.querySelector("#calculator-form");
calculatorForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const first = Number(document.querySelector("#first-number").value);
  const second = Number(document.querySelector("#second-number").value);
  const operation = document.querySelector("#operation").value;
  let result;

  if (operation === "+") result = first + second;
  else if (operation === "-") result = first - second;
  else if (operation === "*") result = first * second;
  else if (second === 0) {
    document.querySelector("#calculator-result").textContent = "Cannot divide by zero.";
    return;
  } else result = first / second;

  document.querySelector("#calculator-result").textContent = `Result: ${result}`;
});

const passwordGroups = {
  lower: "abcdefghijklmnopqrstuvwxyz",
  upper: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
  numbers: "0123456789",
  symbols: "!@#$%^&*()-_=+[]{}?",
};

function secureIndex(length) {
  const max = 0x100000000;
  const limit = max - (max % length);
  const values = new Uint32Array(1);
  do {
    window.crypto.getRandomValues(values);
  } while (values[0] >= limit);
  return values[0] % length;
}

function securePick(text) {
  return text[secureIndex(text.length)];
}

document.querySelector("#password-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const length = Number(document.querySelector("#password-length").value);
  const complexity = document.querySelector("#password-complexity").value;
  let groups = [passwordGroups.lower];
  if (complexity === "2") groups.push(passwordGroups.upper);
  if (complexity === "3") groups.push(passwordGroups.upper, passwordGroups.numbers, passwordGroups.symbols);
  if (!Number.isInteger(length) || length < Math.max(4, groups.length) || length > 64) {
    document.querySelector("#password-result").textContent = "Choose a length from 4 to 64.";
    return;
  }
  const alphabet = groups.join("");
  const characters = groups.map(securePick);
  while (characters.length < length) characters.push(securePick(alphabet));
  for (let i = characters.length - 1; i > 0; i -= 1) {
    const j = secureIndex(i + 1);
    [characters[i], characters[j]] = [characters[j], characters[i]];
  }
  document.querySelector("#password-result").textContent = characters.join("");
});

const gameChoices = ["rock", "paper", "scissors"];
let playerScore = 0;
let computerScore = 0;

function showGameResult(message) {
  document.querySelector("#rps-result").textContent = `${message} Your score: ${playerScore} · Computer: ${computerScore}`;
}

document.querySelectorAll(".choice-button").forEach((button) => {
  button.addEventListener("click", () => {
    const player = button.dataset.choice;
    const computer = gameChoices[Math.floor(Math.random() * gameChoices.length)];
    let message;
    if (player === computer) message = `Tie! You both chose ${player}.`;
    else if ((player === "rock" && computer === "scissors") || (player === "scissors" && computer === "paper") || (player === "paper" && computer === "rock")) {
      playerScore += 1;
      message = `You win! ${player} beats ${computer}.`;
    } else {
      computerScore += 1;
      message = `Computer wins! ${computer} beats ${player}.`;
    }
    showGameResult(message);
  });
});

document.querySelector("#rps-reset").addEventListener("click", () => {
  playerScore = 0;
  computerScore = 0;
  showGameResult("Score reset.");
});
