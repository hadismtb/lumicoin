import { useQuery } from "@tanstack/react-query";
import { getCoins } from "../api";

export function useCoins() {
  return useQuery({
    queryKey: ["coins", "markets"],
    queryFn: getCoins,
  });
}
