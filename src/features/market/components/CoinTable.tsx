import { formatCompactUsd, formatUsd } from "@/lib/formatters";
import type { Coin } from "../types";
import PriceChange from "./PriceChange";
import Skeleton from "@/components/feedback/Skeleton.tsx";
import Sparkline from "@/features/market/components/Sparkline.tsx";
import { Link } from "react-router";

type Props = {
  coins: Coin[];
  isLoading: boolean;
};

export default function CoinTable({ coins, isLoading = false }: Props) {
  return (
    <div
      aria-busy={isLoading}
      className="overflow-x-auto rounded-2xl border border-border bg-card"
    >
      <table className="w-full text-sm">
        <thead>
          <tr className="text-start text-muted">
            <th scope="col" className="p-3 text-start font-medium">
              #
            </th>
            <th scope="col" className="p-3 text-start font-medium">
              Coin
            </th>
            <th scope="col" className="p-3 text-end font-medium">
              Price
            </th>
            <th scope="col" className="p-3 text-end font-medium">
              24h
            </th>
            <th scope="col" className="p-3 text-end font-medium">
              7d
            </th>
            <th scope="col" className="p-3 text-end font-medium">
              Market cap
            </th>
          </tr>
        </thead>
        <tbody>
          {isLoading
            ? Array.from({ length: 9 }).map((_, i) => (
                <CoinRowSkeleton key={i} />
              ))
            : coins.map((coin) => <CoinRow key={coin.id} coin={coin} />)}
        </tbody>
      </table>
    </div>
  );
}

function CoinRow({ coin }: { coin: Coin }) {
  const prices = coin.sparkline_in_7d?.price;

  return (
    <tr key={coin.id} className="border-t border-border">
      <td className="p-3 text-muted">{coin.market_cap_rank}</td>
      <td className="p-3">
        <div className="flex items-center gap-3">
          <img src={coin.image} alt="" className="size-7 rounded-full" />
          <Link to={`/market/${coin.id}`} className="font-medium">
            {coin.name}
          </Link>
          <span className="text-xs uppercase text-muted">{coin.symbol}</span>
        </div>
      </td>
      <td className="p-3 text-end tabular-nums">
        {formatUsd(coin.current_price)}
      </td>
      <td className="p-3 text-end tabular-nums">
        <PriceChange value={coin.price_change_percentage_24h} />
      </td>
      <td className="p-3">
        {prices && prices.length > 1 ? (
          <Sparkline
            prices={prices}
            up={prices[prices.length - 1] >= prices[0]}
          />
        ) : (
          <span className="block text-end text-muted">—</span>
        )}
      </td>
      <td className="p-3 text-end tabular-nums">
        {formatCompactUsd(coin.market_cap)}
      </td>
    </tr>
  );
}

function CoinRowSkeleton() {
  return (
    <tr className="border-t border-border">
      <td className="p-3">
        <Skeleton className="h-4 w-5" />
      </td>
      <td className="p-3">
        <div className="flex items-center gap-3">
          <Skeleton className="size-7 rounded-full" />
          <Skeleton className="h-4 w-28" />
        </div>
      </td>
      <td className="p-3">
        <Skeleton className="ms-auto h-4 w-20" />
      </td>
      <td className="p-3">
        <Skeleton className="ms-auto h-4 w-14" />
      </td>
      <td className="p-3">
        <Skeleton className="ms-auto h-7 w-[90px]" />
      </td>
      <td className="p-3">
        <Skeleton className="ms-auto h-4 w-16" />
      </td>
    </tr>
  );
}
