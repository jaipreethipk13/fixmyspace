export default function StatCard({ label, value, icon: Icon, color = "blue", trend }) {
  const colors = {
    blue:   "bg-blue-50 text-blue-600",
    amber:  "bg-amber-50 text-amber-600",
    indigo: "bg-indigo-50 text-indigo-600",
    green:  "bg-emerald-50 text-emerald-600",
    red:    "bg-red-50 text-red-600",
  };
  return (
    <div className="stat-card">
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-gray-500">{label}</span>
        <span className={`p-2 rounded-lg ${colors[color]}`}>
          <Icon size={18} />
        </span>
      </div>
      <div className="flex items-end justify-between">
        <span className="text-2xl font-bold text-gray-900">{value ?? "—"}</span>
        {trend && <span className="text-xs text-emerald-600 font-medium">{trend}</span>}
      </div>
    </div>
  );
}
