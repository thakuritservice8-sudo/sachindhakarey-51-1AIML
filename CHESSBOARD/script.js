// 1. Style the body using JavaScript
document.body.style.display = "flex";
document.body.style.flexDirection = "column";
document.body.style.alignItems = "center";
document.body.style.justifyContent = "center";
document.body.style.minHeight = "100vh";
document.body.style.margin = "0";
document.body.style.backgroundColor = "#f0f2f5";
document.body.style.fontFamily = "Arial, sans-serif";

// 2. Create and style a heading dynamically
let heading = document.createElement("h2");
heading.innerText = "Chessboard";
heading.style.marginBottom = "15px";
heading.style.color = "#333";
document.body.insertBefore(heading, document.getElementById("boardContainer"));

// 3. Create and style the main chessboard grid
let board = document.createElement("div");
board.style.display = "grid";
board.style.gridTemplateColumns = "repeat(8, 60px)";
board.style.gridTemplateRows = "repeat(8, 60px)";
board.style.border = "4px solid #333";
board.style.boxShadow = "0 4px 10px rgba(0, 0, 0, 0.2)";

// 4. Starting chess pieces (using standard Unicode chess symbols)
let initialBoard = [
  ["♜", "♞", "♝", "♛", "♚", "♝", "♞", "♜"],
  ["♟", "♟", "♟", "♟", "♟", "♟", "♟", "♟"],
  ["", "", "", "", "", "", "", ""],
  ["", "", "", "", "", "", "", ""],
  ["", "", "", "", "", "", "", ""],
  ["", "", "", "", "", "", "", ""],
  ["♙", "♙", "♙", "♙", "♙", "♙", "♙", "♙"],
  ["♖", "♘", "♗", "♕", "♔", "♗", "♘", "♖"]
];

// 5. Loop through 8 rows and 8 columns to create 64 squares
for (let row = 0; row < 8; row++) {
  for (let col = 0; col < 8; col++) {
    let square = document.createElement("div");

    // Apply square styles via JS
    square.style.width = "60px";
    square.style.height = "60px";
    square.style.display = "flex";
    square.style.alignItems = "center";
    square.style.justifyContent = "center";
    square.style.fontSize = "36px";
    square.style.userSelect = "none";

    // Alternate light and dark colors based on (row + col)
    if ((row + col) % 2 === 0) {
      square.style.backgroundColor = "#eeeed2"; // Light square
    } else {
      square.style.backgroundColor = "#769656"; // Dark square
    }

    // Place the chess piece inside the square
    square.innerText = initialBoard[row][col];

    // Add square to the board
    board.appendChild(square);
  }
}

// 6. Append the completed board to the page
document.getElementById("boardContainer").appendChild(board);