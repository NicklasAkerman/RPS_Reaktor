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
import { formatTime } from "../utils/rpsLogic";
import MoveChip from "./common/MoveChip";
import ResultChip from "./common/ResultChip";

const LiveDashboardTable = () => {
  const liveMatches = useSelector((state: RootState) => state.matches.liveMatches);

  return (
    <TableContainer component={Paper}>
      <Typography variant="h6" className="table-header">
        Live Matches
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
          {liveMatches.length === 0 ? (
            <TableRow>
              <TableCell colSpan={6} align="center">
                No live matches yet. Waiting for games...
              </TableCell>
            </TableRow>
          ) : (
            liveMatches.map((game, index) => (
              <TableRow key={game.gameId} className={index % 2 === 1 ? "table-row-even" : ""}>
                <TableCell>{formatTime(game.time)}</TableCell>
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

export default LiveDashboardTable;
