import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import type { PlayerStats, GameResult } from "../types";
import { formatDate } from "../utils/rpsLogic";

interface PlayersState {
  players: Record<string, PlayerStats>;
}

const initialState: PlayersState = {
  players: {},
};

const updatePlayerStatsFromGame = (
  players: Record<string, PlayerStats>,
  game: GameResult
): Record<string, PlayerStats> => {
  const dateKey = formatDate(game.time);
  const newPlayers = { ...players };

  [game.playerA.name, game.playerB.name].forEach((name) => {
    if (!newPlayers[name]) {
      newPlayers[name] = {
        name,
        wins: 0,
        losses: 0,
        draws: 0,
        winsByDate: {},
      };
    }
  });

  if (game.winner === "DRAW") {
    newPlayers[game.playerA.name].draws += 1;
    newPlayers[game.playerB.name].draws += 1;
  } else if (game.winner === game.playerA.name) {
    newPlayers[game.playerA.name].wins += 1;
    newPlayers[game.playerB.name].losses += 1;
    newPlayers[game.playerA.name].winsByDate[dateKey] =
      (newPlayers[game.playerA.name].winsByDate[dateKey] || 0) + 1;
  } else if (game.winner === game.playerB.name) {
    newPlayers[game.playerB.name].wins += 1;
    newPlayers[game.playerA.name].losses += 1;
    newPlayers[game.playerB.name].winsByDate[dateKey] =
      (newPlayers[game.playerB.name].winsByDate[dateKey] || 0) + 1;
  }

  return newPlayers;
};

const playersSlice = createSlice({
  name: "players",
  initialState,
  reducers: {
    updatePlayersFromMatches: (state, action: PayloadAction<GameResult[]>) => {
      let players = state.players;
      action.payload.forEach((game) => {
        players = updatePlayerStatsFromGame(players, game);
      });
      state.players = players;
    },
    updatePlayerFromGame: (state, action: PayloadAction<GameResult>) => {
      state.players = updatePlayerStatsFromGame(
        state.players,
        action.payload
      );
    },
  },
});

export const { updatePlayersFromMatches, updatePlayerFromGame } = playersSlice.actions;
export default playersSlice.reducer;
