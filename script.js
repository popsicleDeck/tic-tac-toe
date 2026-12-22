function Gameboard() {
  const rows = 3;
  const columns = 3;
  let board = [];

  for (let i = 0; i < rows; i++) {
    board[i] = [];
    for (let j = 0; j < columns; j++) {
      board[i].push(Cell());
    }
  }
  const getBoard = () => board;
  const playerTurn = (row, column, player) => {
    board[row][column].addToken(player);
  };

  const printBoard = () => {
    const boardWithCellValues = board.map((row) =>
      row.map((cell) => cell.getValue()),
    );
    console.log(boardWithCellValues);
  };
  return { getBoard, playerTurn, printBoard };
}

function Cell() {
  let value = 0;
  const addToken = (player) => {
    value = player;
  };
  const getValue = () => value;
  return {
    addToken,
    getValue,
  };
}

function GameController(playerOne = "Player One", playerTwo = "Player Two") {
  playerOne = document.querySelector(".id1").value
    ? document.querySelector(".id1").value
    : playerOne;
  playerTwo = document.querySelector(".id2").value
    ? document.querySelector(".id2").value
    : playerTwo;
  let gameEnd = false;
  const getGameEnd = () => gameEnd;
  const board = Gameboard();
  const players = [
    { name: playerOne, token: "x" },
    { name: playerTwo, token: "o" },
  ];
  let activePlayer = players[0];

  const switchPlayerTurn = () => {
    if (
      board
        .getBoard()
        .forEach(
          (row) => row.filter((cell) => cell.getValue() === 0).length === 3,
        )
    ) {
      return;
    }
    activePlayer = activePlayer === players[0] ? players[1] : players[0];
  };
  const getActivePlayer = () => activePlayer;

  const printNewRound = () => {
    board.printBoard();
    console.log(`${getActivePlayer().name}'s turn`);
  };
  let turn = 0;
  const playRound = (row, column) => {
    const b = board.getBoard();
    if (b[row][column].getValue() != 0 || gameEnd === true) return;

    turn += 1;
    board.playerTurn(row, column, getActivePlayer().token);
    console.log(`${getActivePlayer().name} writes ${getActivePlayer().token}`);
    // add checks for a winner and log the winner to the console
    if (turn >= 5) {
      if (
        b[row].filter((cell) => cell.getValue() == getActivePlayer().token)
          .length == 3
      ) {
        gameEnd = true;
      } else if (
        b[0][column].getValue() == b[1][column].getValue() &&
        b[1][column].getValue() == b[2][column].getValue()
      ) {
        gameEnd = true;
      } else if (
        (b[1][1].getValue() == b[0][0].getValue() &&
          b[1][1].getValue() == b[2][2].getValue()) ||
        (b[1][1].getValue() == b[0][2].getValue() &&
          b[1][1].getValue() === b[2][0].getValue())
      ) {
        gameEnd = true;
      }
    }
    if (gameEnd === true) {
      console.log(`${getActivePlayer().name} wins`);
      document.querySelector(".turn").textContent =
        `${getActivePlayer().name} wins`;
      return;
    }

    switchPlayerTurn();
    printNewRound();
  };
  printNewRound();
  return {
    playRound,
    getActivePlayer,
    getBoard: board.getBoard,
    getGameEnd,
  };
}

function ScreenController() {
  const game = GameController();
  const playerTurnDiv = document.querySelector(".turn");
  const boardDiv = document.querySelector(".board");
  const updateScreen = () => {
    boardDiv.textContent = "";
    const board = game.getBoard();
    const activePlayer = game.getActivePlayer();
    playerTurnDiv.textContent = `${activePlayer.name}'s turn`;
    board.forEach((row, index) => {
      const cellContainer = document.createElement("div");
      cellContainer.classList.add("cells");
      cellContainer.dataset.row = index;
      boardDiv.appendChild(cellContainer);
      row.forEach((cell, index) => {
        const cellButton = document.createElement("button");
        cellButton.classList.add("cell");
        cellButton.dataset.column = index;
        cellButton.textContent = cell.getValue();
        cellContainer.appendChild(cellButton);
      });
    });
  };
  function clickHandlerBoard(e) {
    const selectedColumn = e.target.dataset.column;
    const selectedRow = e.target.parentElement.dataset.row;
    const colIndex = e.target.getAttribute("data-column");
    const rowIndex = e.target.parentElement.getAttribute("data-row");

    if (!selectedColumn) return;
    game.playRound(rowIndex, colIndex);

    updateScreen();
    if (game.getGameEnd() === true) {
      document.querySelector(".turn").textContent =
        `${game.getActivePlayer().name} wins`;
      return;
    }
  }
  document.querySelector(".restart").addEventListener("click", () => {
    ScreenController();
  });
  boardDiv.addEventListener("click", clickHandlerBoard);
  const getBoardDiv = () => boardDiv;
  updateScreen();
  return { getBoardDiv, clickHandlerBoard };
}
ScreenController();
