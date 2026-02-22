export default function AboutPage() {
    return (
      <div className="space-y-6">
        <h1 className="text-2xl font-semibold text-slate-800">
          System Architecture Overview
        </h1>
  
        <div className="rounded-lg border border-slate-200 bg-white p-6">
          <div className="mx-auto max-w-4xl rounded-lg border border-slate-200 bg-slate-50 p-6">
            <div className="flex flex-col items-center justify-center gap-6 md:flex-row md:gap-10">
              <Box label="Student Login" color="blue" />
              <Arrow />
              <Box label="Major Data" color="blue" />
              <Arrow />
              <Box label="AI Recommendation Engine" color="green" />
              <Arrow />
              <Box label="Schedule Builder" color="blue" />
              <Arrow />
              <Box label="Study Match" color="blue" />
            </div>
          </div>
  
          <p className="mt-5 text-sm text-slate-600">
            High-level architecture for the prototype (front-end demo). Backend integration next.
          </p>
        </div>
      </div>
    );
  }
  
  function Box({ label, color }: { label: string; color: "blue" | "green" }) {
    const cls = color === "green" ? "bg-emerald-600 text-white" : "bg-blue-600 text-white";
    return (
      <div className={`w-44 rounded-md px-4 py-3 text-center text-sm font-semibold ${cls}`}>
        {label}
        {label === "AI Recommendation Engine" && (
          <div className="mt-1 text-[10px] font-normal opacity-90">
            (Composite Weighted Scoring Model)
          </div>
        )}
      </div>
    );
  }
  
  function Arrow() {
    return <div className="text-slate-400 font-bold text-xl">→</div>;
  }