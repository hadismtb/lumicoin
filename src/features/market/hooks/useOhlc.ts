import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { getOhlc } from "../api";

export function useOhlc(id: string | undefined, days: number) {
  return useQuery({
    queryKey: ["coins", id, "ohlc", days],
    queryFn: () => getOhlc(id!, days),
    enabled: Boolean(id),
    staleTime: 5 * 60_000,
    placeholderData: keepPreviousData,
  });
}
