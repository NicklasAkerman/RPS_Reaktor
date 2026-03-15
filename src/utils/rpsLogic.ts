import type { Move, GameResult, RawGameResult } from "../types";

const VALID_MOVES = ["ROCK", "PAPER", "SCISSORS"];

export const isValidMove = (move: string): boolean => {
  return VALID_MOVES.includes(move.toUpperCase());
};

export const normalizeMove = (move: string): Move | null => {
  const normalized = move.toUpperCase();
  if (VALID_MOVES.includes(normalized)) {
    return normalized as Move;
  }
  return null;
};

export const determineWinner = (a: string, b: string): "A" | "B" | "DRAW" | "INVALID" => {
  const moveA = normalizeMove(a);
  const moveB = normalizeMove(b);

  if (!moveA || !moveB) return "INVALID";

  if (moveA === moveB) return "DRAW";

  if (
    (moveA === "ROCK" && moveB === "SCISSORS") ||
    (moveA === "SCISSORS" && moveB === "PAPER") ||
    (moveA === "PAPER" && moveB === "ROCK")
  ) {
    return "A";
  }

  return "B";
};

export const enrichWithWinner = (raw: RawGameResult): GameResult => {
  const result = determineWinner(raw.playerA.played, raw.playerB.played);
  let winner: string | "DRAW" | "NO_WINNER";
  let loser: string | null;

  if (result === "INVALID") {
    winner = "NO_WINNER";
    loser = null;
  } else if (result === "DRAW") {
    winner = "DRAW";
    loser = null;
  } else if (result === "A") {
    winner = raw.playerA.name;
    loser = raw.playerB.name;
  } else {
    winner = raw.playerB.name;
    loser = raw.playerA.name;
  }

  return {
    gameId: raw.gameId,
    time: raw.time,
    playerA: raw.playerA,
    playerB: raw.playerB,
    winner,
    loser,
  };
};

export const formatDate = (timestamp: number): string => {
  const date = new Date(timestamp);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
};

export const getTodayDate = (): string => {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
};

export const formatTime = (timestamp: number): string => {
  const date = new Date(timestamp);
  return date.toLocaleTimeString();
};

export const formatDateTime = (timestamp: number): string => {
  const date = new Date(timestamp);
  return date.toLocaleString();
};
