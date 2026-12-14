import { useTheme } from "@/hooks/useTheme.ts";

function App() {
  const { theme, toggle } = useTheme();
  return (
    <div className="p-8">
      <div className="max-w-sm rounded-2xl border border-border bg-card p-6">
        <h2 className="text-3xl font-bold text-orange-400 p-8">
          Lighting your path in the crypto world
        </h2>
        <button
          onClick={toggle}
          className="mt-4 rounded-lg border border-border px-4 py-2 text-sm bg-primary"
        >
          Theme: {theme}
        </button>
      </div>
    </div>
  );
}

export default App;
