import type { DifficultyConfig } from '../types';

export const DIFFICULTY_CONFIG: Record<string, DifficultyConfig> = {
  beginner: {
    rows: 9,
    cols: 9,
    mines: 10,
    label: '初级'
  },
  intermediate: {
    rows: 16,
    cols: 16,
    mines: 40,
    label: '中级'
  },
  expert: {
    rows: 16,
    cols: 30,
    mines: 99,
    label: '高级'
  }
};

export const NUMBER_COLORS: Record<number, string> = {
  1: '#0000ff',
  2: '#008000',
  3: '#ff0000',
  4: '#000080',
  5: '#800000',
  6: '#008080',
  7: '#000000',
  8: '#808080'
};

export const INITIAL_BEST_TIME = {
  beginner: null,
  intermediate: null,
  expert: null
};
