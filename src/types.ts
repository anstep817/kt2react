export type AppState = "idle" | "settings" | "game" | "results";

export type Mark = "x" | "o";

export type GameStatus = "x-move" | "o-move" | "x-wins" | "o-wins" | "draw";

export type Board = Array<Mark | null>;

export type Player = {
  name: string;
  emoji: string;
};

export type Players = {
  x: Player;
  o: Player;
};

export type SavedGame = {
  move: Mark;
  board: Board;
};
