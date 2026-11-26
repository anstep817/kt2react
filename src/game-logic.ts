import type { Board } from "@/types";

const wins = ["012", "345", "678", "036", "147", "258", "048", "246"];

export function blankBoard(): Board {
  const board: Board = [];
  for (let i = 0; i < 9; i++) board.push(null);
  return board;
}

export function winLine(board: Board): number[] {
  for (let i = 0; i < wins.length; i++) {
    const a = Number(wins[i][0]);
    const b = Number(wins[i][1]);
    const c = Number(wins[i][2]);
    if (board[a] && board[a] === board[b] && board[b] === board[c]) {
      return [a, b, c];
    }
  }
  return [];
}

export function boardFull(board: Board): boolean {
  for (let i = 0; i < board.length; i++) {
    if (board[i] === null) return false;
  }
  return true;
}
