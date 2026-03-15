import { useMemo, useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Typography,
  Tabs,
  Tab,
  Box,
  TextField,
  Button,
} from "@mui/material";
import { useSelector, useDispatch } from "react-redux";
import type { RootState } from "../store";
import { getTodayDate } from "../utils/rpsLogic";
import { setLeaderboardRange } from "../store/filtersSlice";

interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}

const TabPanel = (props: TabPanelProps) => {
  const { children, value, index, ...other } = props;
  return (
    <div role="tabpanel" hidden={value !== index} {...other}>
      {value === index && <Box sx={{ p: 2 }}>{children}</Box>}
    </div>
  );
};

const LeaderboardTable = () => {
  const dispatch = useDispatch();
  const players = useSelector((state: RootState) => state.players.players);
  const leaderboardRange = useSelector(
    (state: RootState) => state.filters.filters.leaderboardRange
  );
  const [tabValue, setTabValue] = useState(0);
  const [startDate, setStartDate] = useState(leaderboardRange?.start || "");
  const [endDate, setEndDate] = useState(leaderboardRange?.end || "");

  const today = getTodayDate();

  const handleApplyRange = () => {
    if (startDate && endDate) {
      dispatch(setLeaderboardRange({ start: startDate, end: endDate }));
    }
  };

  const handleClearRange = () => {
    setStartDate("");
    setEndDate("");
    dispatch(setLeaderboardRange(undefined));
  };

  const leaderboard = useMemo(() => {
    const playerArray = Object.values(players);

    if (tabValue === 0) {
      return playerArray
        .filter((p) => (p.winsByDate[today] || 0) > 0)
        .map((p) => ({
          name: p.name,
          wins: p.winsByDate[today] || 0,
        }))
        .sort((a, b) => b.wins - a.wins);
    } else if (tabValue === 1) {
      const rangeStart = leaderboardRange?.start || "2024-01-01";
      const rangeEnd = leaderboardRange?.end || today;

      return playerArray
        .map((p) => {
          let totalWins = 0;
          Object.entries(p.winsByDate).forEach(([date, wins]) => {
            if (date >= rangeStart && date <= rangeEnd) {
              totalWins += wins;
            }
          });
          return {
            name: p.name,
            wins: totalWins,
          };
        })
        .filter((p) => p.wins > 0)
        .sort((a, b) => b.wins - a.wins);
    }

    return [];
  }, [players, tabValue, today, leaderboardRange]);

  return (
    <TableContainer component={Paper}>
      <Typography variant="h6" className="table-header">
        Leaderboard
      </Typography>
      <Tabs value={tabValue} onChange={(_, newValue) => setTabValue(newValue)} sx={{ borderBottom: 1, borderColor: "divider" }}>
        <Tab label="Today's Wins" />
        <Tab label="Historical Wins" />
      </Tabs>
      <TabPanel value={tabValue} index={0}>
        <Table>
          <TableHead>
            <TableRow className="table-row-even">
              <TableCell><strong>Rank</strong></TableCell>
              <TableCell><strong>Player</strong></TableCell>
              <TableCell><strong>Wins Today</strong></TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {leaderboard.length === 0 ? (
              <TableRow>
                <TableCell colSpan={3} align="center">
                  No wins today
                </TableCell>
              </TableRow>
            ) : (
              leaderboard.map((player, index) => (
                <TableRow key={player.name} className={index % 2 === 1 ? "table-row-even" : ""}>
                  <TableCell sx={{ fontWeight: index < 3 ? 700 : 400, color: index === 0 ? "#1ABC9C" : "inherit" }}>
                    {index + 1}
                  </TableCell>
                  <TableCell>{player.name}</TableCell>
                  <TableCell sx={{ fontWeight: 600, color: "#1ABC9C" }}>{player.wins}</TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </TabPanel>
      <TabPanel value={tabValue} index={1}>
        <Box className="date-picker-wrapper">
          <TextField
            label="Start Date"
            type="date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
            InputLabelProps={{ shrink: true }}
            size="small"
            className="picker-input"
          />
          <TextField
            label="End Date"
            type="date"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
            InputLabelProps={{ shrink: true }}
            size="small"
            className="picker-input"
          />
          <Button variant="contained" onClick={handleApplyRange}>
            Apply
          </Button>
          <Button variant="contained" onClick={handleClearRange}>
            Clear
          </Button>
        </Box>
        <Table>
          <TableHead>
            <TableRow className="table-row-even">
              <TableCell><strong>Rank</strong></TableCell>
              <TableCell><strong>Player</strong></TableCell>
              <TableCell><strong>Total Wins</strong></TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {leaderboard.length === 0 ? (
              <TableRow>
                <TableCell colSpan={3} align="center">
                  No historical data available
                </TableCell>
              </TableRow>
            ) : (
              leaderboard.map((player, index) => (
                <TableRow key={player.name} className={index % 2 === 1 ? "table-row-even" : ""}>
                  <TableCell sx={{ fontWeight: index < 3 ? 700 : 400, color: index === 0 ? "#1ABC9C" : "inherit" }}>
                    {index + 1}
                  </TableCell>
                  <TableCell>{player.name}</TableCell>
                  <TableCell sx={{ fontWeight: 600, color: "#1ABC9C" }}>{player.wins}</TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </TabPanel>
    </TableContainer>
  );
};

export default LeaderboardTable;
