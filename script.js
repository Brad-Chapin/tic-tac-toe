function CreateBoard(){
    const rows = 3;
    const columns = 3;
    const board = [];

    for (let x = 0; x < rows; x++){
        board[x] = [];
        for (let y = 0; y < columns; y++){
            board[x].push("-");
        }
    }
    console.log(board);
};
CreateBoard();