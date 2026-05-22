const boardDiv = document.getElementById("board");
const statusText = document.getElementById("status");

async function loadGame() {
  const res = await axios.get("/game");

  drawBoard(res.data);
}

function drawBoard(game) {
  boardDiv.innerHTML = "";

  game.board.forEach((cell, index) => {
    const div = document.createElement("div");

    div.className = "cell";
    div.innerText = cell;

    div.onclick = () => makeMove(index);

    boardDiv.appendChild(div);
  });

  if (game.winner) {
    statusText.innerText = game.winner + " Wins!";
  } else {
    statusText.innerText =
      "Current Player: " + game.currentPlayer;
  }
}

async function makeMove(index) {
  const res = await axios.post("/move", {
    index
  });

  drawBoard(res.data);
}

async function resetGame() {
  const res = await axios.post("/reset");

  drawBoard(res.data);
}

loadGame();