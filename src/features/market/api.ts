import { fetchJson } from "@/lib/api";
import type { Coin } from "./types";

export function getCoins() {
  return fetchJson<Coin[]>(
    "/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=50&page=1&sparkline=true&price_change_percentage=24h",
  );
}
