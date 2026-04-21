import type { BestTime } from '../types';
import { INITIAL_BEST_TIME } from '../constants';

const STORAGE_KEY = 'minesweeper_best_times';

export const loadBestTimes = (): BestTime => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      return JSON.parse(saved);
    }
  } catch (error) {
    console.error('Failed to load best times:', error);
  }
  return { ...INITIAL_BEST_TIME };
};

export const saveBestTimes = (bestTimes: BestTime): void => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(bestTimes));
  } catch (error) {
    console.error('Failed to save best times:', error);
  }
};

export const updateBestTime = (
  difficulty: string,
  time: number,
  bestTimes: BestTime
): BestTime => {
  const currentBest = bestTimes[difficulty];
  if (currentBest === null || time < currentBest) {
    const newBestTimes = { ...bestTimes, [difficulty]: time };
    saveBestTimes(newBestTimes);
    return newBestTimes;
  }
  return bestTimes;
};
