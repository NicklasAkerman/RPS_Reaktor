import { Chip } from "@mui/material";

interface ResultChipProps {
  result: string;
}

const ResultChip = ({ result }: ResultChipProps) => {
  return (
    <Chip
      label={result}
      size="small"
      variant="outlined"
      className={`winner-badge result-${result.toLowerCase()}`}
    />
  );
};

export default ResultChip;
