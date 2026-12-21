function GameBoard() {
  let board = [
    ["", "", ""],
    ["", "", ""],
    ["", "", ""],
  ];
  const addMark = (row, column) => {
    board[row][column] = control.getActiveMark();
  };
  const printBoard = () => {
    console.log(board);
  };
  const getBoard = () => board;
  return { addMark, printBoard, getBoard };
}
const game = GameBoard();

function Controller() {
  const createPlayer = (name, mark) => {
    return { name, mark };
  };
  let player1 = createPlayer("player 1", "x");
  let player2 = createPlayer("player 2", "o");
  let activeMark = player1.mark;
  const switchPlayer = () => {
    activeMark = activeMark == player1.mark ? player2.mark : player1.mark;
  };
  const getActiveMark = () => activeMark;
  return { getActiveMark, switchPlayer };
}
const control = Controller();

function Helpers() {
  const askCoord = () => {
    let userCoords = prompt(`Where do you want to mark`);
    userCoords = userCoords.split("");
    return userCoords;
  };
  const getUserCoords = () => askCoord();
  const isValidCoord = () => {
    let board = game.getBoard();
    if (board[row][column] === "") {
      return true;
    }
    return false;
  };
  return { getUserCoords, isValidCoord };
}
const helper = Helpers();
function Play() {
  for (let i = 0; i < 6; i++) {
    if (helper.isValidCoord) {
      let [row, column] = helper.getUserCoords();
      game.printBoard();
      console.log(`user marked at row:${row} column: ${column}`);

      game.addMark(row, column);
      control.switchPlayer();
    }
  }
}
Play();
