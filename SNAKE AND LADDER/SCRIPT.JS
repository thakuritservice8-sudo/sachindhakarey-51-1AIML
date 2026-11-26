let p1Position = 0;
let p2Position = 0;
let currentPlayer = 1;
let gameOver = false;

const ladders = {
  4: 14,
  9: 31,
  20: 38,
  28: 84,
  40: 59,
  63: 81,
  71: 91
};

const snakes = {
  17: 7,
  54: 34,
  62: 19,
  64: 60,
  87: 24,
  93: 73,
  99: 78
};

function createBoard() {
  const board = document.getElementById("board");
  board.innerHTML = "";

  for (let row = 9; row >= 0; row--) {
    let rowCells = [];

    for (let col = 1; col <= 10; col++) {
      let cellNum = row * 10 + col;
      rowCells.push(cellNum);
    }

    if (row % 2 !== 0) {
      rowCells.reverse();
    }

    rowCells.forEach(function (num) {
      let cell = document.createElement("div");
      cell.className = "cell";
      cell.id = "cell-" + num;

      let label = document.createElement("span");
      label.innerText = num;

      if (ladders[num]) {
        cell.classList.add("ladder-cell");
        label.innerText = num + " 🪜" + ladders[num];
      } else if (snakes[num]) {
        cell.classList.add("snake-cell");
        label.innerText = num + " 🐍" + snakes[num];
      }

      let tokenBox = document.createElement("div");
      tokenBox.className = "tokens";
      tokenBox.id = "tokens-" + num;

      cell.appendChild(label);
      cell.appendChild(tokenBox);
      board.appendChild(cell);
    });
  }
}

function updateTokens() {
  document.querySelectorAll(".tokens").forEach(function (box) {
    box.innerHTML = "";
  });

  if (p1Position > 0) {
    let p1Token = document.createElement("div");
    p1Token.className = "token p1-token";
    document.getElementById("tokens-" + p1Position).appendChild(p1Token);
  }

  if (p2Position > 0) {
    let p2Token = document.createElement("div");
    p2Token.className = "token p2-token";
    document.getElementById("tokens-" + p2Position).appendChild(p2Token);
  }

  document.getElementById("p1Pos").innerText = p1Position;
  document.getElementById("p2Pos").innerText = p2Position;
}

function rollDice() {
  if (gameOver) return;

  let diceValue = Math.floor(Math.random() * 6) + 1;
  document.getElementById("diceDisplay").innerText = diceValue;

  let statusText = "";

  if (currentPlayer === 1) {
    let newPos = p1Position + diceValue;

    if (newPos <= 100) {
      p1Position = newPos;
      statusText = "Player 1 rolled " + diceValue + ". ";

      if (ladders[p1Position]) {
        statusText += "Climbed ladder to " + ladders[p1Position] + "! ";
        p1Position = ladders[p1Position];
      } else if (snakes[p1Position]) {
        statusText += "Bitten by snake! Slid to " + snakes[p1Position] + ". ";
        p1Position = snakes[p1Position];
      }
    } else {
      statusText = "Player 1 rolled " + diceValue + " (needs exact roll to reach 100). ";
    }

    if (p1Position === 100) {
      statusText = "🎉 Player 1 Wins!";
      gameOver = true;
      document.getElementById("rollBtn").disabled = true;
    } else {
      currentPlayer = 2;
      statusText += "Player 2's Turn.";
    }
  } else {
    let newPos = p2Position + diceValue;

    if (newPos <= 100) {
      p2Position = newPos;
      statusText = "Player 2 rolled " + diceValue + ". ";

      if (ladders[p2Position]) {
        statusText += "Climbed ladder to " + ladders[p2Position] + "! ";
        p2Position = ladders[p2Position];
      } else if (snakes[p2Position]) {
        statusText += "Bitten by snake! Slid to " + snakes[p2Position] + ". ";
        p2Position = snakes[p2Position];
      }
    } else {
      statusText = "Player 2 rolled " + diceValue + " (needs exact roll to reach 100). ";
    }

    if (p2Position === 100) {
      statusText = "🎉 Player 2 Wins!";
      gameOver = true;
      document.getElementById("rollBtn").disabled = true;
    } else {
      currentPlayer = 1;
      statusText += "Player 1's Turn.";
    }
  }

  document.getElementById("statusMsg").innerText = statusText;
  updateTokens();
}

function resetGame() {
  p1Position = 0;
  p2Position = 0;
  currentPlayer = 1;
  gameOver = false;
  document.getElementById("rollBtn").disabled = false;
  document.getElementById("diceDisplay").innerText = "🎲";
  document.getElementById("statusMsg").innerText = "Player 1's Turn";
  updateTokens();
}

createBoard();