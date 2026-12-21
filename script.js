function Gameboard() {
  const rows = 3;
  const columns = 3;
  const board = [];

  for (let i = 0; i < rows; i++) {
    board[i] = [];
    for (let j = 0; j < columns; j++) {
      board[i].push(Cell());
    }
  }
  const getBoard = () => board;
  const playerTurn = (row, column, player) => {
    // check for whether the user wrote into a valid cell (initial state = object)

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
  const board = Gameboard();
  const players = [
    { name: playerOne, token: "x" },
    { name: playerTwo, token: "o" },
  ];
  let activePlayer = players[0];

  const switchPlayerTurn = () => {
    activePlayer = activePlayer === players[0] ? players[1] : players[0];
  };
  const getActivePlayer = () => activePlayer;

  const printNewRound = () => {
    board.printBoard();
    console.log(`${getActivePlayer().name}'s turn`);
  };
  const playRound = (row, column) => {
    if (board.getBoard()[row][column].getValue() != 0) return;
    board.playerTurn(row, column, getActivePlayer().token);
    console.log(`${getActivePlayer().name} writes ${getActivePlayer().token}`);
    // add checks for a winner and log the winner to the console

    switchPlayerTurn();
    printNewRound();
  };
  printNewRound();
  return {
    playRound,
    getActivePlayer,
    getBoard: board.getBoard,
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
  }
  boardDiv.addEventListener("click", clickHandlerBoard);
  updateScreen();
}
ScreenController();
