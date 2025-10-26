import { api } from "./apiClient";

export type NewsItem = { id: string; title: string; ts: string; body_md: string; image?: string };

export async function fetchNews(): Promise<NewsItem[]> {
  return api.get("/news");
}

export async function fetchPatchNotes(): Promise<{ version: string; date: string; notes_md: string }> {
  return api.get("/patch-notes");
}

export async function startQueue(): Promise<{ status: string; eta?: number; code?: string; msg?: string }[]> {
  return api.post("/queue");
}