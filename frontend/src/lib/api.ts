export const API_BASE = import.meta.env.VITE_API_URL;

export async function summarizeText(text: string): Promise<string> {
  const res = await fetch(`${API_BASE}/api/ai/summarize`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ text }),
  });
  const data = await res.json();
  return data.summary;
}