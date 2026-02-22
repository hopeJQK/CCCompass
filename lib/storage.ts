import type { SavedCourse } from "./types";

export const LS_KEY = "smartcourse_schedule_v1";

export function loadSchedule(): SavedCourse[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(LS_KEY);
    if (!raw) return [];
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

export function saveSchedule(items: SavedCourse[]) {
  if (typeof window === "undefined") return;
  localStorage.setItem(LS_KEY, JSON.stringify(items));
}

export function upsertSchedule(item: SavedCourse) {
  const current = loadSchedule();
  if (current.some((x) => x.id === item.id)) return current;
  const next = [...current, item];
  saveSchedule(next);
  return next;
}

export function removeFromSchedule(id: string) {
  const current = loadSchedule();
  const next = current.filter((x) => x.id !== id);
  saveSchedule(next);
  return next;
}