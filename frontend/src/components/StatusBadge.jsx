const config = {
  PENDING:     { label: "Pending",     cls: "bg-amber-50 text-amber-700 ring-1 ring-amber-200" },
  ASSIGNED:    { label: "Assigned",    cls: "bg-blue-50 text-blue-700 ring-1 ring-blue-200" },
  IN_PROGRESS: { label: "In Progress", cls: "bg-indigo-50 text-indigo-700 ring-1 ring-indigo-200" },
  COMPLETED:   { label: "Completed",   cls: "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200" },
  REJECTED:    { label: "Rejected",    cls: "bg-red-50 text-red-700 ring-1 ring-red-200" },
  HIGH:        { label: "High",        cls: "bg-red-50 text-red-700 ring-1 ring-red-200" },
  MEDIUM:      { label: "Medium",      cls: "bg-amber-50 text-amber-700 ring-1 ring-amber-200" },
  LOW:         { label: "Low",         cls: "bg-gray-50 text-gray-600 ring-1 ring-gray-200" },
  URGENT:      { label: "Urgent",      cls: "bg-rose-50 text-rose-700 ring-1 ring-rose-200" },
};

export default function StatusBadge({ status }) {
  const c = config[status] || { label: status, cls: "bg-gray-100 text-gray-600" };
  return <span className={`badge ${c.cls}`}>{c.label}</span>;
}
