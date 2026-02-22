"use client";

import { useState } from "react";

type MatchCard = {
  id: string;
  name: string;
  interests: string;
  sameCourse: string;
  availability: string;
  score: number;
};

const matches: MatchCard[] = [
  {
    id: "x",
    name: "Anonymous Student X",
    interests: "Hiking, AI",
    sameCourse: "CS 160 (Section A)",
    availability: "Mon/Wed 2-4pm",
    score: 85,
  },
  {
    id: "y",
    name: "Anonymous Student Y",
    interests: "Software Engineering, Hiking",
    sameCourse: "CS 160 (Section A)",
    availability: "Tue/Thu 10-12pm",
    score: 78,
  },
];

export default function StudyMatchPage() {
  const [course, setCourse] = useState("CS 160");

  function invite(name: string) {
    alert(`Invite sent to ${name}! (Demo)`);
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold text-slate-800">Study Match</h1>

      <div className="rounded-lg border border-slate-200 bg-white p-4">
        <label className="text-xs text-slate-600">Select Course</label>
        <select
          value={course}
          onChange={(e) => setCourse(e.target.value)}
          className="mt-1 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm"
        >
          <option>CS 160</option>
          <option>CS 170</option>
          <option>MATH 201</option>
        </select>

        <div className="mt-4 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="lg:col-span-6 rounded-lg border border-slate-200 bg-slate-50 p-4">
            <div className="text-sm font-semibold text-slate-800">Your Tags</div>
            <div className="mt-3 flex flex-wrap gap-2">
              {["Hiking", "Software Engineering", "Career Goals", "Study Preferences"].map((t) => (
                <span
                  key={t}
                  className="rounded-full border border-slate-300 bg-white px-3 py-1 text-xs text-slate-700"
                >
                  {t}
                </span>
              ))}
            </div>
            <input
              placeholder="Add new tag"
              className="mt-4 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm"
            />
          </div>

          <div className="lg:col-span-6 space-y-4">
            {matches.map((m) => (
              <div key={m.id} className="rounded-lg border border-slate-200 bg-white p-4">
                <div className="text-sm font-semibold text-slate-800">{m.name}</div>
                <div className="mt-2 text-xs text-slate-600">
                  Shared Interests: {m.interests}
                </div>
                <div className="mt-1 text-xs text-slate-600">
                  Same Course Section: {m.sameCourse}
                </div>
                <div className="mt-1 text-xs text-slate-600">
                  Availability: {m.availability}
                </div>
                <div className="mt-2 text-xs font-semibold text-emerald-700">
                  Match Score: {m.score}%
                </div>

                <button
                  onClick={() => invite(m.name)}
                  className="mt-4 w-full rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
                >
                  Invite to Study Group
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-4 text-xs text-slate-500">Current filter: {course}</div>
      </div>
    </div>
  );
}