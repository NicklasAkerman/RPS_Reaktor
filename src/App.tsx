import { useEffect, useState } from "react";
import { Container, Box, Typography, Alert, Tabs, Tab, LinearProgress } from "@mui/material";
import LiveDashboardTable from "./components/LiveDashboardTable";
import LatestMatchesTable from "./components/LatestMatchesTable";
import DateMatchesTable from "./components/DateMatchesTable";
import PlayerHistoryTable from "./components/PlayerHistoryTable";
import LeaderboardTable from "./components/LeaderboardTable";
import DatePickerComponent from "./components/DatePicker";
import PlayerSelector from "./components/PlayerSelector";
import { startLiveStream, stopLiveStream } from "./api/liveApi";
import { fetchAllHistory } from "./api/historyApi";
import "./theme.css";

interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}

const TabPanel = (props: TabPanelProps) => {
  const { children, value, index, ...other } = props;
  return (
    <div role="tabpanel" hidden={value !== index} {...other}>
      {value === index && <Box className="tab-panel">{children}</Box>}
    </div>
  );
};

function App() {
  const [loading, setLoading] = useState(true);
  const [loadingProgress, setLoadingProgress] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [tabValue, setTabValue] = useState(0);

  useEffect(() => {
    const initializeApp = async () => {
      try {
        await fetchAllHistory((loaded) => setLoadingProgress(loaded), 100);
        setLoading(false);
      } catch (err) {
        console.error("Failed to fetch history:", err);
        setError("Failed to load data. Please refresh later.");
        setLoading(false);
      }
    };

    initializeApp();
    startLiveStream();

    return () => {
      stopLiveStream();
    };
  }, []);

  return (
    <Container maxWidth="lg" className="app-container">
      <Typography variant="h3" gutterBottom align="center" className="app-title">
        <span className="title-r">R</span>
        <span className="title-p">P</span>
        <span className="title-s">S</span>
        {" "}<span className="title-league">League</span>
      </Typography>
      <Typography variant="subtitle1" gutterBottom align="center" className="app-subtitle">
        Rock Paper Scissors Match Results
      </Typography>

      {error && (
        <Alert severity="warning" className="error-alert">
          {error}
        </Alert>
      )}

      {loading && (
        <Box sx={{ mb: 2 }}>
          <Typography variant="body2" gutterBottom>
            Loading history... {loadingProgress > 0 && `${loadingProgress} pages loaded`}
          </Typography>
          <LinearProgress 
            sx={{ 
              height: 8, 
              borderRadius: 4,
              backgroundColor: 'var(--header-bg)',
              '& .MuiLinearProgress-bar': {
                backgroundColor: 'var(--accent)',
                borderRadius: 4,
              }
            }} 
          />
        </Box>
      )}

      <Tabs 
        value={tabValue} 
        onChange={(_, newValue) => setTabValue(newValue)}
        centered
        className="main-tabs"
      >
        <Tab label="Live" />
        <Tab label="Matches" />
        <Tab label="By Date" />
        <Tab label="By Player" />
        <Tab label="Leaderboard" />
      </Tabs>

      <TabPanel value={tabValue} index={0}>
        <LiveDashboardTable />
      </TabPanel>

      <TabPanel value={tabValue} index={1}>
        <LatestMatchesTable />
      </TabPanel>

      <TabPanel value={tabValue} index={2}>
        <DatePickerComponent />
        <DateMatchesTable />
      </TabPanel>

      <TabPanel value={tabValue} index={3}>
        <PlayerSelector />
        <PlayerHistoryTable />
      </TabPanel>

      <TabPanel value={tabValue} index={4}>
        <LeaderboardTable />
      </TabPanel>
    </Container>
  );
}

export default App;
