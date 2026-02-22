"use client";

import { useEffect, useMemo, useState } from "react";
import type { SavedCourse } from "@/lib/types";
import { loadSchedule, removeFromSchedule } from "@/lib/storage";

const days = ["Mon", "Tue", "Wed", "Thu", "Fri"];
const startHour = 8;
const endHour = 19;

function parseMeeting(meeting: string) {
  const parts = meeting.split(" ");
  if (parts.length < 2) return null;
  const dayPart = parts[0];
  const timePart = parts[1];
  const [start, end] = timePart.split("-");
  if (!start || !end) return null;

  const dayMap: Record<string, number[]> = { M: [0], Tu: [1], W: [2], Th: [3], F: [4] };
  const cols: number[] = [];

  if (dayPart.includes("Tu")) cols.push(...dayMap["Tu"]);
  if (dayPart.includes("Th")) cols.push(...dayMap["Th"]);
  if (dayPart.includes("M")) cols.push(...dayMap["M"]);
  if (dayPart.includes("W")) cols.push(...dayMap["W"]);
  if (dayPart.includes("F")) cols.push(...dayMap["F"]);

  function toMinutes(t: string) {
    const [hh, mm] = t.split(":").map(Number);
    return hh * 60 + (mm || 0);
  }

  const startMin = toMinutes(start);
  const endMin = toMinutes(end);

  return { cols, startMin, endMin };
}

function colorClass(c: SavedCourse["color"]) {
  if (c === "blue") return "bg-blue-200 border-blue-400 text-blue-900";
  if (c === "green") return "bg-emerald-200 border-emerald-400 text-emerald-900";
  return "bg-amber-200 border-amber-400 text-amber-900";
}

export default function SchedulePage() {
  const [items, setItems] = useState<SavedCourse[]>([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    setItems(loadSchedule());
  }, []);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (x) => x.code.toLowerCase().includes(q) || x.title.toLowerCase().includes(q)
    );
  }, [items, search]);

  function remove(id: string) {
    const next = removeFromSchedule(id);
    setItems(next);
  }

  function onSave() {
    alert("Saved! (Demo) Stored locally in this browser.");
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <h1 className="text-2xl font-semibold text-slate-800">Schedule Builder</h1>
        <button
          onClick={onSave}
          className="rounded-md bg-emerald-600 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-700"
        >
          Save Schedule
        </button>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="rounded-lg border border-slate-200 bg-white p-4">
            <div className="text-sm font-semibold text-slate-800">Available Courses</div>

            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search courses..."
              className="mt-3 w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
            />

            <div className="mt-4 space-y-3">
              {filtered.length === 0 ? (
                <div className="text-sm text-slate-500">
                  No courses yet. Go to <b>Recommendations</b> and click “Add to Schedule”.
                </div>
              ) : (
                filtered.map((c) => (
                  <div key={c.id} className="rounded-md border border-slate-200 bg-slate-50 p-3">
                    <div className="text-sm font-semibold text-slate-800">
                      {c.code} - {c.title}
                    </div>
                    <div className="mt-1 text-xs text-slate-600">Meeting: {c.meeting}</div>
                    <button
                      onClick={() => remove(c.id)}
                      className="mt-3 rounded-md border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-100"
                    >
                      Remove
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        <div className="lg:col-span-8">
          <div className="rounded-lg border border-slate-200 bg-white p-4">
            <div className="text-sm font-semibold text-slate-800">Weekly Calendar</div>

            <div className="mt-4 grid grid-cols-6 text-xs text-slate-600">
              <div />
              {days.map((d) => (
                <div key={d} className="px-2 py-2 text-center font-medium">
                  {d}
                </div>
              ))}
            </div>

            <div className="relative">
              <div className="grid grid-cols-6">
                <div className="border-r border-slate-100">
                  {Array.from({ length: endHour - startHour + 1 }, (_, i) => {
                    const h = startHour + i;
                    return (
                      <div
                        key={h}
                        className="h-12 border-b border-slate-100 pr-2 text-right text-xs text-slate-500"
                      >
                        <div className="pt-2">{h}:00</div>
                      </div>
                    );
                  })}
                </div>

                {days.map((d) => (
                  <div key={d} className="border-r border-slate-100 last:border-r-0">
                    {Array.from({ length: endHour - startHour + 1 }, (_, i) => (
                      <div key={i} className="h-12 border-b border-slate-100" />
                    ))}
                  </div>
                ))}
              </div>

              {items.map((c) => {
                const parsed = parseMeeting(c.meeting);
                if (!parsed) return null;

                const baseMin = startHour * 60;
                const top = ((parsed.startMin - baseMin) / 60) * 48;
                const height = ((parsed.endMin - parsed.startMin) / 60) * 48;

                return parsed.cols.map((col) => {
                  const leftCol = col + 1; // skip time column
                  const leftPercent = (leftCol / 6) * 100;
                  const widthPercent = (1 / 6) * 100;

                  return (
                    <div
                      key={`${c.id}-${col}`}
                      className={[
                        "absolute rounded-md border px-2 py-1 text-xs font-semibold",
                        colorClass(c.color),
                      ].join(" ")}
                      style={{
                        top: `${top + 48}px`,
                        left: `${leftPercent}%`,
                        width: `${widthPercent}%`,
                        height: `${Math.max(height, 28)}px`,
                        marginLeft: "2px",
                        marginRight: "2px",
                      }}
                    >
                      <div>{c.code}</div>
                    </div>
                  );
                });
              })}
            </div>

            <div className="mt-3 text-xs text-slate-500">
              Demo calendar rendering. Next step can be drag-and-drop + conflict detection.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}