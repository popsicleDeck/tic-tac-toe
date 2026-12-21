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
    const availableSquare = board[row][column] === 0;
    if (!availableSquare) return;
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
  console.log(addToken, getValue);
  return {
    addToken,
    getValue,
  };
}

function GameController(playerOne = "Player One", playerTwo = "Player Two") {
  const board = Gameboard();
  const players = [
    { name: playerOne, token: 1 },
    { name: playerTwo, token: 2 },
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
    console.log(`${getActivePlayer().name} writes ${getActivePlayer().toen}`);
    board.playerTurn(row, column, getActivePlayer().token);
    // add a check for a winner and console log the winner

    switchPlayerTurn();
    printNewRound();
  };
  printNewRound();
  return { playRound, getActivePlayer, getBoard: board.getBoard };
}
