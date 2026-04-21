import React from 'react';
import type { Difficulty, BestTime } from '../types';
import './DifficultySelector.css';

interface DifficultySelectorProps {
  currentDifficulty: Difficulty;
  bestTimes: BestTime;
  onSelect: (difficulty: Difficulty) => void;
}

const formatTime = (seconds: number | null): string => {
  if (seconds === null) return '--';
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  if (mins > 0) {
    return `${mins}:${secs.toString().padStart(2, '0')}s`;
  }
  return `${secs}s`;
};

const difficulties: { key: Difficulty; label: string }[] = [
  { key: 'beginner', label: '初级 (9×9, 10雷)' },
  { key: 'intermediate', label: '中级 (16×16, 40雷)' },
  { key: 'expert', label: '高级 (16×30, 99雷)' }
];

export const DifficultySelector: React.FC<DifficultySelectorProps> = ({
  currentDifficulty,
  bestTimes,
  onSelect
}) => {
  return (
    <div className="difficulty-selector">
      <div className="selector-title">选择难度</div>
      <div className="difficulty-buttons">
        {difficulties.map(({ key, label }) => (
          <button
            key={key}
            className={`difficulty-button ${
              currentDifficulty === key ? 'difficulty-button-active' : ''
            }`}
            onClick={() => onSelect(key)}
          >
            <span className="button-label">{label}</span>
            <span className="button-best-time">
              最佳: {formatTime(bestTimes[key])}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
};
