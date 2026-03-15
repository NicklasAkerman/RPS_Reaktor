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

const PlayerHistoryTable = () => {
  const selectedPlayer = useSelector(
    (state: RootState) => state.filters.filters.selectedPlayer
  );
  const historyMatches = useSelector((state: RootState) => state.matches.historyMatches);

  const filteredMatches = selectedPlayer
    ? historyMatches.filter(
        (game) =>
          game.playerA.name === selectedPlayer || game.playerB.name === selectedPlayer
      )
    : [];

  const sortedMatches = [...filteredMatches].sort((a, b) => b.time - a.time);

  const getResult = (winner: string): string => {
    if (winner === "DRAW") return "DRAW";
    if (winner === "NO_WINNER") return "NO_WINNER";
    return winner === selectedPlayer ? "WIN" : "LOSS";
  };

  return (
    <TableContainer component={Paper} key={selectedPlayer || "no-player"}>
      <Typography variant="h6" className="table-header">
        {selectedPlayer ? `${selectedPlayer}'s Match History` : "Select a player to view history"}
      </Typography>
      <Table>
        <TableHead>
          <TableRow className="table-row-even">
            <TableCell><strong>Date/Time</strong></TableCell>
            <TableCell><strong>Player A</strong></TableCell>
            <TableCell><strong>Move</strong></TableCell>
            <TableCell><strong>Player B</strong></TableCell>
            <TableCell><strong>Move</strong></TableCell>
            <TableCell><strong>Result</strong></TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {sortedMatches.length === 0 ? (
            <TableRow>
              <TableCell colSpan={6} align="center">
                {selectedPlayer
                  ? "No matches found for this player"
                  : "Select a player to view their matches"}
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
                  <ResultChip result={getResult(game.winner)} />
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </TableContainer>
  );
};

export default PlayerHistoryTable;
