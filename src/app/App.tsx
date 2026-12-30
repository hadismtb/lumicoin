import { Routes, Route } from "react-router";
import AppShell from "@/components/layout/AppShell";
import Placeholder from "@/pages/Placeholder";
import NotFound from "@/pages/NotFound.tsx";

import MarketPage from "@/pages/MarketPage.tsx";
import CoinsPage from "@/pages/CoinDetailPage.tsx";

export default function App() {
  return (
    <Routes>
      <Route element={<AppShell />}>
        <Route index element={<Placeholder title="Dashboard" />} />
        <Route path="market" element={<MarketPage />} />
          <Route path="market/:coinId" element={<CoinsPage />} />
        <Route path="portfolio" element={<Placeholder title="Portfolio" />} />
        <Route path="watchlist" element={<Placeholder title="Watchlist" />} />
        <Route path="alerts" element={<Placeholder title="Alerts" />} />
        <Route path="settings" element={<Placeholder title="Settings" />} />
      </Route>
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
