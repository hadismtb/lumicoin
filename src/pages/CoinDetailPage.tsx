import { useState } from "react";
import { useParams } from "react-router";
import SegmentedControl from "@/components/ui/SegmentedControl";
import Skeleton from "@/components/feedback/Skeleton";
import ErrorState from "@/components/feedback/ErrorState";
import CandlestickChart from "@/features/market/components/CandlestickChart";
import PriceChange from "@/features/market/components/PriceChange";
import { useCoinDetail } from "@/features/market/hooks/useCoinDetail";
import { useOhlc } from "@/features/market/hooks/useOhlc";
import { formatUsd } from "@/lib/formatters";

const RANGES = {
  "1D": 1,
  "1W": 7,
  "1M": 30,
  "1Y": 365,
} as const;

type Range = keyof typeof RANGES;

const rangeOptions = (Object.keys(RANGES) as Range[]).map((r) => ({
  value: r,
  label: r,
}));

export default function CoinDetailPage() {
  const { coinId } = useParams();
  const [range, setRange] = useState<Range>("1M");

  const detail = useCoinDetail(coinId);
  const ohlc = useOhlc(coinId, RANGES[range]);

  if (detail.isError) return <ErrorState onRetry={() => detail.refetch()} />;

  const data = detail.data;

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        {data ? (
          <>
            <img
              src={data.image.large}
              alt=""
              className="size-11 rounded-full"
            />
            <h1 className="font-display text-2xl">
              {data.name}{" "}
              <span className="text-base uppercase text-muted">
                {data.symbol}
              </span>
            </h1>
            <div className="ms-auto text-end">
              <p className="font-display text-2xl tabular-nums">
                {formatUsd(data.market_data.current_price.usd)}
              </p>
              <PriceChange
                value={data.market_data.price_change_percentage_24h}
              />
            </div>
          </>
        ) : (
          <Skeleton className="h-11 w-64" />
        )}
      </div>

      <div className="rounded-2xl border border-border bg-card p-5">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-display text-base">Price</h2>
          <SegmentedControl
            ariaLabel="Time range"
            options={rangeOptions}
            value={range}
            onChange={setRange}
          />
        </div>

        {ohlc.isError ? (
          <ErrorState onRetry={() => ohlc.refetch()} />
        ) : ohlc.data ? (
          <CandlestickChart candles={ohlc.data} />
        ) : (
          <Skeleton className="h-80 w-full" />
        )}
      </div>

      {/* تمرین ۱: کارت آمار (Market cap, Volume, Supply, ATH) */}
    </div>
  );
}
