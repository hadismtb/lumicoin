export default function PriceChange({ value }: { value: number | null }) {
  if (value === null) return <span className="text-muted">—</span>;

  const up = value >= 0;
  return (
    <span className={up ? "text-up" : "text-down"}>
      {up ? "▲" : "▼"} {Math.abs(value).toFixed(1)}%
    </span>
  );
}
