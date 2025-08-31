import type { NameInfo } from "../models/NameInfo";


const BASE_URL = "https://localhost:7228/api"; // adjust to your backend URL

export async function fetchNameInfo(name: string): Promise<NameInfo> {
  const res = await fetch(`${BASE_URL}/NameInfo?name=${encodeURIComponent(name)}`);

  if (!res.ok) {
    throw new Error(`API error: ${res.status} ${res.statusText}`);
  }

  return res.json();
}
