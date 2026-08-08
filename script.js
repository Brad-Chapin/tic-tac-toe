function Gameboard(){
    const rows = 3;
    const columns = 3;
    const board = [];

    for (let x = 0; x < rows; x++){
        board[x] = [];
        for (let y = 0; y < columns; y++){
            board[x].push("");
        }
    }


const getBoard = () => board;

const placeMarker = (row, col, player) => {
    if (board[row][col] === ""){
    board[row][col] =  player;
    return board;
    }
    else {
        return;
    }
    };

const printBoard = () => {
    const boardWithMarkers = board.map((row) =>
    // edit this line to call the placeMarker function once it's finished
    row.map(e => e + ""));
    console.log(boardWithMarkers);
}
 return {getBoard, placeMarker, printBoard};
};

const game = Gameboard();

game.placeMarker(0, 0, "X");
game.placeMarker(1, 1, "O");
game.placeMarker(0, 0, "X");

game.printBoard();
