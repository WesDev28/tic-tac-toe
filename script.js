//Your players are also going to be stored in objects, and you’re probably going to want an object to control the flow of the game itself.

// If you only need a single instance of something (e.g. the gameboard, the displayController etc.) then wrap the factory inside 
// an IIFE (module pattern) so it cannot be reused to create additional instances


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
            if (board[row][column].isEmpty()) return false;  
            
            board[row][column].addToken(mark);
            return true;

        };

        const printBoard = () => {
            const boardWithCellValues = board.map((row) => 
                row.map((cell) => cell.getValue())
            );

            console.log(boardWithCellValues);
        }

        return {getBoard,placeMark,printBoard};

    })();



    function Cell(){
        let value = 0;

        const addToken = (player) => {
            value = player
        };

        const getValue = () => value;
        const isEmpty = () => value !== 0;

  
        return {addToken,getValue,isEmpty};

    }


    function createUser(name, mark) {
        let wins = 0;

        const checkScore = () => wins;
        const addScore = () => {wins++;};

        return {name, mark, checkScore, addScore};    
    }

    function GameController() {

        const players = [createUser("player1","X"), createUser("player2","O")];
        
        let currentPlayer = players[0]

        const switchPlayerTurn = () => {
            currentPlayer = currentPlayer === players[0] ? players[1] : players[0];
        };

        const getActivePlayer = () => currentPlayer;


        const logNewRound = () => {
            gameBoard.printBoard();
            console.log(`${getActivePlayer().name} turn`)
        }

        const playRound = (row, column) => {
            const round = gameBoard.placeMark(row, column, getActivePlayer().mark)

            if (!round) {
                console.log("This square is already taken.")
                logNewRound();
                return;
            }

            switchPlayerTurn();
            logNewRound();
        }

        logNewRound();
        return {playRound, getActivePlayer}
    }




    const game = GameController();