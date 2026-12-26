class Cell {
  constructor() {
    this.value = 0;
  }
  addToken(player) {
    this.value = player;
  }
  getValue() {
    return this.value;
  }
}
class Gameboard {
  static board = [];

  static {
    for (let i = 0; i < 3; i++) {
      Gameboard.board[i] = [];
      for (let j = 0; j < 3; j++) {
        Gameboard.board[i].push(new Cell());
      }
    }
  }
  getBoard() {
    return Gameboard.board;
  }
  playerTurn(row, column, player) {
    Gameboard.board[row][column].Cell.addToken(player);
  }

  printBoard() {
    boardWithCellValues = board.map((row) =>
      row.map((cell) => cell.Cell.getValue()),
    );
    console.log(boardWithCellValues);
  }
}

class GameController {
  constructor(playerOne = "Player One", playerTwo = "Player Two") {
    this.playerOne = document.querySelector(".id1").value
      ? document.querySelector(".id1").value
      : playerOne;
    this.playerTwo = document.querySelector(".id2").value
      ? document.querySelector(".id2").value
      : playerTwo;
    this.gameEnd = false;
    this.players = [
      { name: this.playerOne, token: "x" },
      { name: this.playerTwo, token: "o" },
    ];
    this.activePlayer = players[0];
    this.turn = 0;
  }

  switchPlayerTurn() {
    if (
      Gameboard.getBoard().forEach(
        (row) => row.filter((cell) => cell.Cell.getValue() === 0).length === 3,
      )
    ) {
      return;
    }
    this.activePlayer =
      this.activePlayer === this.players[0] ? this.players[1] : this.players[0];
  }
  getActivePlayer() {
    return this.activePlayer;
  }

  printNewRound() {
    Gameboard.printBoard();
    console.log(`${getActivePlayer().name}'s turn`);
  }
  playRound(row, column) {
    const b = Gameboard.getBoard();
    if (b[row][column].getValue() != 0 || this.gameEnd === true) return;

    this.turn += 1;
    Gameboard.board.playerTurn(row, column, getActivePlayer().token);
    console.log(`${getActivePlayer().name} writes ${getActivePlayer().token}`);
    // add checks for a winner and log the winner to the console
    if (this.turn >= 5) {
      if (
        b[row].filter((cell) => cell.getValue() == getActivePlayer().token)
          .length == 3
      ) {
        this.gameEnd = true;
      } else if (
        b[0][column].getValue() == b[1][column].getValue() &&
        b[1][column].getValue() == b[2][column].getValue()
      ) {
        this.gameEnd = true;
      } else if (
        (b[1][1].getValue() == b[0][0].getValue() &&
          b[1][1].getValue() == b[2][2].getValue()) ||
        (b[1][1].getValue() == b[0][2].getValue() &&
          b[1][1].getValue() === b[2][0].getValue())
      ) {
        this.gameEnd = true;
      }
    }
    if (this.gameEnd === true) {
      console.log(`${getActivePlayer().name} wins`);
      document.querySelector(".turn").textContent =
        `${getActivePlayer().name} wins`;
      return;
    }

    switchPlayerTurn();
    printNewRound();
  }
  static() {
    printNewRound();
  }
}

// function ScreenController() {
//   const game = GameController();
//   const playerTurnDiv = document.querySelector(".turn");
//   const boardDiv = document.querySelector(".board");
//   const updateScreen = () => {
//     boardDiv.textContent = "";
//     const board = game.getBoard();
//     const activePlayer = game.getActivePlayer();
//     playerTurnDiv.textContent = `${activePlayer.name}'s turn`;
//     board.forEach((row, index) => {
//       const cellContainer = document.createElement("div");
//       cellContainer.classList.add("cells");
//       cellContainer.dataset.row = index;
//       boardDiv.appendChild(cellContainer);
//       row.forEach((cell, index) => {
//         const cellButton = document.createElement("button");
//         cellButton.classList.add("cell");
//         cellButton.dataset.column = index;
//         cellButton.textContent = cell.getValue();
//         cellContainer.appendChild(cellButton);
//       });
//     });
//   };
//   function clickHandlerBoard(e) {
//     const selectedColumn = e.target.dataset.column;
//     const selectedRow = e.target.parentElement.dataset.row;
//     const colIndex = e.target.getAttribute("data-column");
//     const rowIndex = e.target.parentElement.getAttribute("data-row");
//
//     if (!selectedColumn) return;
//     game.playRound(rowIndex, colIndex);
//
//     updateScreen();
//     if (game.getGameEnd() === true) {
//       document.querySelector(".turn").textContent =
//         `${game.getActivePlayer().name} wins`;
//       return;
//     }
//   }
//   document.querySelector(".restart").addEventListener("click", () => {
//     ScreenController();
//   });
//   boardDiv.addEventListener("click", clickHandlerBoard);
//   const getBoardDiv = () => boardDiv;
//   updateScreen();
//   return { getBoardDiv, clickHandlerBoard };
// }
// ScreenController();
