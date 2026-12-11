//Your players are also going to be stored in objects, and you’re probably going to want an object to control the flow of the game itself.

// If you only need a single instance of something (e.g. the gameboard, the displayController etc.) then wrap the factory inside 
// an IIFE (module pattern) so it cannot be reused to create additional instances


const board = (function GameBoard() {
    const rows = 3;
    const columns = 3;
    const board = [];

    for (let i=0; i<rows; i++){
        board[i] = [];
        for (let j=0; j<columns; j++){
            board[i].push(Cell())
        }
    }


    getBoard = () => board;

    placeMark = (row,column,mark) => {
        getBoard[row][column] = player1.mark;
    }

    return {getBoard,placeMark};

})();



function Cell(){
    let value = 0;

    const addToken = (player) => {
        value = player
    };

    const getValue = () => value;

    return {addToken,getValue};

}


function createUser(name, mark) {
    let wins = 0;

    const checkScore = () => wins;
    const addScore = () => {wins++;};

    return {name, mark, checkScore, addScore};    
}

function playRound() {
    console.log(board.getBoard());

    const players = [createUser("player1","X"), createUser("player2","O")];
        
    
    // const firstMove =  () => {
    //     const mark = players.
    // }

    return {players}
}




playRound();