import { configureStore } from "@reduxjs/toolkit";
import matchesReducer from "./matchesSlice";
import playersReducer from "./playersSlice";
import filtersReducer from "./filtersSlice";

export const store = configureStore({
  reducer: {
    matches: matchesReducer,
    players: playersReducer,
    filters: filtersReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ["matches/addHistoryMatches"],
      },
    }),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
