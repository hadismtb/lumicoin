import { useQuery } from "@tanstack/react-query";
import { getCoinDetail } from "../api";

export function useCoinDetail(id: string | undefined) {
  return useQuery({
    queryKey: ["coins", id, "detail"],
    queryFn: () => getCoinDetail(id!),
    enabled: Boolean(id),
  });
}
