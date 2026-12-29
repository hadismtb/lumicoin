import { useCoins } from "@/features/market/hooks/useCoins";
import CoinTable from "@/features/market/components/CoinTable";
import ErrorState from "@/components/feedback/ErrorState";

export default function MarketPage() {
  const { data, isPending, isError, refetch } = useCoins();

  // if (isPending) return <div>Pleas wait</div>;
  if (isError) return <ErrorState onRetry={() => refetch()} />;

  return (
    <div className="space-y-4">
      <h1 className="font-display text-2xl">Market</h1>
      <CoinTable coins={data ?? []} isLoading={isPending} />
    </div>
  );
}
