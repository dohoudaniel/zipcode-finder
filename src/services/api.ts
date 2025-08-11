import type { SearchResponse } from "@/types/api";

export async function searchZip(query: string): Promise<SearchResponse> {
  const res = await fetch("/api/search", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ query }),
  });

  const json = await res.json().catch(() => ({}));

  if (!res.ok) {
    const err = new Error(json?.message || "Request failed");
    (err as any).status = res.status;
    (err as any).payload = json;
    throw err;
  }

  return json as SearchResponse;
}
