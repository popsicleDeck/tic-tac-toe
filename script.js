let board = [
  [0, 0, 0],
  [0, 0, 0],
  [0, 0, 0],
];

let turn = 0;

function eval(val, player) {
  // check column and row
  for (let r = 0; r < 3; r++) {
    for (i of board[r]) {
      if (i != val) {
        break;
      } else {
        return `${player} wins!`;
      }
    }
    for (let y = 0; y < 3; r++) {
      if (board[r][y] != val) {
        break;
      } else {
        return `${player} wins!`;
      }
    }
  }
  // check diagonals
  if (board[1][1] != 0) {
    if (board[0][0] == board[1][1] && board[1][1] == board[2][2]) {
      return `${player} wins!`;
    }
    if (board[0][2] == board[1][1] && board[1][1] == board[2][0]) {
      return `${player} wins!`;
    }
  }

  return "Draw";
}
function Gameboard() {}
function player1Turn(row, column) {
  board[row][column] = "x";
}

function player2Turn(row, column) {
  board[row][column] = "o";
}
