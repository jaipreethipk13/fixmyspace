import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Loader2, ClipboardList } from "lucide-react";
import Sidebar from "../../layouts/Sidebar";
import StatusBadge from "../../components/StatusBadge";
import { complaintsApi } from "../../services/api";
import { useAuth } from "../../context/AuthContext";

export default function WorkerTasks() {
  const { user } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("");

  useEffect(() => {
    complaintsApi.getAll({ assignedTo: user?.id, status: filter })
      .then(r => setTasks(r.data.content || r.data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [user, filter]);

  return (
    <Sidebar>
      <div className="max-w-4xl mx-auto space-y-5">
        <div className="flex items-center justify-between">
          <h1 className="text-xl font-bold text-gray-900">My Tasks</h1>
          <select className="input w-44" value={filter} onChange={e => setFilter(e.target.value)}>
            <option value="">All Tasks</option>
            <option value="ASSIGNED">New Assignments</option>
            <option value="IN_PROGRESS">In Progress</option>
            <option value="COMPLETED">Completed</option>
          </select>
        </div>

        <div className="card overflow-hidden">
          {loading ? (
            <div className="flex items-center justify-center h-40"><Loader2 size={24} className="animate-spin text-primary-500" /></div>
          ) : tasks.length === 0 ? (
            <div className="text-center py-16">
              <ClipboardList size={32} className="text-gray-300 mx-auto mb-3" />
              <p className="text-sm text-gray-500">No tasks found.</p>
            </div>
          ) : (
            <div className="divide-y divide-gray-50">
              {tasks.map(t => (
                <Link key={t.id} to={`/worker/tasks/${t.id}`}
                  className="flex items-center justify-between px-5 py-4 hover:bg-gray-50 transition-colors">
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-gray-900 truncate">{t.title}</p>
                    <p className="text-xs text-gray-400 mt-0.5">{t.location} · {t.category} · {new Date(t.createdAt).toLocaleDateString()}</p>
                  </div>
                  <div className="flex items-center gap-2 ml-4 flex-shrink-0">
                    <StatusBadge status={t.priority} />
                    <StatusBadge status={t.status} />
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </Sidebar>
  );
}
