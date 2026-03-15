import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Typography,
} from "@mui/material";
import { useSelector } from "react-redux";
import type { RootState } from "../store";
import { formatDateTime } from "../utils/rpsLogic";
import MoveChip from "./common/MoveChip";
import ResultChip from "./common/ResultChip";

const DateMatchesTable = () => {
  const selectedDate = useSelector((state: RootState) => state.filters.filters.selectedDate);
  const historyMatches = useSelector((state: RootState) => state.matches.historyMatches);

  const filteredMatches = selectedDate
    ? historyMatches.filter((game) => {
        const date = new Date(game.time);
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, "0");
        const day = String(date.getDate()).padStart(2, "0");
        const gameDate = `${year}-${month}-${day}`;
        return gameDate === selectedDate;
      })
    : [];

  const sortedMatches = [...filteredMatches].sort((a, b) => b.time - a.time);

  return (
    <TableContainer component={Paper}>
      <Typography variant="h6" className="table-header">
        Matches on {selectedDate || "No date selected"}
      </Typography>
      <Table>
        <TableHead>
          <TableRow className="table-row-even">
            <TableCell><strong>Time</strong></TableCell>
            <TableCell><strong>Player A</strong></TableCell>
            <TableCell><strong>Move</strong></TableCell>
            <TableCell><strong>Player B</strong></TableCell>
            <TableCell><strong>Move</strong></TableCell>
            <TableCell><strong>Winner</strong></TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {sortedMatches.length === 0 ? (
            <TableRow>
              <TableCell colSpan={6} align="center">
                {selectedDate ? "No matches found for this date" : "Select a date to view matches"}
              </TableCell>
            </TableRow>
          ) : (
            sortedMatches.map((game, index) => (
              <TableRow key={game.gameId} className={index % 2 === 1 ? "table-row-even" : ""}>
                <TableCell>{formatDateTime(game.time)}</TableCell>
                <TableCell>{game.playerA.name}</TableCell>
                <TableCell>
                  <MoveChip move={game.playerA.played} />
                </TableCell>
                <TableCell>{game.playerB.name}</TableCell>
                <TableCell>
                  <MoveChip move={game.playerB.played} />
                </TableCell>
                <TableCell>
                  <ResultChip result={game.winner} />
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </TableContainer>
  );
};

export default DateMatchesTable;
