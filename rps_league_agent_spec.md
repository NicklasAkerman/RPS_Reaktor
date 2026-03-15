# RPS Match Results Viewer – Frontend Specification

## 1. Project Goal

Build a **frontend web application** that consumes the RPS API and presents data for players and fans.

**Features:**

1. Viewing live results
2. Viewing the latest RPS match results
3. Viewing RPS match results on a given day
4. Viewing match results for a specific player
5. Today's leaderboard based on number of wins
6. Historical leaderboard based on number of wins for a specific date range

**Tech Stack:**

- Frontend: React + TypeScript
- UI Library: MUI (Material UI)
- Data Fetching: Axios (for `/history`)
- Live Streaming: `@microsoft/fetch-event-source` (for `/live`)
- State Management: Redux Toolkit

---

## 2. Commands

```bash
npm install       # install dependencies
npm run dev       # start local dev server
npm run build     # production build
npm run test      # run unit tests
npm run lint      # run ESLint
```

---

## 3. Project Structure

```
src/
├── api/
│   ├── historyApi.ts
│   └── liveApi.ts
├── components/
│   ├── LiveDashboardTable.tsx
│   ├── LatestMatchesTable.tsx
│   ├── DateMatchesTable.tsx
│   ├── PlayerHistoryTable.tsx
│   ├── LeaderboardTable.tsx
│   ├── DatePicker.tsx
│   └── PlayerSelector.tsx
├── store/
│   ├── index.ts
│   ├── matchesSlice.ts
│   ├── playersSlice.ts
│   └── filtersSlice.ts
├── types/
│   └── index.ts
├── utils/
│   └── rpsLogic.ts
├── App.tsx
└── main.tsx
```

---

## 4. Environment Configuration

Create a `.env` file in the project root:

```env
VITE_API_TOKEN=PLACEHOLDER
```

Replace `PLACEHOLDER` with the provided Bearer token.

Access the token in code:

```ts
const token = import.meta.env.VITE_API_TOKEN;
```

---

## 5. Endpoints & Authentication

### 5.1 Historical Data

`GET /history`

Returns a page of game data and a cursor for the next page.

**Example response:**

```json
{
  "data": [
    {
      "type": "GAME_RESULT",
      "gameId": "da38ecf32f4c6f50e862239",
      "time": 1773398813000,
      "playerA": { "name": "Arjun Silva", "played": "ROCK" },
      "playerB": { "name": "Aiko Garcia", "played": "ROCK" }
    }
  ],
  "cursor": "/history?cursor=4Zk-9FsyFIaR"
}
```

- Frontend displays **50 matches per page**
- **Pagination flow:**
  1. Fetch `/history`
  2. Append matches to store
  3. Use cursor to fetch the next page
  4. UI slices results into 50 matches per page

**Authorization header:**

```
Authorization: Bearer YOUR_TOKEN
```

---

### 5.2 Live Data

`GET /live`

Streams live game results via **Server-Sent Events (SSE)**.

**Example payload:**

```json
{
  "type": "GAME_RESULT",
  "gameId": "685784e0eff693092b06d5",
  "time": 1773403477000,
  "playerA": { "name": "Elena Okonkwo", "played": "PAPER" },
  "playerB": { "name": "Nia Mensah", "played": "PAPER" }
}
```

> ⚠️ **Never pass the token as a query parameter. Use headers instead.**

**Example SSE connection:**

```ts
import { fetchEventSource } from "@microsoft/fetch-event-source";

const controller = new AbortController();

fetchEventSource("https://assignments.reaktor.com/live", {
  headers: { Authorization: `Bearer ${token}` },
  signal: controller.signal,
  onmessage(ev) {
    const game = JSON.parse(ev.data);
    dispatch(addLiveMatch(enrichWithWinner(game)));
  },
});
```

**Abort when component unmounts:**

```ts
controller.abort();
```

---

## 6. Data Model

**Backend response:**

```json
{
  "type": "GAME_RESULT",
  "gameId": "ed777801aa0914c56ff0692a",
  "time": 1773389479000,
  "playerA": { "name": "Ingrid Müller", "played": "SCISSORS" },
  "playerB": { "name": "Elena Tanaka", "played": "PAPER" }
}
```

### 6.1 Derived Fields (Frontend)

```ts
type Move = "ROCK" | "PAPER" | "SCISSORS";

interface GameResult {
  gameId: string;
  time: number;
  playerA: { name: string; played: Move };
  playerB: { name: string; played: Move };
  winner: string | "DRAW";
  loser: string | null;
}
```

**RPS Logic:**

```ts
const determineWinner = (a: Move, b: Move): "A" | "B" | "DRAW" => {
  if (a === b) return "DRAW";

  if (
    (a === "ROCK" && b === "SCISSORS") ||
    (a === "SCISSORS" && b === "PAPER") ||
    (a === "PAPER" && b === "ROCK")
  ) {
    return "A";
  }

  return "B";
};
```

**Rules:**

- ROCK beats SCISSORS
- SCISSORS beats PAPER
- PAPER beats ROCK
- Same move → `"DRAW"`

---

## 7. State Management (Redux Toolkit)

### 7.1 Store Structure

```ts
interface AppState {
  liveMatches: GameResult[];

  historyMatches: GameResult[];
  historyCursor: string | null;

  historyPage: number;
  historyPageSize: number;

  players: Record<string, PlayerStats>;

  filters: {
    selectedDate?: string;
    selectedPlayer?: string;
    leaderboardRange?: { start: string; end: string };
  };
}
```

**Player Stats:**

```ts
interface PlayerStats {
  name: string;
  wins: number;
  losses: number;
  draws: number;
  winsByDate: Record<string, number>;
}
```

### 7.2 Actions

| Action                             | Description                                                |
| ---------------------------------- | ---------------------------------------------------------- |
| `addLiveMatch(game)`               | Append to `liveMatches`, update player stats incrementally |
| `addHistoryMatches(games, cursor)` | Append to `historyMatches`, store cursor                   |
| `setFilter(filter)`                | Update UI filters                                          |

---

## 8. Frontend Components (MUI)

| Component            | Description                       |
| -------------------- | --------------------------------- |
| `LiveDashboardTable` | Real-time table of live matches   |
| `LatestMatchesTable` | Historical matches (50 per page)  |
| `DateMatchesTable`   | Matches filtered by selected date |
| `PlayerHistoryTable` | Match history for specific player |
| `LeaderboardTable`   | Daily and historical leaderboard  |
| `DatePicker`         | MUI date picker                   |
| `PlayerSelector`     | Searchable player dropdown        |

---

## 9. Data Fetching

**Axios for `/history`:**

```ts
import axios from "axios";

const token = import.meta.env.VITE_API_TOKEN;

const api = axios.create({
  baseURL: "https://assignments.reaktor.com",
  headers: {
    Authorization: `Bearer ${token}`,
  },
});

export const fetchHistory = async (cursor?: string) => {
  const url = cursor || "/history";
  const { data } = await api.get(url);
  dispatch(addHistoryMatches(data.data, data.cursor));
};
```

**Pagination (UI):**

```ts
const PAGE_SIZE = 50;

const paginatedMatches = historyMatches.slice(
  historyPage * PAGE_SIZE,
  (historyPage + 1) * PAGE_SIZE,
);
```

---

## 10. Acceptance Criteria

- Live matches update in real time
- Bearer token is never passed in URL
- SSE connection closes correctly on unmount
- Historical matches load using cursor pagination
- UI shows 50 matches per page
- Load more uses next cursor
- Filtering by date works
- Filtering by player works
- Leaderboards show correct win counts
- RPS winner logic works correctly
