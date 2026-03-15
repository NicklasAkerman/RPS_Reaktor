import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import type { Filters } from "../types";

interface FiltersState {
  filters: Filters;
}

const initialState: FiltersState = {
  filters: {},
};

const filtersSlice = createSlice({
  name: "filters",
  initialState,
  reducers: {
    setSelectedDate: (state, action: PayloadAction<string | undefined>) => {
      state.filters.selectedDate = action.payload;
    },
    setSelectedPlayer: (state, action: PayloadAction<string | undefined>) => {
      state.filters.selectedPlayer = action.payload;
    },
    setLeaderboardRange: (
      state,
      action: PayloadAction<{ start: string; end: string } | undefined>
    ) => {
      state.filters.leaderboardRange = action.payload;
    },
  },
});

export const { setSelectedDate, setSelectedPlayer, setLeaderboardRange } =
  filtersSlice.actions;
export default filtersSlice.reducer;
