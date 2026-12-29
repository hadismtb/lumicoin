type Props = { prices: number[]; up: boolean };

const WIDTH = 90;
const HEIGHT = 28;
const PADDING = 2;

export default function Sparkline({ prices, up }: Props) {
  if (prices.length < 2) return null;

  const min = Math.min(...prices);
  const max = Math.max(...prices);
  const range = max - min || 1;

  const points = prices
    .map((price, i) => {
      const x = (i / (prices.length - 1)) * WIDTH;
      const normalized = (price - min) / range;
      const y = PADDING + (1 - normalized) * (HEIGHT - PADDING * 2);
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(" ");

  return (
    <svg
      width={WIDTH}
      height={HEIGHT}
      viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
      className="ms-auto block"
      aria-hidden="true"
    >
      <polyline
        points={points}
        fill="none"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={up ? "stroke-up" : "stroke-down"}
      />
    </svg>
  );
}
