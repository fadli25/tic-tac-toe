const boxes = Array.from(document.querySelectorAll(".box"));
const message = document.getElementById("message");
const restartBtn = document.getElementById("restart-btn");

let playerSymbol = "";
let aiSymbol = "";
let board = Array(9).fill("");
let gameOver = false;
let level = "easy";

const winCombos = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [6, 4, 2],
];

document
  .getElementById("choose-x")
  .addEventListener("click", () => selectSymbol("X"));
document
  .getElementById("choose-o")
  .addEventListener("click", () => selectSymbol("O"));
document
  .getElementById("easy-btn")
  .addEventListener("click", () => (level = "easy"));
document
  .getElementById("hard-btn")
  .addEventListener("click", () => (level = "hard"));
restartBtn.addEventListener("click", restartGame);

boxes.forEach((box) => box.addEventListener("click", playerTurn));

function selectSymbol(symbol) {
  playerSymbol = symbol;
  aiSymbol = symbol === "X" ? "O" : "X";
  document.getElementById("symbol-selection").style.display = "none";
}

function playerTurn(e) {
  const idx = parseInt(e.target.id);
  if (board[idx] === "" && !gameOver && playerSymbol) {
    makeMove(idx, playerSymbol);
    if (!gameOver) aiTurn();
  }
}

function aiTurn() {
  let idx;
  if (level === "easy") {
    const empty = board
      .map((val, i) => (val === "" ? i : null))
      .filter((val) => val !== null);
    idx = empty[Math.floor(Math.random() * empty.length)];
  } else {
    idx = hardAI();
  }
  makeMove(idx, aiSymbol);
}

function hardAI() {
  for (let combo of winCombos) {
    const [a, b, c] = combo;
    const vals = [board[a], board[b], board[c]];
    if (
      vals.filter((v) => v === playerSymbol).length === 2 &&
      vals.includes("")
    ) {
      return combo[vals.indexOf("")];
    }
  }
  const empty = board
    .map((val, i) => (val === "" ? i : null))
    .filter((val) => val !== null);
  return empty[Math.floor(Math.random() * empty.length)];
}

function makeMove(idx, symbol) {
  board[idx] = symbol;
  boxes[idx].textContent = symbol;
  checkWin();
}

function checkWin() {
  for (let combo of winCombos) {
    const [a, b, c] = combo;
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      gameOver = true;
      boxes[a].classList.add("win");
      boxes[b].classList.add("win");
      boxes[c].classList.add("win");
      message.textContent = board[a] === playerSymbol ? "You win!" : "AI wins!";
      restartBtn.style.display = "inline-block";
      return;
    }
  }
  if (board.every((cell) => cell !== "")) {
    gameOver = true;
    message.textContent = "Tie game!";
    restartBtn.style.display = "inline-block";
  }
}

function restartGame() {
  board = Array(9).fill("");
  boxes.forEach((box) => {
    box.textContent = "";
    box.classList.remove("win");
  });
  message.textContent = "";
  gameOver = false;
  restartBtn.style.display = "none";
}
