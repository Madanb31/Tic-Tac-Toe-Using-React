//import { useState } from "react";

// const initialGameBoard = [
//     ['', '', ''],
//     ['', '', ''],
//     ['', '', '']
// ];

export default function GameBoard({onSelectSquare, board}) {

    // let gameBoard = initialGameBoard;

    // for (const turn of turns) {
    //     const { square, player } = turn;
    //     const { row, col } = square;
    //     gameBoard[row][col] = player;
    // }

    // const [gameBoard, setGameBoard] = useState(initialGameBoard);

    // function handleSquareClick(rowIndex, colIndex) {
    //     setGameBoard((prevBoard) => {
    //         const updatedBoard = [...prevBoard.map(innerArray => [...innerArray])];
    //         updatedBoard[rowIndex][colIndex] = activePlayerSymbol;
    //         return updatedBoard;
    //     })

    //     onSelectSquare();
    // }

    return (
        <ol id="game-board">
            {board.map((row, rowIndex) => (
                <li key={rowIndex} >
                    <ol>
                        {row.map((playerSymbol, colIndex) => (
                            <li key={colIndex}>
                                <button onClick={()=>onSelectSquare(rowIndex,colIndex)} 
                                    disabled={playerSymbol !== ''}
                                >
                                    {playerSymbol}
                                    </button>
                            </li>
                        ))}
                    </ol>
                </li>
            ))}
        </ol>
    );
}