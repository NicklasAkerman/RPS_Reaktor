import { Chip } from "@mui/material";
import { isValidMove } from "../../utils/rpsLogic";

interface MoveChipProps {
  move: string;
}

const MoveChip = ({ move }: MoveChipProps) => {
  const isValid = isValidMove(move);
  
  return (
    <Chip
      label={move}
      size="small"
      className={`move-badge ${isValid ? `move-${move.toLowerCase()}` : 'move-invalid'}`}
    />
  );
};

export default MoveChip;
