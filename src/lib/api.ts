const BASE_URL = "https://api.coingecko.com/api/v3";
const apiKey = import.meta.env.VITE_COINGECKO_KEY as string | undefined;

export async function fetchJson<T>(path: string): Promise<T> {
  const res = await fetch(`${BASE_URL}${path}`, {
    headers: apiKey ? { "x-cg-demo-api-key": apiKey } : {},
  });

  if (!res.ok) {
    throw new Error(`Request failed with status ${res.status}`);
  }

  return res.json() as Promise<T>;
}
