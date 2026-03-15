import { useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Typography,
  Button,
  TextField,
  Box,
} from "@mui/material";
import { useSelector, useDispatch } from "react-redux";
import type { RootState } from "../store";
import { setHistoryPage } from "../store/matchesSlice";
import { formatDateTime } from "../utils/rpsLogic";
import MoveChip from "./common/MoveChip";
import ResultChip from "./common/ResultChip";

const LatestMatchesTable = () => {
  const dispatch = useDispatch();
  const { historyMatches, historyPage, historyPageSize } = useSelector(
    (state: RootState) => state.matches
  );
  const [jumpToPage, setJumpToPage] = useState("");

  const sortedMatches = [...historyMatches].sort((a, b) => b.time - a.time);

  const totalPages = Math.ceil(sortedMatches.length / historyPageSize);
  const paginatedMatches = sortedMatches.slice(
    historyPage * historyPageSize,
    (historyPage + 1) * historyPageSize
  );

  const handleJumpToPage = () => {
    const pageNum = parseInt(jumpToPage, 10);
    if (!isNaN(pageNum) && pageNum >= 1 && pageNum <= totalPages) {
      dispatch(setHistoryPage(pageNum - 1));
      setJumpToPage("");
    }
  };

  return (
    <TableContainer component={Paper}>
      <Typography variant="h6" className="table-header">
        Latest Match Results
      </Typography>
      <Table>
        <TableHead>
          <TableRow className="table-row-even">
            <TableCell><strong>Date/Time</strong></TableCell>
            <TableCell><strong>Player A</strong></TableCell>
            <TableCell><strong>Move</strong></TableCell>
            <TableCell><strong>Player B</strong></TableCell>
            <TableCell><strong>Move</strong></TableCell>
            <TableCell><strong>Winner</strong></TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {paginatedMatches.length === 0 ? (
            <TableRow>
              <TableCell colSpan={6} align="center">
                No matches found
              </TableCell>
            </TableRow>
          ) : (
            paginatedMatches.map((game, index) => (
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
      <Box className="pagination-box">
        <Box className="pagination-buttons">
          <Button
            disabled={historyPage === 0}
            onClick={() => dispatch(setHistoryPage(historyPage - 1))}
          >
            Previous
          </Button>
          <Button
            disabled={historyPage >= totalPages - 1}
            onClick={() => dispatch(setHistoryPage(historyPage + 1))}
          >
            Next
          </Button>
        </Box>
        
        <Box className="pagination-input">
          <TextField
            size="small"
            type="number"
            placeholder={`1-${totalPages}`}
            value={jumpToPage}
            onChange={(e) => setJumpToPage(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleJumpToPage()}
            className="page-input"
            sx={{ width: 100 }}
            inputProps={{ min: 1, max: totalPages }}
          />
          <Button size="small" onClick={handleJumpToPage}>
            Go
          </Button>
        </Box>

        <Typography className="pagination-info">
          Page {historyPage + 1} of {totalPages}
        </Typography>
      </Box>
    </TableContainer>
  );
};

export default LatestMatchesTable;
