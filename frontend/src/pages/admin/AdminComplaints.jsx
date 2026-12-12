import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Search, Loader2, ClipboardList, ChevronDown } from "lucide-react";
import Sidebar from "../../layouts/Sidebar";
import StatusBadge from "../../components/StatusBadge";
import { complaintsApi, usersApi } from "../../services/api";

export default function AdminComplaints() {
  const [complaints, setComplaints] = useState([]);
  const [workers, setWorkers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [priorityFilter, setPriorityFilter] = useState("");
  const [actionLoading, setActionLoading] = useState(null);

  const load = () => {
    setLoading(true);
    Promise.all([
      complaintsApi.getAll({ search, status: statusFilter, priority: priorityFilter }),
      usersApi.getWorkers(),
    ])
      .then(([c, w]) => { setComplaints(c.data.content || c.data); setWorkers(w.data); })
      .catch(() => {})
      .finally(() => setLoading(false));
  };

  useEffect(() => { load(); }, [search, statusFilter, priorityFilter]);

  const handleAssign = async (id, workerId) => {
    setActionLoading(id);
    try { await complaintsApi.assign(id, workerId); load(); } catch {}
    finally { setActionLoading(null); }
  };

  const handleStatus = async (id, status) => {
    setActionLoading(id);
    try { await complaintsApi.updateStatus(id, status); load(); } catch {}
    finally { setActionLoading(null); }
  };

  return (
    <Sidebar>
      <div className="max-w-7xl mx-auto space-y-5">
        <h1 className="text-xl font-bold text-gray-900">Complaint Management</h1>

        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input className="input pl-9" placeholder="Search by title, location…" value={search} onChange={e => setSearch(e.target.value)} />
          </div>
          <select className="input sm:w-40" value={statusFilter} onChange={e => setStatusFilter(e.target.value)}>
            <option value="">All Statuses</option>
            {["PENDING","ASSIGNED","IN_PROGRESS","COMPLETED","REJECTED"].map(s => <option key={s} value={s}>{s.replace("_"," ")}</option>)}
          </select>
          <select className="input sm:w-36" value={priorityFilter} onChange={e => setPriorityFilter(e.target.value)}>
            <option value="">All Priorities</option>
            {["LOW","MEDIUM","HIGH","URGENT"].map(p => <option key={p} value={p}>{p}</option>)}
          </select>
        </div>

        <div className="card overflow-hidden">
          {loading ? (
            <div className="flex items-center justify-center h-40"><Loader2 size={24} className="animate-spin text-primary-500" /></div>
          ) : complaints.length === 0 ? (
            <div className="text-center py-16">
              <ClipboardList size={32} className="text-gray-300 mx-auto mb-3" />
              <p className="text-sm text-gray-500">No complaints found.</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-100 bg-gray-50">
                    {["Title","Category","Location","Priority","Status","Assign Worker","Actions"].map(h => (
                      <th key={h} className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide whitespace-nowrap">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {complaints.map(c => (
                    <tr key={c.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-4 py-3.5 max-w-[180px]">
                        <Link to={`/admin/complaints/${c.id}`} className="font-medium text-gray-900 hover:text-primary-600 truncate block">{c.title}</Link>
                        <p className="text-xs text-gray-400">{c.submittedBy?.name}</p>
                      </td>
                      <td className="px-4 py-3.5 text-gray-500 whitespace-nowrap">{c.category}</td>
                      <td className="px-4 py-3.5 text-gray-500 max-w-[120px] truncate">{c.location}</td>
                      <td className="px-4 py-3.5"><StatusBadge status={c.priority} /></td>
                      <td className="px-4 py-3.5"><StatusBadge status={c.status} /></td>
                      <td className="px-4 py-3.5">
                        <select className="input py-1.5 text-xs w-36"
                          value={c.assignedWorker?.id || ""}
                          onChange={e => handleAssign(c.id, e.target.value)}
                          disabled={actionLoading === c.id}>
                          <option value="">Unassigned</option>
                          {workers.map(w => <option key={w.id} value={w.id}>{w.name}</option>)}
                        </select>
                      </td>
                      <td className="px-4 py-3.5">
                        <select className="input py-1.5 text-xs w-36"
                          value={c.status}
                          onChange={e => handleStatus(c.id, e.target.value)}
                          disabled={actionLoading === c.id}>
                          {["PENDING","ASSIGNED","IN_PROGRESS","COMPLETED","REJECTED"].map(s => (
                            <option key={s} value={s}>{s.replace("_"," ")}</option>
                          ))}
                        </select>
                      </td>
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
