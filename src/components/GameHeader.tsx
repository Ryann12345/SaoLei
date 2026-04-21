import React from 'react';
import type { GameStatus, Difficulty } from '../types';
import { DIFFICULTY_CONFIG } from '../constants';
import './GameHeader.css';

interface GameHeaderProps {
  gameStatus: GameStatus;
  difficulty: Difficulty;
  time: number;
  remainingMines: number;
  bestTime: number | null;
  onRestart: () => void;
}

const formatNumber = (num: number): string => {
  const padded = Math.max(0, Math.min(999, num)).toString().padStart(3, '0');
  return padded;
};

const formatTime = (seconds: number): string => {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  if (mins > 0) {
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  }
  return secs.toString();
};

const getFaceEmoji = (status: GameStatus): string => {
  switch (status) {
    case 'idle':
    case 'playing':
      return '😊';
    case 'won':
      return '😎';
    case 'lost':
      return '😵';
    default:
      return '😊';
  }
};

export const GameHeader: React.FC<GameHeaderProps> = ({
  gameStatus,
  difficulty,
  time,
  remainingMines,
  bestTime,
  onRestart
}) => {
  return (
    <div className="game-header">
      <div className="header-info">
        <div className="difficulty-label">
          难度：{DIFFICULTY_CONFIG[difficulty].label}
        </div>
        <div className="best-time">
          最佳：{bestTime !== null ? `${formatTime(bestTime)}s` : '--'}
        </div>
      </div>

      <div className="header-controls">
        <div className="counter mine-counter">
          <span className="counter-value">{formatNumber(remainingMines)}</span>
        </div>

        <button className="restart-button" onClick={onRestart}>
          {getFaceEmoji(gameStatus)}
        </button>

        <div className="counter time-counter">
          <span className="counter-value">{formatNumber(time)}</span>
        </div>
      </div>

      {gameStatus === 'won' && (
        <div className="game-message win-message">
          🎉 恭喜你胜利了！用时 {formatTime(time)} 秒
        </div>
      )}
      {gameStatus === 'lost' && (
        <div className="game-message lose-message">
          💥 游戏结束！点击表情重新开始
        </div>
      )}
    </div>
  );
};
