export default function ProgressCard({ label, current, target, unit }) {
  const pct = target > 0 ? Math.min(100, Math.round((current / target) * 100)) : 0;
  const over = target > 0 && current > target;

  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm border border-ink/5">
      <div className="flex items-baseline justify-between mb-2">
        <h3 className="font-display text-lg text-ink">{label}</h3>
        <span className={`text-sm font-medium ${over ? "text-clay" : "text-moss"}`}>
          {Math.round(current)} / {target} {unit}
        </span>
      </div>
      <div className="h-2.5 w-full bg-sage/20 rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full transition-all ${over ? "bg-clay" : "bg-moss"}`}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}
