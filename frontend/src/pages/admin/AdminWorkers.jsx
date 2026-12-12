import { useEffect, useState } from "react";
import { Loader2, Users, Trash2, UserCheck } from "lucide-react";
import Sidebar from "../../layouts/Sidebar";
import { usersApi } from "../../services/api";

export default function AdminWorkers() {
  const [workers, setWorkers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState(null);

  const load = () => {
    usersApi.getWorkers()
      .then(r => setWorkers(r.data))
      .catch(() => {})
      .finally(() => setLoading(false));
  };

  useEffect(() => { load(); }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Remove this worker?")) return;
    setDeleting(id);
    try { await usersApi.delete(id); load(); } catch {}
    finally { setDeleting(null); }
  };

  return (
    <Sidebar>
      <div className="max-w-4xl mx-auto space-y-5">
        <h1 className="text-xl font-bold text-gray-900">Worker Management</h1>

        <div className="card overflow-hidden">
          {loading ? (
            <div className="flex items-center justify-center h-40"><Loader2 size={24} className="animate-spin text-primary-500" /></div>
          ) : workers.length === 0 ? (
            <div className="text-center py-16">
              <Users size={32} className="text-gray-300 mx-auto mb-3" />
              <p className="text-sm text-gray-500">No workers registered yet.</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-100 bg-gray-50">
                    {["Worker","Email","Assigned Tasks","Completed","Actions"].map(h => (
                      <th key={h} className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {workers.map(w => (
                    <tr key={w.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-5 py-3.5">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-primary-100 flex items-center justify-center text-primary-700 font-semibold text-sm flex-shrink-0">
                            {w.name?.[0]?.toUpperCase()}
                          </div>
                          <span className="font-medium text-gray-900">{w.name}</span>
                        </div>
                      </td>
                      <td className="px-5 py-3.5 text-gray-500">{w.email}</td>
                      <td className="px-5 py-3.5 text-gray-700 font-medium">{w.assignedCount ?? 0}</td>
                      <td className="px-5 py-3.5 text-emerald-600 font-medium">{w.completedCount ?? 0}</td>
                      <td className="px-5 py-3.5">
                        <button onClick={() => handleDelete(w.id)} disabled={deleting === w.id}
                          className="p-1.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors">
                          {deleting === w.id ? <Loader2 size={16} className="animate-spin" /> : <Trash2 size={16} />}
                        </button>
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
