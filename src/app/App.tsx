import { Routes, Route } from "react-router";
import AppShell from "@/components/layout/AppShell";
import Placeholder from "@/pages/Placeholder";

export default function App() {
  return (
    <Routes>
      <Route element={<AppShell />}>
        <Route index element={<Placeholder title="Dashboard" />} />
        <Route path="market" element={<Placeholder title="Market" />} />
        <Route path="portfolio" element={<Placeholder title="Portfolio" />} />
        <Route path="watchlist" element={<Placeholder title="Watchlist" />} />
        <Route path="alerts" element={<Placeholder title="Alerts" />} />
        <Route path="settings" element={<Placeholder title="Settings" />} />
      </Route>
    </Routes>
  );
}
