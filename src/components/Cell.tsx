import React from 'react';
import type { Cell as CellType, GameStatus } from '../types';
import { NUMBER_COLORS } from '../constants';
import './Cell.css';

interface CellProps {
  cell: CellType;
  row: number;
  col: number;
  onClick: (row: number, col: number) => void;
  onRightClick: (row: number, col: number, e: React.MouseEvent) => void;
  gameStatus: GameStatus;
}

export const Cell: React.FC<CellProps> = ({
  cell,
  row,
  col,
  onClick,
  onRightClick,
  gameStatus
}) => {
  const getCellContent = () => {
    if (cell.isFlagged) {
      return '🚩';
    }
    if (!cell.isRevealed) {
      return '';
    }
    if (cell.isMine) {
      return '💣';
    }
    if (cell.adjacentMines > 0) {
      return cell.adjacentMines;
    }
    return '';
  };

  const getCellStyle = (): React.CSSProperties => {
    if (cell.isRevealed && cell.isMine) {
      return {
        backgroundColor: '#ff5555'
      };
    }
    if (cell.isRevealed && cell.adjacentMines > 0) {
      return {
        color: NUMBER_COLORS[cell.adjacentMines]
      };
    }
    return {};
  };

  const isClickable = gameStatus === 'idle' || gameStatus === 'playing';

  return (
    <button
      className={`cell ${cell.isRevealed ? 'cell-revealed' : 'cell-hidden'} ${
        isClickable ? 'cell-clickable' : ''
      }`}
      style={getCellStyle()}
      onClick={() => onClick(row, col)}
      onContextMenu={(e) => onRightClick(row, col, e)}
      disabled={!isClickable}
    >
      {getCellContent()}
    </button>
  );
};
