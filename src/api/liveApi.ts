import { fetchEventSource } from "@microsoft/fetch-event-source";
import { store } from "../store";
import { addLiveMatch, clearLiveMatches } from "../store/matchesSlice";
import { updatePlayerFromGame } from "../store/playersSlice";
import { enrichWithWinner } from "../utils/rpsLogic";

const token = import.meta.env.VITE_API_TOKEN;

let controller: AbortController | null = null;

export const startLiveStream = () => {
  if (controller) {
    controller.abort();
  }

  controller = new AbortController();

  fetchEventSource("https://assignments.reaktor.com/live", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
    signal: controller.signal,
    onmessage(ev) {
      if (!ev.data || ev.data.trim() === "") return;
      try {
        const game = JSON.parse(ev.data);
        const enriched = enrichWithWinner(game);
        store.dispatch(addLiveMatch(game));
        store.dispatch(updatePlayerFromGame(enriched));
      } catch (error) {
        console.error("Error parsing live game:", error);
      }
    },
    onerror(error) {
      console.error("SSE error:", error);
    },
  });
};

export const stopLiveStream = () => {
  if (controller) {
    controller.abort();
    controller = null;
  }
  store.dispatch(clearLiveMatches());
};
