import { fetchJson } from "@/lib/api";
import type {Coin, Candle, CoinDetail} from "./types";
import type {UTCTimestamp} from "lightweight-charts";

export function getCoins() {
  return fetchJson<Coin[]>(
    "/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=50&page=1&sparkline=true&price_change_percentage=24h",
  );
}

export function getCoinDetail(id: string) {
  return fetchJson<CoinDetail>(
      `/coins/${id}?localization=false&tickers=false&community_data=false&developer_data=false&sparkline=false`,
  )
}

type RawCandle = [number, number, number, number, number]

export async function getOhlc(id: string, days: number): Promise<Candle[]> {
  const raw = await fetchJson<RawCandle[]>(
      `/coins/${id}/ohlc?vs_currency=usd&days=${days}`,
  )

  const byTime = new Map<number, Candle>()
  for (const [ms, open, high, low, close] of raw) {
    const time = Math.floor(ms / 1000) as UTCTimestamp
    byTime.set(time, { time, open, high, low, close })
  }
  return [...byTime.values()].sort((a, b) => a.time - b.time)
}
