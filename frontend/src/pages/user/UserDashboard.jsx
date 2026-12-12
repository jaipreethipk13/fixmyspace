import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ClipboardList, Clock, Loader2, PlusCircle, CheckCircle, AlertCircle, TrendingUp } from "lucide-react";
import Sidebar from "../../layouts/Sidebar";
import StatCard from "../../components/StatCard";
import StatusBadge from "../../components/StatusBadge";
import { complaintsApi } from "../../services/api";
import { useAuth } from "../../context/AuthContext";

export default function UserDashboard() {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  const [recent, setRecent] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([complaintsApi.getStats(), complaintsApi.getAll({ limit: 5 })])
      .then(([s, r]) => { setStats(s.data); setRecent(r.data.content || r.data); })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  return (
    <Sidebar>
      <div className="max-w-5xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-gray-900">Welcome back, {user?.name?.split(" ")[0]} 👋</h1>
            <p className="text-sm text-gray-500 mt-0.5">Here's an overview of your maintenance requests.</p>
          </div>
          <Link to="/dashboard/report" className="btn-primary">
            <PlusCircle size={16} /> Report Issue
          </Link>
        </div>

        {loading ? (
          <div className="flex items-center justify-center h-40"><Loader2 size={24} className="animate-spin text-primary-500" /></div>
        ) : (
          <>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <StatCard label="Total" value={stats?.total ?? 0} icon={ClipboardList} color="blue" />
              <StatCard label="Pending" value={stats?.pending ?? 0} icon={AlertCircle} color="amber" />
              <StatCard label="In Progress" value={stats?.inProgress ?? 0} icon={TrendingUp} color="indigo" />
              <StatCard label="Completed" value={stats?.completed ?? 0} icon={CheckCircle} color="green" />
            </div>

            <div className="card">
              <div className="flex items-center justify-between px-5 py-4 border-b border-gray-50">
                <h2 className="text-sm font-semibold text-gray-900">Recent Complaints</h2>
                <Link to="/dashboard/complaints" className="text-xs text-primary-600 hover:underline font-medium">View all</Link>
              </div>
              {recent.length === 0 ? (
                <div className="text-center py-12">
                  <ClipboardList size={32} className="text-gray-300 mx-auto mb-3" />
                  <p className="text-sm text-gray-500">No complaints yet.</p>
                  <Link to="/dashboard/report" className="btn-primary mt-4 inline-flex">Report your first issue</Link>
                </div>
              ) : (
                <div className="divide-y divide-gray-50">
                  {recent.map(c => (
                    <Link key={c.id} to={`/dashboard/complaints/${c.id}`}
                      className="flex items-center justify-between px-5 py-3.5 hover:bg-gray-50 transition-colors">
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-gray-900 truncate">{c.title}</p>
                        <p className="text-xs text-gray-400 mt-0.5">{c.location} · {new Date(c.createdAt).toLocaleDateString()}</p>
                      </div>
                      <div className="flex items-center gap-2 ml-4 flex-shrink-0">
                        <StatusBadge status={c.priority} />
                        <StatusBadge status={c.status} />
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
