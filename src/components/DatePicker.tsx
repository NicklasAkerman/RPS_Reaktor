import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "../store";
import { setSelectedDate } from "../store/filtersSlice";
import { Box, Button } from "@mui/material";

const DatePickerComponent = () => {
  const dispatch = useDispatch();
  const selectedDate = useSelector((state: RootState) => state.filters.filters.selectedDate);
  
  const handleDateChange = (newDate: Date | null) => {
    if (newDate) {
      const year = newDate.getFullYear();
      const month = String(newDate.getMonth() + 1).padStart(2, "0");
      const day = String(newDate.getDate()).padStart(2, "0");
      const formatted = `${year}-${month}-${day}`;
      dispatch(setSelectedDate(formatted));
    } else {
      dispatch(setSelectedDate(undefined));
    }
  };

  const handleClear = () => {
    dispatch(setSelectedDate(undefined));
  };

  return (
    <LocalizationProvider dateAdapter={AdapterDateFns}>
      <Box className="date-picker-wrapper">
        <DatePicker
          label="Select Date"
          value={selectedDate ? new Date(selectedDate + "T12:00:00") : null}
          onChange={handleDateChange}
          className="picker-input"
        />
        {selectedDate && (
          <Button variant="contained" onClick={handleClear}>
            Clear
          </Button>
        )}
      </Box>
    </LocalizationProvider>
  );
};

export default DatePickerComponent;
