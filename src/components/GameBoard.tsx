import React from 'react';
import type { Cell as CellType, GameStatus } from '../types';
import { Cell } from './Cell';
import './GameBoard.css';

interface GameBoardProps {
  board: CellType[][];
  gameStatus: GameStatus;
  onClick: (row: number, col: number) => void;
  onRightClick: (row: number, col: number, e: React.MouseEvent) => void;
}

export const GameBoard: React.FC<GameBoardProps> = ({
  board,
  gameStatus,
  onClick,
  onRightClick
}) => {
  if (board.length === 0) {
    return null;
  }

  return (
    <div className="game-board">
      {board.map((row, rowIndex) => (
        <div key={rowIndex} className="board-row">
          {row.map((cell, colIndex) => (
            <Cell
              key={`${rowIndex}-${colIndex}`}
              cell={cell}
              row={rowIndex}
              col={colIndex}
              onClick={onClick}
              onRightClick={onRightClick}
              gameStatus={gameStatus}
            />
          ))}
        </div>
      ))}
    </div>
  );
};
