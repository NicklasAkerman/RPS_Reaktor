import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import type { GameResult, RawGameResult } from "../types";
import { enrichWithWinner } from "../utils/rpsLogic";

interface MatchesState {
  liveMatches: GameResult[];
  historyMatches: GameResult[];
  historyCursor: string | null;
  historyPage: number;
  historyPageSize: number;
}

const initialState: MatchesState = {
  liveMatches: [],
  historyMatches: [],
  historyCursor: null,
  historyPage: 0,
  historyPageSize: 20,
};

const matchesSlice = createSlice({
  name: "matches",
  initialState,
  reducers: {
    addLiveMatch: (state, action: PayloadAction<RawGameResult>) => {
      const gameId = action.payload.gameId;
      if (state.liveMatches.some((m) => m.gameId === gameId)) return;
      const enriched = enrichWithWinner(action.payload);
      state.liveMatches.unshift(enriched);
    },
    addHistoryMatches: (
      state,
      action: PayloadAction<{ games: RawGameResult[]; cursor: string | null }>
    ) => {
      const { games, cursor } = action.payload;
      const existingIds = new Set(state.historyMatches.map((g) => g.gameId));
      const newGames = games.filter((g) => !existingIds.has(g.gameId));
      const enriched = newGames.map(enrichWithWinner);
      state.historyMatches.push(...enriched);
      state.historyCursor = cursor;
    },
    setHistoryPage: (state, action: PayloadAction<number>) => {
      state.historyPage = action.payload;
    },
    clearLiveMatches: (state) => {
      state.liveMatches = [];
    },
  },
});

export const { addLiveMatch, addHistoryMatches, setHistoryPage, clearLiveMatches } =
  matchesSlice.actions;
export default matchesSlice.reducer;
