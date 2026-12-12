import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ClipboardList, Users, CheckCircle, AlertCircle, TrendingUp, Clock, Loader2 } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from "recharts";
import Sidebar from "../../layouts/Sidebar";
import StatCard from "../../components/StatCard";
import StatusBadge from "../../components/StatusBadge";
import { complaintsApi, usersApi } from "../../services/api";

const COLORS = ["#f59e0b","#3b82f6","#6366f1","#10b981","#ef4444"];

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [recent, setRecent] = useState([]);
  const [chartData, setChartData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([complaintsApi.getStats(), complaintsApi.getAll({ limit: 8, sort: "createdAt,desc" })])
      .then(([s, r]) => {
        setStats(s.data);
        setRecent(r.data.content || r.data);
        setChartData([
          { name: "Pending", value: s.data.pending || 0 },
          { name: "Assigned", value: s.data.assigned || 0 },
          { name: "In Progress", value: s.data.inProgress || 0 },
          { name: "Completed", value: s.data.completed || 0 },
          { name: "Rejected", value: s.data.rejected || 0 },
        ]);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  return (
    <Sidebar>
      <div className="max-w-6xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-gray-900">Admin Overview</h1>
            <p className="text-sm text-gray-500 mt-0.5">Platform-wide maintenance statistics</p>
          </div>
          <Link to="/admin/complaints" className="btn-primary">Manage Complaints</Link>
        </div>

        {loading ? (
          <div className="flex items-center justify-center h-40"><Loader2 size={24} className="animate-spin text-primary-500" /></div>
        ) : (
          <>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <StatCard label="Total Complaints" value={stats?.total ?? 0} icon={ClipboardList} color="blue" />
              <StatCard label="Pending" value={stats?.pending ?? 0} icon={AlertCircle} color="amber" />
              <StatCard label="In Progress" value={stats?.inProgress ?? 0} icon={TrendingUp} color="indigo" />
              <StatCard label="Completed" value={stats?.completed ?? 0} icon={CheckCircle} color="green" />
            </div>

            <div className="grid lg:grid-cols-3 gap-5">
              <div className="card p-5 lg:col-span-2">
                <h2 className="text-sm font-semibold text-gray-900 mb-4">Complaints by Status</h2>
                <ResponsiveContainer width="100%" height={200}>
                  <BarChart data={chartData} barSize={32}>
                    <XAxis dataKey="name" tick={{ fontSize: 12 }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fontSize: 12 }} axisLine={false} tickLine={false} />
                    <Tooltip contentStyle={{ borderRadius: 8, border: "1px solid #e5e7eb", fontSize: 12 }} />
                    <Bar dataKey="value" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>

              <div className="card p-5">
                <h2 className="text-sm font-semibold text-gray-900 mb-4">Distribution</h2>
                <ResponsiveContainer width="100%" height={200}>
                  <PieChart>
                    <Pie data={chartData} cx="50%" cy="50%" innerRadius={50} outerRadius={80} paddingAngle={3} dataKey="value">
                      {chartData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                    </Pie>
                    <Tooltip contentStyle={{ borderRadius: 8, border: "1px solid #e5e7eb", fontSize: 12 }} />
                    <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: 11 }} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="card overflow-hidden">
              <div className="flex items-center justify-between px-5 py-4 border-b border-gray-50">
                <h2 className="text-sm font-semibold text-gray-900">Recent Complaints</h2>
                <Link to="/admin/complaints" className="text-xs text-primary-600 hover:underline font-medium">View all</Link>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-gray-100 bg-gray-50">
                      {["Title","Category","Location","Priority","Status","Date"].map(h => (
                        <th key={h} className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                    {recent.map(c => (
                      <tr key={c.id} className="hover:bg-gray-50 transition-colors">
                        <td className="px-5 py-3.5">
                          <Link to={`/admin/complaints/${c.id}`} className="font-medium text-gray-900 hover:text-primary-600">{c.title}</Link>
                        </td>
                        <td className="px-5 py-3.5 text-gray-500">{c.category}</td>
                        <td className="px-5 py-3.5 text-gray-500">{c.location}</td>
                        <td className="px-5 py-3.5"><StatusBadge status={c.priority} /></td>
                        <td className="px-5 py-3.5"><StatusBadge status={c.status} /></td>
                        <td className="px-5 py-3.5 text-gray-400">{new Date(c.createdAt).toLocaleDateString()}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        )}
      </div>
    </Sidebar>
  );
}
