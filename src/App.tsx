import { useEffect } from 'react';
import type { Difficulty } from './types';
import { useGame } from './hooks/useGame';
import { useTimer } from './hooks/useTimer';
import { GameBoard } from './components/GameBoard';
import { GameHeader } from './components/GameHeader';
import { DifficultySelector } from './components/DifficultySelector';
import './App.css';

function App() {
  const {
    board,
    gameStatus,
    difficulty,
    bestTimes,
    remainingMines,
    initGame,
    handleCellClick,
    handleCellRightClick,
    changeDifficulty,
    updateBestTimeIfNeeded
  } = useGame();

  const { time, start, stop, reset } = useTimer();

  useEffect(() => {
    initGame();
  }, [initGame]);

  useEffect(() => {
    if (gameStatus === 'playing') {
      start();
    } else if (gameStatus === 'won' || gameStatus === 'lost') {
      stop();
      if (gameStatus === 'won') {
        updateBestTimeIfNeeded(time);
      }
    }
  }, [gameStatus, start, stop, time, updateBestTimeIfNeeded]);

  const handleRestart = () => {
    reset();
    initGame();
  };

  const handleDifficultyChange = (newDifficulty: Difficulty) => {
    if (newDifficulty !== difficulty) {
      reset();
      changeDifficulty(newDifficulty);
    }
  };

  return (
    <div className="app">
      <div className="game-container">
        <h1 className="game-title">💣 扫雷 💣</h1>

        <DifficultySelector
          currentDifficulty={difficulty}
          bestTimes={bestTimes}
          onSelect={handleDifficultyChange}
        />

        <div className="game-main">
          <GameHeader
            gameStatus={gameStatus}
            difficulty={difficulty}
            time={time}
            remainingMines={remainingMines}
            bestTime={bestTimes[difficulty]}
            onRestart={handleRestart}
          />

          <div className="board-wrapper">
            <GameBoard
              board={board}
              gameStatus={gameStatus}
              onClick={handleCellClick}
              onRightClick={handleCellRightClick}
            />
          </div>
        </div>

        <div className="game-tips">
          <p>
            <strong>操作说明：</strong>
          </p>
          <p>左键点击翻开格子 | 右键点击插旗标记地雷</p>
          <p>翻开所有非雷格子即为胜利</p>
        </div>
      </div>
    </div>
  );
}

export default App;
