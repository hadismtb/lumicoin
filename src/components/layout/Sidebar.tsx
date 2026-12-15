import { NavLink } from "react-router";

const links = [
  { to: "/", label: "Dashboard" },
  { to: "/market", label: "Market" },
  { to: "/portfolio", label: "Portfolio" },
  { to: "/watchlist", label: "Watchlist" },
  { to: "/alerts", label: "Alerts" },
  { to: "/settings", label: "Settings" },
];

export default function Sidebar() {
  return (
    <aside className="hidden w-56 shrink-0 flex-col gap-1 border-e border-border p-4 md:flex">
      <div className="mb-6 flex items-center gap-2.5 px-2">
        <img src="/favicon.svg" alt="lumicoin logo" className="size-8" />
        <span className="font-display text-xl">Lumicoin</span>
      </div>

      {links.map((link) => (
        <NavLink
          key={link.to}
          to={link.to}
          end={link.to === "/"}
          className={({ isActive }) =>
            `rounded-lg px-3 py-2.5 text-sm ${
              isActive
                ? "bg-foreground/10 text-foreground"
                : "text-muted hover:text-foreground"
            }`
          }
        >
          {link.label}
        </NavLink>
      ))}
    </aside>
  );
}
