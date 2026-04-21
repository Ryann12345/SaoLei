import { useState, useCallback } from 'react';
import type { Cell, GameStatus, Difficulty, BestTime } from '../types';
import { DIFFICULTY_CONFIG } from '../constants';
import {
  createEmptyBoard,
  placeMines,
  revealCell,
  toggleFlag,
  checkWin,
  revealAllMines,
  countRemainingMines
} from '../utils/gameLogic';
import { loadBestTimes, updateBestTime } from '../utils/storage';

export const useGame = () => {
  const [difficulty, setDifficulty] = useState<Difficulty>('beginner');
  const [board, setBoard] = useState<Cell[][]>([]);
  const [gameStatus, setGameStatus] = useState<GameStatus>('idle');
  const [firstClick, setFirstClick] = useState(true);
  const [bestTimes, setBestTimes] = useState<BestTime>(loadBestTimes());
  const [remainingMines, setRemainingMines] = useState(0);

  const config = DIFFICULTY_CONFIG[difficulty];

  const initGame = useCallback(() => {
    const newBoard = createEmptyBoard(config.rows, config.cols);
    setBoard(newBoard);
    setGameStatus('idle');
    setFirstClick(true);
    setRemainingMines(config.mines);
  }, [config]);

  const handleCellClick = useCallback((row: number, col: number) => {
    if (gameStatus === 'won' || gameStatus === 'lost') return;
    if (board[row]?.[col]?.isFlagged) return;
    if (board[row]?.[col]?.isRevealed) return;

    if (firstClick) {
      const boardWithMines = placeMines(board, config.mines, row, col);
      const revealedBoard = revealCell(boardWithMines, row, col);
      setBoard(revealedBoard);
      setFirstClick(false);
      setGameStatus('playing');
      setRemainingMines(countRemainingMines(revealedBoard, config.mines));
      return;
    }

    if (board[row][col].isMine) {
      const finalBoard = revealAllMines(board);
      setBoard(finalBoard);
      setGameStatus('lost');
      return;
    }

    const newBoard = revealCell(board, row, col);
    setBoard(newBoard);

    if (checkWin(newBoard)) {
      setGameStatus('won');
    }
  }, [board, gameStatus, firstClick, config]);

  const handleCellRightClick = useCallback((row: number, col: number, e: React.MouseEvent) => {
    e.preventDefault();
    if (gameStatus === 'won' || gameStatus === 'lost') return;
    if (board[row]?.[col]?.isRevealed) return;

    const newBoard = toggleFlag(board, row, col);
    setBoard(newBoard);
    setRemainingMines(countRemainingMines(newBoard, config.mines));
  }, [board, gameStatus, config]);

  const changeDifficulty = useCallback((newDifficulty: Difficulty) => {
    setDifficulty(newDifficulty);
  }, []);

  const updateBestTimeIfNeeded = useCallback((time: number) => {
    if (gameStatus === 'won') {
      const newBestTimes = updateBestTime(difficulty, time, bestTimes);
      setBestTimes(newBestTimes);
    }
  }, [gameStatus, difficulty, bestTimes]);

  return {
    board,
    gameStatus,
    difficulty,
    bestTimes,
    remainingMines,
    config,
    initGame,
    handleCellClick,
    handleCellRightClick,
    changeDifficulty,
    updateBestTimeIfNeeded
  };
};
