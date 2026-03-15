import axios from "axios";
import type { HistoryResponse, RawGameResult } from "../types";
import { store } from "../store";
import { addHistoryMatches } from "../store/matchesSlice";
import { updatePlayersFromMatches } from "../store/playersSlice";
import { enrichWithWinner } from "../utils/rpsLogic";

const token = import.meta.env.VITE_API_TOKEN;

const api = axios.create({
  baseURL: "https://assignments.reaktor.com",
  headers: {
    Authorization: `Bearer ${token}`,
  },
});

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

const MAX_RETRIES = 20;
const INITIAL_DELAY = 500;
const MAX_DELAY = 30000;
const BATCH_SIZE = 500;

export const fetchHistory = async (cursor?: string, retries = MAX_RETRIES): Promise<HistoryResponse> => {
  const url = cursor || "/history";
  
  try {
    const { data } = await api.get<HistoryResponse>(url);
    return data;
  } catch (error) {
    const status = axios.isAxiosError(error) ? error.response?.status : 0;
    if ((status === 429 || status === 500 || status === 503) && retries > 0) {
      const delay = Math.min(INITIAL_DELAY * Math.pow(2, MAX_RETRIES - retries), MAX_DELAY);
      console.log(`Server error (${status}). Retrying in ${delay}ms... (${retries} retries left)`);
      await sleep(delay);
      return fetchHistory(cursor, retries - 1);
    }
    console.error("Error fetching history:", error);
    throw error;
  }
};

export const fetchAllHistory = async (
  onProgress?: (loaded: number) => void,
  delayMs: number = 500
) => {
  let cursor: string | undefined;
  let hasMore = true;
  let loaded = 0;
  let consecutiveErrors = 0;
  const buffer: RawGameResult[] = [];

  while (hasMore) {
    try {
      const result = await fetchHistory(cursor);
      cursor = result.cursor;
      hasMore = !!cursor;
      loaded++;
      consecutiveErrors = 0;
      
      buffer.push(...result.data);
      
      if (buffer.length >= BATCH_SIZE || !hasMore) {
        const enriched = buffer.map((game) => enrichWithWinner(game));
        store.dispatch(updatePlayersFromMatches(enriched));
        store.dispatch(addHistoryMatches({ games: buffer, cursor: cursor || null }));
        if (onProgress) onProgress(loaded);
        buffer.length = 0;
      }
      
      if (hasMore && delayMs > 0) {
        await sleep(delayMs);
      }
    } catch (error) {
      consecutiveErrors++;
      console.error(`Error on page ${loaded + 1}, attempt ${consecutiveErrors}:`, error);
      
      if (consecutiveErrors >= 5) {
        console.error("Too many consecutive errors, stopping fetch");
        if (buffer.length > 0) {
          const enriched = buffer.map((game) => enrichWithWinner(game));
          store.dispatch(updatePlayersFromMatches(enriched));
          store.dispatch(addHistoryMatches({ games: buffer, cursor: cursor || null }));
        }
        throw error;
      }
      
      await sleep(2000);
    }
  }
};
