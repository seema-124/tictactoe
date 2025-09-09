import React, { useState } from "react";
import "./Tictac.css";

const Tictactoe = () => {
  const [board, setBoard] = useState(Array(9).fill(null));
  const [isXTurn, setIsXTurn] = useState(true); // State to track whose turn it is ('X' or 'O')
  const [winningLine, setWinningLine] = useState([]); // Track the winning combination

  const winningCombination = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],

    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],

    [0, 4, 8],
    [2, 4, 6],
  ];

  const getWinner = (squares) => {
    for (let combination of winningCombination) {
      const [a, b, c] = combination;
      if (squares[a] &&
         squares[a] == squares[b] && 
         squares[a] == squares[c]) 
         {
          return { winner: squares[a], combination };
         }
    }
    return null;
  };

  // Function to handle click on a square

  const handleSquareClick = (index) => {
    if (board[index] || getWinner(board)) return;

    const updatedBoard = [...board];
    updatedBoard[index] = isXTurn ? "X" : "O";

    setBoard(updatedBoard);

    const winner = getWinner(updatedBoard);
    if (winner) {
      setWinningLine(winner.combination);  // Store winning combination
    } else {
    setWinningLine([]);  // Clear winning line if there's no winner
    }

    setIsXTurn(!isXTurn);  //flips turn for next player
  };

  const getGameStatus = () => {
    const winner = getWinner(board);

    if (winner) return `Winner : ${winner.winner}`;

    if (board.every((square) => square !== null)) {
      return "it's a Draw!";
    }

    return `Next Player: ${isXTurn ? "X" : "O"}`;
  };

  const resetGame = () => {
    setBoard(Array(9).fill(null));
    setIsXTurn(true);
    setWinningLine([]); // Clear the winning line when resetting
  };

  return (
    <>
      <div
        className="flex flex-col items-center justify-between text-center mt-8"
      >
        <div className="text-3xl font-semibold">
          Tic Tac Toe Game
        </div>
        <div
          className={`text-center mb-6 ${
            getWinner(board)
              ? "text-2xl mt-2 font-bold text-green-400 animate-bounce"
              : "text-xl mt-2 text-white"
          }`}
        >
          {getGameStatus()}
        </div>
        <div
          id="board"
          className="grid grid-cols-3 gap-0.5 rounded-xl overflow-hidden mb-6"
        >
          {/*Render by board*/}
          {board.map((square, index) => (
            <button
              key={index}
              onClick={() => handleSquareClick(index)}
              className={`h-32 w-32 bg-gray-800 rounded-md text-6xl font-light transition-colors duration-200 hover:bg-gray-700 
                ${square === "X" ? "text-white" : "text-slate-300"} 
                ${winningLine.includes(index) ? "bg-green-600" : ""}`}
            >
              {square}
            </button>
          ))}
        </div>

        <button
          onClick={resetGame}
          className="border-2 bg-emerald-500 w-[28%]  px-6 py-2 text-xl rounded-2xl border-emerald-400"
        >
          Reset
        </button>
      </div>
    </>
  );
};

export default Tictactoe;
