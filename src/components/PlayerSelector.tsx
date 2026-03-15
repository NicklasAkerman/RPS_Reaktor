import { useMemo } from "react";
import { Autocomplete, TextField, Box, Button } from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "../store";
import { setSelectedPlayer } from "../store/filtersSlice";

const PlayerSelector = () => {
  const dispatch = useDispatch();
  const players = useSelector((state: RootState) => state.players.players);
  const selectedPlayer = useSelector((state: RootState) => state.filters.filters.selectedPlayer);

  const playerOptions = useMemo(() => {
    return Object.keys(players).sort();
  }, [players]);

  const handleChange = (_: React.SyntheticEvent, value: string | null) => {
    dispatch(setSelectedPlayer(value || undefined));
  };

  const handleClear = () => {
    dispatch(setSelectedPlayer(undefined));
  };

  return (
    <Box className="player-selector-wrapper">
      <Autocomplete
        key={selectedPlayer || "empty"}
        options={playerOptions}
        value={selectedPlayer || null}
        onChange={handleChange}
        sx={{ width: 300, bgcolor: "#d6dbdc" }}
        className="picker-input"
        renderInput={(params) => (
          <TextField {...params} label="Select Player" sx={{ bgcolor: "#d6dbdc" }} />
        )}
        getOptionLabel={(option) => option}
        filterOptions={(x) => x}
      />
      {selectedPlayer && (
        <Button variant="contained" onClick={handleClear}>
          Clear
        </Button>
      )}
    </Box>
  );
};

export default PlayerSelector;
