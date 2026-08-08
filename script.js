const initBlankBoard = () => {
    const boardDiv = document.querySelector(".board");
    const turnDiv = document.querySelector(".turn");
    
    // Clear out anything inside
    boardDiv.textContent = "";
    turnDiv.textContent = "Enter names below to start playing!";

    // Generate 9 blank dummy cells just for display purposes
    for (let i = 0; i < 9; i++) {
        const dummyButton = document.createElement("button");
        dummyButton.classList.add("cell");
        dummyButton.textContent = ""; // Keep them empty
        boardDiv.appendChild(dummyButton);
    }
};

// Run this immediately on page load
initBlankBoard();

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
            board[row][col] = player; 
            return board; 
        } else { 
            return; 
        } 
    }; 
    const printBoard = () => { 
        const boardWithMarkers = board.map((row) => row.map(e => e + "")); 
        console.log(boardWithMarkers); 
    } 
    return {getBoard, placeMarker, printBoard}; 
}; 

function GameController ( playerOneName = "Player One", playerTwoName = "Player Two" ) { 
    const board = Gameboard(); 
    const players = [ 
        { name: playerOneName, marker: "X", }, 
        { name: playerTwoName, marker: "O", } 
    ]; 
    let activePlayer = players[0]; 
    let gameOver = false; 
    let winnerName = ""; 

    const switchPlayer = () => { 
        activePlayer = activePlayer === players[0] ? players[1] : players[0]; 
    }; 
    const getPlayer = () => activePlayer; 
    const gameStatus = () => gameOver; 
    const getWinnerText = () => winnerName; // Added getter for the UI

    const printNewRound = () => { 
        board.printBoard(); 
        console.log(`${getPlayer().name}'s turn.`); 
    }; 

    // FIX 1: Defined checkWinner completely independently 
    const checkWinner = (currentBoard) => { 
        const winConditions = [ 
            [[0, 0], [0, 1], [0, 2]], [[1, 0], [1, 1], [1, 2]], [[2, 0], [2, 1], [2, 2]], 
            [[0, 0], [1, 0], [2, 0]], [[0, 1], [1, 1], [2, 1]], [[0, 2], [1, 2], [2, 2]], 
            [[0, 0], [1, 1], [2, 2]], [[0, 2], [1, 1], [2, 0]] 
        ]; 
        for (let condition of winConditions) { 
            const [a, b, c] = condition; 
            const cellA = currentBoard[a[0]][a[1]]; 
            const cellB = currentBoard[b[0]][b[1]]; 
            const cellC = currentBoard[c[0]][c[1]]; 
            if (cellA !== "" && cellA === cellB && cellA === cellC) { 
                return cellA; 
            } 
        } 
        const isTie = currentBoard.flat().every(cell => cell !== ""); 
        if (isTie) return "Tie"; 
        return null; 
    }; // Closed checkWinner cleanly here

    const playRound = (row,col) => { 
        if (gameOver) return; 

        const moveMade = board.placeMarker(row,col, getPlayer().marker); 
        if (!moveMade) return; 

        // Evaluate win conditions right after a valid move
        const result = checkWinner(board.getBoard()); 
        if (result) { 
            gameOver = true; 
            if (result === "Tie") { 
                winnerName = "It's a tie!";
                console.log("It's a tie!"); 
            } else { 
                winnerName = `${getPlayer().name} wins!`;
                console.log(`${getPlayer().name} wins!`); 
            } 
            return; 
        } 

        switchPlayer(); 
        printNewRound(); 
    }; 

    printNewRound(); 
    
    return {playRound, getPlayer, getBoard: board.getBoard, gameStatus, getWinnerText}; 
}; 

function ScreenController(p1Name, p2Name) { 
    const game = GameController(p1Name, p2Name); 
    const turnDiv = document.querySelector(".turn"); 
    let boardDiv = document.querySelector(".board"); 
    
    const update = () => { 
        boardDiv.textContent = ""; 
        const board = game.getBoard(); 
        const activePlayer = game.getPlayer(); 
        
        if (game.gameStatus()) {
            turnDiv.textContent = game.getWinnerText();
        } else {
            turnDiv.textContent = `${activePlayer.name}'s turn...`; 
        }

        board.forEach((row, rowIndex) => { 
            row.forEach((cell, colIndex) => { 
                const cellButton = document.createElement("button"); 
                cellButton.classList.add("cell"); 
                cellButton.dataset.row = rowIndex; 
                cellButton.dataset.column = colIndex; 
                cellButton.textContent = cell; 
                boardDiv.appendChild(cellButton); 
            }) 
        }) 
    } 
    
    function boardClick(e) { 

        if (game.gameStatus()) return;

        const selectedRow = parseInt(e.target.dataset.row, 10); 
        const selectedColumn = parseInt(e.target.dataset.column, 10); 
        if (isNaN(selectedRow) || isNaN(selectedColumn)) return; 
        
        game.playRound(selectedRow,selectedColumn); 
        update(); 
    } 
    
        const clonedBoard = boardDiv.cloneNode(true);
        boardDiv.replaceWith(clonedBoard);
        boardDiv = clonedBoard;

        boardDiv.addEventListener("click", boardClick); 
        update(); 
} 

const form = document.querySelector("form");
const formContainer = document.querySelector(".form-container");
const newGameBtn = document.querySelector('button[type="button"]');

form.addEventListener("submit", (e) => {
    e.preventDefault();

    const playerOne = document.querySelector("#playerOne").value.trim();
    const playerTwo = document.querySelector("#playerTwo").value.trim();

    ScreenController(playerOne, playerTwo);

});

newGameBtn.addEventListener("click", () => {
    document.querySelector("#playerOne").value = "";
    document.querySelector("#playerTwo").value = "";
    document.querySelector(".board").textContent = "";
    document.querySelector(".turn").textContent = "";
});