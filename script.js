const gameBoard = (function GameBoard() {
    const rows = 3;
    const columns = 3;
    const board = [];

    for (let i=0; i<rows; i++){
        board[i] = [];
        for (let j=0; j<columns; j++){
            board[i].push(Cell())
        }
    }


    const getBoard = () => board;

    const placeMark = (row,column,mark) => {
        if (!board[row][column].isEmpty()) return false;  
        
        board[row][column].addToken(mark);
        return true;

    };

    const printBoard = () => {
        const boardWithCellValues = board.map((row) => 
            row.map((cell) => cell.getValue())
        );

        console.table(boardWithCellValues);
    }

    return {getBoard,placeMark,printBoard};

})();



function Cell(){
    let value = 0;

    const addToken = (player) => {
        value = player
    };

    const getValue = () => value;
    const isEmpty = () => value === 0;


    return {addToken,getValue,isEmpty};

}


function createUser(name, mark) {
    let wins = 0;

    const checkScore = () => wins;
    const addScore = () => {wins++;};

    return {name, mark, checkScore, addScore};    
}

function GameController() {

    const players = [createUser("Player 1","X"), createUser("Player 2","O")];
    
    let currentPlayer = players[0]

    const switchPlayerTurn = () => {
        currentPlayer = currentPlayer === players[0] ? players[1] : players[0];
    };

    const getActivePlayer = () => currentPlayer;


    const logNewRound = () => {
        gameBoard.printBoard();
        console.log(`${getActivePlayer().name} turn`)
    }

    let gameOver = false;

    const playRound = (row, column) => {
        if (gameOver === true) return;

        const placed = gameBoard.placeMark(row, column, getActivePlayer().mark)

 
        if (placed === false) {
            console.log("This square is already taken.")
            logNewRound();
            return;
        }

        if (checkWinner()) {
            gameOver = true;
            gameBoard.printBoard();
            console.log(`${getActivePlayer().name} wins`);
            return;
        }

        if (checkDraw()) {
            gameOver = true;
            gameBoard.printBoard();
            console.log("Game is a draw");
            return;
        }

        switchPlayerTurn();
        logNewRound();
    }

    const checkWinner = () => {
        const board = gameBoard.getBoard().map((row) => 
            row.map((cell) => cell.getValue())
        );

        const wins = [
            // rows
            [board[0][0], board[0][1], board[0][2]],
            [board[1][0], board[1][1], board[1][2]],
            [board[2][0], board[2][1], board[2][2]],
            // columns
            [board[0][0], board[1][0], board[2][0]],
            [board[0][1], board[1][1], board[2][1]],
            [board[0][2], board[1][2], board[2][2]],
            // diagonals
            [board[0][0], board[1][1], board[2][2]],
            [board[2][0], board[1][1], board[0][2]],
        ]

        return wins.some(([a,b,c]) => a !== 0 && a === b && a === c);
    }

    const checkDraw = () => {
       return gameBoard.getBoard().every((row) => 
            row.every((cell) => !cell.isEmpty())
        );
    }   
    
    logNewRound();
    return {playRound, getActivePlayer}
}

function ScreenController() {
    const game = GameController();
    const displayBoardDiv = document.querySelector(".board")
    const displayTurnDiv = document.querySelector(".turn")

    const updateScreen = () => {
        displayBoardDiv.replaceChildren();
        const board = gameBoard.getBoard();
        const activePlayer = GameController().getActivePlayer().name;

        displayTurnDiv.textContent = `${activePlayer}'s Move`
        
        
        board.forEach((row,rowNum) => {
            const newLine = document.createElement("div")
            row.forEach((cell, index) => {
                const cellButton = document.createElement("button");
                cellButton.classList.add("cellButton")
                cellButton.textContent = cell.getValue();
                cellButton.dataset.column = index;
                cellButton.dataset.row = rowNum;
                newLine.append(cellButton);
            })
            displayBoardDiv.append(newLine)
        })
    }

    const handleClick = (e) => {
        const selectedColumn = e.target.dataset.column;
        const selectedRow = e.target.dataset.row;

        

        game.playRound(selectedRow,selectedColumn);
        updateScreen();
    }
    
    updateScreen();
    displayBoardDiv.addEventListener("click", handleClick)

}

ScreenController();

