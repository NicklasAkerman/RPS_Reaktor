export type Move = "ROCK" | "PAPER" | "SCISSORS";

export interface Player {
  name: string;
  played: string;
}

export interface RawGameResult {
  type: string;
  gameId: string;
  time: number;
  playerA: Player;
  playerB: Player;
}

export interface GameResult {
  gameId: string;
  time: number;
  playerA: Player;
  playerB: Player;
  winner: string | "DRAW" | "NO_WINNER";
  loser: string | null;
}

export interface PlayerStats {
  name: string;
  wins: number;
  losses: number;
  draws: number;
  winsByDate: Record<string, number>;
}

export interface HistoryResponse {
  data: RawGameResult[];
  cursor: string;
}

export interface Filters {
  selectedDate?: string;
  selectedPlayer?: string;
  leaderboardRange?: { start: string; end: string };
}

export interface AppState {
  liveMatches: GameResult[];
  historyMatches: GameResult[];
  historyCursor: string | null;
  historyPage: number;
  historyPageSize: number;
  players: Record<string, PlayerStats>;
  filters: Filters;
}
