const months = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN"];
const rows = [
  { label: "Physical Therapy", color: "#A66FD6", bars: [[2.2, .12], [2.6, .12], [3.0, .12], [3.45, .12], [3.9, .12], [4.3, 1.1], [5.5, .12], [5.85, .12]] },
  { label: "Imaging", color: "#D9A514", bars: [[2.5, .14], [5.95, .14]] },
  { label: "Orthopedic Surgeon", color: "#2F6B2F", bars: [[4.0, .14]] },
];
export function CareTimeline() {
  return (
    <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#4b5a73] via-[#6c6a7e] to-[#8c7a76] p-6 pb-0 md:p-14 md:pb-0">
      <h3 className="mb-8 font-sans text-3xl font-medium text-white md:text-4xl">Care Timeline</h3>
      <div className="relative rounded-t-lg bg-white text-neutral-900 shadow-2xl">
        <div className="grid grid-cols-[150px_1fr] border-b text-sm font-semibold md:grid-cols-[220px_1fr]">
          <div className="p-3 md:p-4">Medical Events</div>
          <div className="grid grid-cols-6 text-neutral-500">{months.map((m) => <div key={m} className="p-3 text-xs md:p-4 md:text-sm">{m}</div>)}</div>
        </div>
        {rows.map((r) => (
          <div key={r.label} className="grid grid-cols-[150px_1fr] border-b md:grid-cols-[220px_1fr]">
            <div className="flex items-center gap-2 p-3 text-xs font-medium md:p-5 md:text-base"><span className="text-neutral-400">›</span><span className="h-3 w-3 shrink-0 rounded-full" style={{ background: r.color }} />{r.label}</div>
            <div className="relative h-14 md:h-20">
              {r.bars.map(([s, w], i) => <span key={i} className="absolute top-3 h-8 rounded-sm md:top-5" style={{ left: `${((s as number) - 2) / 4 * 100}%`, width: `${Math.max((w as number) / 4 * 100, 1.4)}%`, background: r.color }} />)}
            </div>
          </div>
        ))}
        <div className="grid grid-cols-[150px_1fr] md:grid-cols-[220px_1fr]"><div className="p-3 text-sm font-semibold md:p-5 md:text-base">Communications</div><div className="h-12" /></div>
        <div className="absolute left-[33%] top-0 hidden h-full w-0.5 bg-orange-600 md:block" />
        <div className="absolute right-[6%] top-[96px] hidden w-[280px] rounded-lg border-l-4 border-purple-400 bg-white p-4 text-sm shadow-xl md:block md:w-[320px] lg:right-[10%]">
          <div className="text-lg font-semibold">Care Check-In</div>
          <div className="mt-1 text-neutral-600">Treatment total</div>
          <div className="text-lg">$560.00</div>
          <div className="mt-3 font-semibold">4 Appointments</div>
          <div className="text-neutral-600">Feb 3, 2025 – Feb 6, 2025</div>
          <div className="mt-2 font-medium text-brand">View event details →</div>
        </div>
      </div>
    </div>
  );
}
