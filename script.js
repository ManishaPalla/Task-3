let board = ["", "", "", "", "", "", "", "", ""];
let currentPlayer = "X";
let gameActive = true;
let mode = "pvp"; // default mode: player vs player
const statusText = document.getElementById("status");
const cells = document.querySelectorAll(".cell");

// Winning combinations
const winPatterns = [
  [0,1,2], [3,4,5], [6,7,8], // rows
  [0,3,6], [1,4,7], [2,5,8], // cols
  [0,4,8], [2,4,6]           // diagonals
];

// Set mode
function setMode(selectedMode) {
  mode = selectedMode;
  resetGame();
  statusText.textContent = (mode === "pvp") ? "Player X's turn" : "Your turn (X)";
}

// Handle click
cells.forEach(cell => {
  cell.addEventListener("click", () => {
    const index = cell.dataset.index;
    if (board[index] !== "" || !gameActive) return;

    makeMove(index, currentPlayer);
    if (mode === "cpu" && gameActive && currentPlayer === "O") {
      setTimeout(cpuMove, 500);
    }
  });
});

// Make a move
function makeMove(index, player) {
  board[index] = player;
  cells[index].textContent = player;

  if (checkWin(player)) {
    statusText.textContent = `Player ${player} wins! 🎉`;
    gameActive = false;
    return;
  }

  if (!board.includes("")) {
    statusText.textContent = "It's a Draw! 🤝";
    gameActive = false;
    return;
  }

  currentPlayer = (player === "X") ? "O" : "X";
  statusText.textContent = (mode === "pvp") 
    ? `Player ${currentPlayer}'s turn` 
    : (currentPlayer === "X" ? "Your turn (X)" : "Computer's turn (O)");
}

// Check win
function checkWin(player) {
  return winPatterns.some(pattern => {
    return pattern.every(index => board[index] === player);
  });
}

// Computer move (random)
function cpuMove() {
  let emptyIndices = board.map((val, i) => val === "" ? i : null).filter(i => i !== null);
  let randomIndex = emptyIndices[Math.floor(Math.random() * emptyIndices.length)];
  makeMove(randomIndex, "O");
}

// Reset game
function resetGame() {
  board = ["", "", "", "", "", "", "", "", ""];
  currentPlayer = "X";
  gameActive = true;
  cells.forEach(cell => cell.textContent = "");
  statusText.textContent = (mode === "pvp") ? "Player X's turn" : "Your turn (X)";
}
