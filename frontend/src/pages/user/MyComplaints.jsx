import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Search, Filter, Loader2, ClipboardList, PlusCircle } from "lucide-react";
import Sidebar from "../../layouts/Sidebar";
import StatusBadge from "../../components/StatusBadge";
import { complaintsApi } from "../../services/api";

export default function MyComplaints() {
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");

  useEffect(() => {
    complaintsApi.getAll({ search, status: statusFilter })
      .then(r => setComplaints(r.data.content || r.data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [search, statusFilter]);

  const filtered = complaints.filter(c =>
    c.title.toLowerCase().includes(search.toLowerCase()) &&
    (statusFilter ? c.status === statusFilter : true)
  );

  return (
    <Sidebar>
      <div className="max-w-5xl mx-auto space-y-5">
        <div className="flex items-center justify-between">
          <h1 className="text-xl font-bold text-gray-900">My Complaints</h1>
          <Link to="/dashboard/report" className="btn-primary"><PlusCircle size={16} /> New Issue</Link>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input className="input pl-9" placeholder="Search complaints…" value={search} onChange={e => setSearch(e.target.value)} />
          </div>
          <select className="input sm:w-44" value={statusFilter} onChange={e => setStatusFilter(e.target.value)}>
            <option value="">All Statuses</option>
            {["PENDING","ASSIGNED","IN_PROGRESS","COMPLETED","REJECTED"].map(s => <option key={s} value={s}>{s.replace("_"," ")}</option>)}
          </select>
        </div>

        <div className="card overflow-hidden">
          {loading ? (
            <div className="flex items-center justify-center h-40"><Loader2 size={24} className="animate-spin text-primary-500" /></div>
          ) : filtered.length === 0 ? (
            <div className="text-center py-16">
              <ClipboardList size={32} className="text-gray-300 mx-auto mb-3" />
              <p className="text-sm text-gray-500">No complaints found.</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-100 bg-gray-50">
                    <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Title</th>
                    <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide hidden sm:table-cell">Category</th>
                    <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide hidden md:table-cell">Location</th>
                    <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Priority</th>
                    <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Status</th>
                    <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide hidden lg:table-cell">Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {filtered.map(c => (
                    <tr key={c.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-5 py-3.5">
                        <Link to={`/dashboard/complaints/${c.id}`} className="font-medium text-gray-900 hover:text-primary-600 transition-colors">{c.title}</Link>
                      </td>
                      <td className="px-4 py-3.5 text-gray-500 hidden sm:table-cell">{c.category}</td>
                      <td className="px-4 py-3.5 text-gray-500 hidden md:table-cell">{c.location}</td>
                      <td className="px-4 py-3.5"><StatusBadge status={c.priority} /></td>
                      <td className="px-4 py-3.5"><StatusBadge status={c.status} /></td>
                      <td className="px-4 py-3.5 text-gray-400 hidden lg:table-cell">{new Date(c.createdAt).toLocaleDateString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </Sidebar>
  );
}
