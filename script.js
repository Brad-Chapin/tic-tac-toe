function Gameboard(){
    const rows = 3;
    const columns = 3;
    const board = [];

    for (let x = 0; x < rows; x++){
        board[x] = [];
        for (let y = 0; y < columns; y++){
            board[x].push("-");
        }
    }


const getBoard = () => board;

const placeMarker = (row, col, player) => {
    if (board[row][col] !== "-"){
    // logic to add marker to board here
    }
    else {
        return;
    }
    };

const printBoard = () => {
    const boardWithMarkers = board.map((row) =>
    row.map(e => e + "-"));
    console.log(boardWithMarkers);
}
 return {getBoard, placeMarker, printBoard};
};

const game = Gameboard();
game.printBoard();
