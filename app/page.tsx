import Link from "next/link";

export default function HomePage() {
  return (
    <div className="flex items-center justify-center">
      <div className="w-full max-w-5xl rounded-xl border border-slate-200 bg-white shadow-sm">
        <div className="px-10 py-14 text-center">
          <h1 className="text-3xl font-semibold text-slate-800">
            Welcome to SmartCourse AI
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-6 text-slate-600">
            Log in via your university portal or explore our demo mode to see how
            SmartCourse AI can optimize your academic journey.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/major-progress"
              className="rounded-md bg-blue-600 px-6 py-3 text-sm font-medium text-white hover:bg-blue-700"
            >
              Login with School Portal
            </Link>

            <Link
              href="/major-progress"
              className="rounded-md border border-slate-300 bg-white px-6 py-3 text-sm font-medium text-slate-800 hover:bg-slate-50"
            >
              Demo Mode
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}