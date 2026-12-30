import { useEffect, useRef } from "react";
import {
  CandlestickSeries,
  ColorType,
  createChart,
  type IChartApi,
  type ISeriesApi,
} from "lightweight-charts";
import { useTheme } from "@/hooks/useTheme";
import type { Candle } from "../types";

const cssVar = (name: string) =>
  getComputedStyle(document.documentElement).getPropertyValue(name).trim();

export default function CandlestickChart({ candles }: { candles: Candle[] }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const chartRef = useRef<IChartApi | null>(null);
  const seriesRef = useRef<ISeriesApi<"Candlestick"> | null>(null);
  const { theme } = useTheme();

  // 1.CREATE CHART
  useEffect(() => {
    const chart = createChart(containerRef.current!, {
      autoSize: true,
      timeScale: { timeVisible: true },
    });
    chartRef.current = chart;
    seriesRef.current = chart.addSeries(CandlestickSeries);

    return () => {
      chart.remove();
      chartRef.current = null;
      seriesRef.current = null;
    };
  }, []);

  // 2.THEME
  useEffect(() => {
    chartRef.current?.applyOptions({
      layout: {
        background: { type: ColorType.Solid, color: cssVar("--card") },
        textColor: cssVar("--muted"),
      },
      grid: {
        vertLines: { color: cssVar("--border") },
        horzLines: { color: cssVar("--border") },
      },
      rightPriceScale: { borderColor: cssVar("--border") },
      timeScale: { borderColor: cssVar("--border") },
    });
    seriesRef.current?.applyOptions({
      upColor: cssVar("--up"),
      downColor: cssVar("--down"),
      wickUpColor: cssVar("--up"),
      wickDownColor: cssVar("--down"),
      borderVisible: false,
    });
  }, [theme]);

  // 3.DATA
  useEffect(() => {
    seriesRef.current?.setData(candles);
    chartRef.current?.timeScale().fitContent();
  }, [candles]);

  return <div ref={containerRef} className="h-80 w-full" />;
}
