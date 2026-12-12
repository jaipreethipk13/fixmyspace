import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ClipboardList, CheckCircle, Clock, Loader2, TrendingUp } from "lucide-react";
import Sidebar from "../../layouts/Sidebar";
import StatCard from "../../components/StatCard";
import StatusBadge from "../../components/StatusBadge";
import { complaintsApi } from "../../services/api";
import { useAuth } from "../../context/AuthContext";

export default function WorkerDashboard() {
  const { user } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    complaintsApi.getAll({ assignedTo: user?.id })
      .then(r => setTasks(r.data.content || r.data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [user]);

  const counts = {
    total: tasks.length,
    pending: tasks.filter(t => t.status === "ASSIGNED").length,
    inProgress: tasks.filter(t => t.status === "IN_PROGRESS").length,
    completed: tasks.filter(t => t.status === "COMPLETED").length,
  };

  return (
    <Sidebar>
      <div className="max-w-5xl mx-auto space-y-6">
        <div>
          <h1 className="text-xl font-bold text-gray-900">Welcome, {user?.name?.split(" ")[0]}</h1>
          <p className="text-sm text-gray-500 mt-0.5">Your assigned maintenance tasks</p>
        </div>

        {loading ? (
          <div className="flex items-center justify-center h-40"><Loader2 size={24} className="animate-spin text-primary-500" /></div>
        ) : (
          <>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <StatCard label="Total Tasks" value={counts.total} icon={ClipboardList} color="blue" />
              <StatCard label="New Assignments" value={counts.pending} icon={Clock} color="amber" />
              <StatCard label="In Progress" value={counts.inProgress} icon={TrendingUp} color="indigo" />
              <StatCard label="Completed" value={counts.completed} icon={CheckCircle} color="green" />
            </div>

            <div className="card overflow-hidden">
              <div className="px-5 py-4 border-b border-gray-50">
                <h2 className="text-sm font-semibold text-gray-900">All Tasks</h2>
              </div>
              {tasks.length === 0 ? (
                <div className="text-center py-16">
                  <ClipboardList size={32} className="text-gray-300 mx-auto mb-3" />
                  <p className="text-sm text-gray-500">No tasks assigned yet.</p>
                </div>
              ) : (
                <div className="divide-y divide-gray-50">
                  {tasks.map(t => (
                    <Link key={t.id} to={`/worker/tasks/${t.id}`}
                      className="flex items-center justify-between px-5 py-4 hover:bg-gray-50 transition-colors">
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-gray-900 truncate">{t.title}</p>
                        <p className="text-xs text-gray-400 mt-0.5">{t.location} · {t.category}</p>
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
          </>
        )}
      </div>
    </Sidebar>
  );
}
