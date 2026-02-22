"use client";

import { useEffect, useMemo, useState } from "react";
import type { RecCourse, SavedCourse } from "@/lib/types";
import { loadSchedule, upsertSchedule } from "@/lib/storage";

const recs: RecCourse[] = [
  {
    id: "cs101",
    code: "CS 101",
    title: "Intro to CS",
    score: 85,
    risk: "Low",
    units: 4,
    professorRating: "4.5/5",
    note:
      "This course is highly recommended as it fulfills a core major requirement and has excellent professor ratings.",
    meeting: "MWF 10:00-11:00",
    color: "blue",
  },
  {
    id: "math201",
    code: "MATH 201",
    title: "Calculus I",
    score: 78,
    risk: "Medium",
    units: 3,
    professorRating: "3.9/5",
    note:
      "A foundational course for your major. Consider professor reviews for section choice.",
    meeting: "TuTh 12:00-13:30",
    color: "amber",
  },
  {
    id: "phys100",
    code: "PHYS 100",
    title: "General Physics",
    score: 65,
    risk: "High",
    units: 5,
    professorRating: "3.2/5",
    note:
      "An elective that aligns with your interests, but has a higher difficulty rating.",
    meeting: "MW 11:00-12:15",
    color: "green",
  },
];

function riskClass(risk: RecCourse["risk"]) {
  if (risk === "Low") return "text-emerald-700";
  if (risk === "Medium") return "text-amber-700";
  return "text-red-600";
}

export default function RecommendationsPage() {
  const [term, setTerm] = useState("Fall");
  const [workload, setWorkload] = useState(50);
  const [units, setUnits] = useState(12);
  const [riskTol, setRiskTol] = useState("Low");

  const [saved, setSaved] = useState<SavedCourse[]>([]);

  useEffect(() => {
    setSaved(loadSchedule());
  }, []);

  const savedIds = useMemo(() => new Set(saved.map((x) => x.id)), [saved]);

  function addToSchedule(c: RecCourse) {
    const item: SavedCourse = {
      id: c.id,
      code: c.code,
      title: c.title,
      meeting: c.meeting,
      color: c.color,
    };
    const next = upsertSchedule(item);
    setSaved(next);
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold text-slate-800">
        AI Recommendations
      </h1>

      <div className="rounded-lg border border-slate-200 bg-white p-4">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
          <Select label="Term" value={term} onChange={setTerm} options={["Fall", "Winter", "Spring", "Summer"]} />

          <div>
            <label className="text-xs text-slate-600">Preferred Workload</label>
            <input
              type="range"
              min={0}
              max={100}
              value={workload}
              onChange={(e) => setWorkload(Number(e.target.value))}
              className="mt-2 w-full"
            />
            <div className="text-xs text-slate-500">Workload: {workload}</div>
          </div>

          <div>
            <label className="text-xs text-slate-600">Target Units</label>
            <input
              type="number"
              value={units}
              onChange={(e) => setUnits(Number(e.target.value))}
              className="mt-1 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm"
            />
          </div>

          <Select
            label="Risk Tolerance"
            value={riskTol}
            onChange={setRiskTol}
            options={["Low", "Medium", "High"]}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="lg:col-span-4 space-y-4">
          {recs.map((c) => (
            <div key={c.id} className="rounded-lg border border-slate-200 bg-white p-4">
              <div className="text-sm font-semibold text-slate-800">
                {c.code} - {c.title}
              </div>

              <div className="mt-2 text-xs text-slate-600">
                Recommendation Score:{" "}
                <span className="font-semibold text-emerald-700">
                  {c.score}%
                </span>
              </div>

              <div className="mt-2 h-2 w-full rounded-full bg-slate-100">
                <div
                  className="h-2 rounded-full bg-emerald-500"
                  style={{ width: `${c.score}%` }}
                />
              </div>

              <div className="mt-2 text-xs">
                <span className="text-slate-600">Risk Level: </span>
                <span className={`font-semibold ${riskClass(c.risk)}`}>
                  {c.risk}
                </span>
              </div>

              <div className="mt-2 text-xs text-slate-600">Units: {c.units}</div>
              <div className="mt-1 text-xs text-slate-600">
                Professor Rating: {c.professorRating}
              </div>

              <p className="mt-3 text-xs leading-5 text-slate-600">{c.note}</p>

              <div className="mt-3 text-xs text-slate-500">
                Meeting: {c.meeting}
              </div>

              <button
                disabled={savedIds.has(c.id)}
                onClick={() => addToSchedule(c)}
                className={[
                  "mt-4 w-full rounded-md px-4 py-2 text-sm font-medium",
                  savedIds.has(c.id)
                    ? "bg-slate-200 text-slate-500 cursor-not-allowed"
                    : "bg-blue-600 text-white hover:bg-blue-700",
                ].join(" ")}
              >
                {savedIds.has(c.id) ? "Added" : "Add to Schedule"}
              </button>
            </div>
          ))}
        </div>

        <div className="lg:col-span-4">
          <div className="rounded-lg border border-slate-200 bg-white p-4">
            <div className="text-sm font-semibold text-slate-800">
              AI Scoring Engine
            </div>

            <div className="mt-3 space-y-2 text-xs text-slate-700">
              <KV k="Major Requirement Weight" v="0.4" />
              <KV k="Prerequisite Urgency" v="0.3" />
              <KV k="Professor Rating" v="0.2" />
              <KV k="Difficulty Balance" v="0.1" />

              <div className="mt-4 rounded-md bg-slate-50 p-3 text-xs text-slate-600 leading-5">
                Composite Score = (0.4 × Major Req) + (0.3 × Prereq Urgency) + (0.2 × Professor) + (0.1 × Difficulty)
              </div>

              <div className="mt-3 text-xs text-slate-500">
                Settings: Term={term}, Workload={workload}, Target Units={units}, Risk Tolerance={riskTol}
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-4">
          <div className="rounded-lg border border-slate-200 bg-white p-4">
            <div className="text-sm font-semibold text-slate-800">Data Sources</div>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-xs text-slate-600">
              <li>Major requirement sheet</li>
              <li>Historical grade distribution</li>
              <li>Professor rating database</li>
              <li>Prerequisite graph structure</li>
              <li>Workload prediction model</li>
            </ul>

            <div className="mt-5 rounded-md bg-blue-50 p-3 text-xs text-blue-800">
              Tip: Add courses here, then go to <b>Schedule</b> tab to view your weekly calendar.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function KV({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex items-center justify-between">
      <span>{k}</span>
      <span className="font-semibold">{v}</span>
    </div>
  );
}

function Select({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: string[];
}) {
  return (
    <div>
      <label className="text-xs text-slate-600">{label}</label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="mt-1 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm"
      >
        {options.map((x) => (
          <option key={x}>{x}</option>
        ))}
      </select>
    </div>
  );
}