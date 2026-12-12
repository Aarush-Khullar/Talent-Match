const COLORS: Record<string, string> = {
  Applied: "bg-slate-500/15 text-slate-300 border-slate-500/30",
  "Under Review": "bg-amber-500/10 text-amber-400 border-amber-500/30",
  Shortlisted: "bg-blue-500/10 text-blue-400 border-blue-500/30",
  Selected: "bg-emerald-500/10 text-emerald-400 border-emerald-500/30",
  Rejected: "bg-red-500/10 text-red-400 border-red-500/30",
  Open: "bg-emerald-500/10 text-emerald-400 border-emerald-500/30",
  Closed: "bg-slate-500/15 text-slate-400 border-slate-500/30",
};

export default function StatusBadge({ status }: { status: string }) {
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-1 text-xs font-medium ${
        COLORS[status] ?? "bg-slate-500/15 text-slate-300 border-slate-500/30"
      }`}
    >
      {status}
    </span>
  );
}
