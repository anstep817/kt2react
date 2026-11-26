import { createContext, useContext, useEffect, useReducer, useState, type ReactNode } from "react";

import { blankBoard, boardFull, winLine } from "@/game-logic";
import type { AppState, Board, GameStatus, Mark, Players, SavedGame } from "@/types";

const basePlayers: Players = {
  x: { name: "Первый", emoji: "🔥" },
  o: { name: "Второй", emoji: "❄️" },
};

type GameState = {
  board: Board;
  status: GameStatus;
};

type GameAction =
  | { type: "move"; index: number }
  | { type: "reset" }
  | { type: "load"; saved: SavedGame };

const startState: GameState = {
  board: blankBoard(),
  status: "x-move",
};

function play(state: GameState, action: GameAction): GameState {
  if (action.type === "reset") return startState;

  if (action.type === "load") {
    return {
      board: action.saved.board.slice(),
      status: action.saved.move === "x" ? "x-move" : "o-move",
    };
  }

  const { board, status } = state;
  if (status !== "x-move" && status !== "o-move") return state;
  if (action.index < 0 || action.index > 8) return state;
  if (board[action.index]) return state;

  const mark: Mark = status === "x-move" ? "x" : "o";
  const next = board.slice();
  next[action.index] = mark;

  if (winLine(next).length > 0) {
    return { board: next, status: mark === "x" ? "x-wins" : "o-wins" };
  }
  if (boardFull(next)) {
    return { board: next, status: "draw" };
  }
  return { board: next, status: mark === "x" ? "o-move" : "x-move" };
}

function writeGame(state: GameState) {
  if (state.status === "x-wins" || state.status === "o-wins" || state.status === "draw") {
    localStorage.removeItem("xo__game");
    return;
  }
  if (!state.board.some((cell) => cell)) return;

  const move: Mark = state.status === "o-move" ? "o" : "x";
  const saved: SavedGame = { move, board: state.board };
  localStorage.setItem("xo__game", JSON.stringify(saved));
}

type XoData = {
  screen: AppState;
  go: (next: AppState) => void;
  players: Players;
  savePlayers: (next: Players) => void;
  board: Board;
  status: GameStatus;
  move: (index: number) => void;
  reset: () => void;
  loadGame: () => void;
};

const XoCtx = createContext<XoData | null>(null);

export function useXo() {
  const value = useContext(XoCtx);
  if (!value) {
    throw new Error("useXo вне провайдера");
  }
  return value;
}

function readPlayers(): Players {
  const raw = localStorage.getItem("xo__players");
  if (!raw) return basePlayers;

  try {
    const data = JSON.parse(raw) as Players;
    if (!data?.x?.name || !data?.o?.name) return basePlayers;
    return {
      x: { name: data.x.name, emoji: data.x.emoji || basePlayers.x.emoji },
      o: { name: data.o.name, emoji: data.o.emoji || basePlayers.o.emoji },
    };
  } catch {
    return basePlayers;
  }
}

export function readSaved(): SavedGame | null {
  const raw = localStorage.getItem("xo__game");
  if (!raw) return null;

  try {
    const data = JSON.parse(raw) as SavedGame;
    if (data.move !== "x" && data.move !== "o") return null;
    if (!Array.isArray(data.board) || data.board.length !== 9) return null;
    if (!data.board.some((cell) => cell)) return null;
    return data;
  } catch {
    return null;
  }
}

export function GameContext({ children }: { children: ReactNode }) {
  const [screen, go] = useState<AppState>("idle");
  const [players, setPlayers] = useState<Players>(readPlayers);
  const [game, send] = useReducer(play, startState);

  useEffect(() => {
    if (screen !== "game") return;
    writeGame(game);
  }, [screen, game]);

  const savePlayers = (next: Players) => {
    setPlayers(next);
    localStorage.setItem("xo__players", JSON.stringify(next));
  };

  const move = (index: number) => {
    send({ type: "move", index });
  };

  const reset = () => {
    send({ type: "reset" });
    localStorage.removeItem("xo__game");
  };

  const loadGame = () => {
    const saved = readSaved();
    if (!saved) return;
    send({ type: "load", saved });
  };

  const value: XoData = {
    screen,
    go,
    players,
    savePlayers,
    board: game.board,
    status: game.status,
    move,
    reset,
    loadGame,
  };

  return <XoCtx.Provider value={value}>{children}</XoCtx.Provider>;
}
