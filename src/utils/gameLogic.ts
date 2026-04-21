import type { Cell } from '../types';

export const createEmptyBoard = (rows: number, cols: number): Cell[][] => {
  return Array.from({ length: rows }, () =>
    Array.from({ length: cols }, () => ({
      isMine: false,
      isRevealed: false,
      isFlagged: false,
      adjacentMines: 0
    }))
  );
};

export const getNeighbors = (
  row: number,
  col: number,
  rows: number,
  cols: number
): [number, number][] => {
  const neighbors: [number, number][] = [];
  for (let dr = -1; dr <= 1; dr++) {
    for (let dc = -1; dc <= 1; dc++) {
      if (dr === 0 && dc === 0) continue;
      const newRow = row + dr;
      const newCol = col + dc;
      if (newRow >= 0 && newRow < rows && newCol >= 0 && newCol < cols) {
        neighbors.push([newRow, newCol]);
      }
    }
  }
  return neighbors;
};

export const placeMines = (
  board: Cell[][],
  mineCount: number,
  excludeRow: number,
  excludeCol: number
): Cell[][] => {
  const rows = board.length;
  const cols = board[0].length;
  const newBoard = board.map(row => row.map(cell => ({ ...cell })));

  const excludedCells = new Set<string>();
  excludedCells.add(`${excludeRow},${excludeCol}`);
  getNeighbors(excludeRow, excludeCol, rows, cols).forEach(([r, c]) => {
    excludedCells.add(`${r},${c}`);
  });

  let minesPlaced = 0;
  while (minesPlaced < mineCount) {
    const row = Math.floor(Math.random() * rows);
    const col = Math.floor(Math.random() * cols);

    if (!newBoard[row][col].isMine && !excludedCells.has(`${row},${col}`)) {
      newBoard[row][col].isMine = true;
      minesPlaced++;
    }
  }

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (!newBoard[r][c].isMine) {
        const neighbors = getNeighbors(r, c, rows, cols);
        const count = neighbors.filter(([nr, nc]) => newBoard[nr][nc].isMine).length;
        newBoard[r][c].adjacentMines = count;
      }
    }
  }

  return newBoard;
};

export const revealCell = (
  board: Cell[][],
  row: number,
  col: number
): Cell[][] => {
  const rows = board.length;
  const cols = board[0].length;
  const newBoard = board.map(r => r.map(cell => ({ ...cell })));

  if (
    newBoard[row][col].isRevealed ||
    newBoard[row][col].isFlagged
  ) {
    return newBoard;
  }

  const queue: [number, number][] = [[row, col]];
  const visited = new Set<string>();

  while (queue.length > 0) {
    const [r, c] = queue.shift()!;
    const key = `${r},${c}`;

    if (visited.has(key)) continue;
    visited.add(key);

    if (newBoard[r][c].isRevealed || newBoard[r][c].isFlagged) continue;

    newBoard[r][c].isRevealed = true;

    if (newBoard[r][c].adjacentMines === 0 && !newBoard[r][c].isMine) {
      const neighbors = getNeighbors(r, c, rows, cols);
      neighbors.forEach(([nr, nc]) => {
        if (!visited.has(`${nr},${nc}`) && !newBoard[nr][nc].isFlagged) {
          queue.push([nr, nc]);
        }
      });
    }
  }

  return newBoard;
};

export const toggleFlag = (
  board: Cell[][],
  row: number,
  col: number
): Cell[][] => {
  const newBoard = board.map(r => r.map(cell => ({ ...cell })));
  if (!newBoard[row][col].isRevealed) {
    newBoard[row][col].isFlagged = !newBoard[row][col].isFlagged;
  }
  return newBoard;
};

export const checkWin = (board: Cell[][]): boolean => {
  return board.every(row =>
    row.every(cell => {
      if (cell.isMine) {
        return true;
      }
      return cell.isRevealed;
    })
  );
};

export const revealAllMines = (board: Cell[][]): Cell[][] => {
  return board.map(row =>
    row.map(cell => ({
      ...cell,
      isRevealed: cell.isMine ? true : cell.isRevealed
    }))
  );
};

export const countRemainingMines = (board: Cell[][], totalMines: number): number => {
  const flaggedCount = board.reduce(
    (count, row) => count + row.filter(cell => cell.isFlagged).length,
    0
  );
  return totalMines - flaggedCount;
};
