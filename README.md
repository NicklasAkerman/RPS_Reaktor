# RPS League

Rock Paper Scissors match result tracking application.

![Live matches](https://github.com/NicklasAkerman/RPS_Reaktor/blob/master/Live.png?raw=true)

## Features

- **Live** - Real-time match streaming (shows immediately)
- **Matches** - Latest matches from loaded history
- **By Date** - Filter matches by date (client-side from loaded data)
- **By Player** - Filter matches by player
- **Leaderboard** - Today's and historical wins

## Tech Stack

- React + TypeScript + Vite
- Material-UI v7
- Redux Toolkit
- Axios + @microsoft/fetch-event-source (SSE)

## Getting Started

### Install dependencies

```bash
npm install
```

### Configure API token

Create `.env` file:

```env
VITE_API_TOKEN=your_token_here
```

### Run development server

```bash
npm run dev
```

### Build for production

```bash
npm run build
```

## Project Structure

```
src/
├── api/              # API services (history, live)
├── components/       # React components
│   ├── common/      # Shared components (MoveChip, ResultChip)
│   └── *.tsx        # Page components
├── store/           # Redux slices
├── types/           # TypeScript types
├── utils/           # Utilities (RPS logic)
└── theme.css       # Global styles
```

## Behavior

- **Live tab** shows immediately on app start
- **History data** loads in background while app is running
- **Date filtering** is done client-side from loaded history data
- **Rate limiting** is handled automatically with retry logic (20 retries with exponential backoff)
- **Batch loading** - History loads in batches of 500 games

## License

MIT
