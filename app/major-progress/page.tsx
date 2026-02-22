import Link from "next/link";

type CourseRow = { code: string; title: string; status: "Completed" | "Needed" };

const lowerDiv: CourseRow[] = [
  { code: "CS 101", title: "Intro to CS", status: "Completed" },
  { code: "MATH 201", title: "Calculus I", status: "Needed" },
  { code: "PHYS 101", title: "General Physics", status: "Completed" },
];

const upperDiv: CourseRow[] = [
  { code: "CS 160", title: "Data Structures", status: "Needed" },
  { code: "CS 170", title: "Algorithms", status: "Needed" },
];

const electives: CourseRow[] = [
  { code: "CS 180", title: "Machine Learning", status: "Needed" },
  { code: "CS 190", title: "Web Development", status: "Needed" },
];

function StatusPill({ status }: { status: CourseRow["status"] }) {
  const base = "rounded-full px-2 py-1 text-xs font-medium";
  if (status === "Completed") {
    return (
      <span className={`${base} bg-emerald-100 text-emerald-700`}>
        Completed
      </span>
    );
  }
  return <span className={`${base} bg-amber-100 text-amber-700`}>Needed</span>;
}

function SectionCard({ title, items }: { title: string; items: CourseRow[] }) {
  return (
    <div className="rounded-lg border border-slate-200 bg-white">
      <div className="border-b border-slate-100 px-5 py-3">
        <div className="text-sm font-semibold text-slate-800">{title}</div>
      </div>
      <div className="px-5 py-3">
        <div className="space-y-3">
          {items.map((c) => (
            <div key={c.code} className="flex items-center justify-between">
              <div className="text-sm font-medium text-slate-800">
                {c.code} - {c.title}
              </div>
              <div className="flex items-center gap-3">
                <StatusPill status={c.status} />
                {c.status === "Needed" && (
                  <span className="text-red-500 text-xs font-semibold">▲</span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function MajorProgressPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold text-slate-800">
        Major Progress Dashboard
      </h1>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="rounded-lg border border-slate-200 bg-white p-5">
            <div className="text-sm font-semibold text-slate-800">
              Profile Summary
            </div>

            <div className="mt-4 space-y-3 text-sm">
              <Row k="Student Major:" v="Computer Science" />
              <Row k="Current Year:" v="Sophomore" />
              <Row k="Completed Units:" v="45" />
              <Row k="Remaining Required Courses:" v="10" />
              <div className="flex items-center justify-between">
                <span className="text-red-600">Missing Prerequisites:</span>
                <span className="font-semibold text-red-600">3</span>
              </div>
            </div>

            <Link
              href="/recommendations"
              className="mt-5 block w-full rounded-md bg-blue-600 px-4 py-3 text-center text-sm font-medium text-white hover:bg-blue-700"
            >
              View AI Recommendations
            </Link>
          </div>
        </div>

        <div className="lg:col-span-8 space-y-5">
          <SectionCard title="Lower Division Core" items={lowerDiv} />
          <SectionCard title="Upper Division Core" items={upperDiv} />
          <SectionCard title="Electives" items={electives} />
        </div>
      </div>
    </div>
  );
}

function Row({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-slate-600">{k}</span>
      <span className="font-medium">{v}</span>
    </div>
  );
}