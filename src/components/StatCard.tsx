
export default function StatCard({
  label,
  value,
  hint,
}: {
  label: string;
  value: string | number;
  hint?: string;
}) {
  return (
    <div className="tm-card transition-all duration-200 hover:border-blue-500/40 hover:shadow-lg hover:shadow-blue-500/5">
      <div className="text-sm tm-muted">{label}</div>

      <div className="mt-2 text-3xl font-bold text-white">
        {value}
      </div>

      {hint && (
        <div className="mt-2 text-xs tm-muted">
          {hint}
        </div>
      )}
    </div>
  );
}
