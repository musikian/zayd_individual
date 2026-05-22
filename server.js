const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static("public"));

let board = ["", "", "", "", "", "", "", "", ""];
let currentPlayer = "X";
let winner = "";

const wins = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6]
];

app.get("/game", (req, res) => {
  res.json({
    board,
    currentPlayer,
    winner
  });
});

app.post("/move", (req, res) => {
  const index = req.body.index;

  if (board[index] !== "" || winner) {
    return res.json({
      message: "Invalid move"
    });
  }

  board[index] = currentPlayer;

  for (let combo of wins) {
    const [a, b, c] = combo;

    if (
      board[a] &&
      board[a] === board[b] &&
      board[a] === board[c]
    ) {
      winner = currentPlayer;
    }
  }

  currentPlayer = currentPlayer === "X" ? "O" : "X";

  res.json({
    board,
    currentPlayer,
    winner
  });
});

app.post("/reset", (req, res) => {
  board = ["", "", "", "", "", "", "", "", ""];
  currentPlayer = "X";
  winner = "";

  res.json({
    board,
    currentPlayer,
    winner
  });
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});