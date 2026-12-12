import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, Loader2, MapPin, Calendar, Tag, User } from "lucide-react";
import Sidebar from "../../layouts/Sidebar";
import StatusBadge from "../../components/StatusBadge";
import { complaintsApi } from "../../services/api";

export default function ComplaintDetail() {
  const { id } = useParams();
  const [complaint, setComplaint] = useState(null);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([complaintsApi.getById(id), complaintsApi.getHistory(id)])
      .then(([c, h]) => { setComplaint(c.data); setHistory(h.data); })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <Sidebar><div className="flex items-center justify-center h-64"><Loader2 size={24} className="animate-spin text-primary-500" /></div></Sidebar>;
  if (!complaint) return <Sidebar><div className="text-center py-20 text-gray-500">Complaint not found.</div></Sidebar>;

  return (
    <Sidebar>
      <div className="max-w-3xl mx-auto space-y-5">
        <div className="flex items-center gap-3">
          <Link to="/dashboard/complaints" className="btn-ghost p-2"><ArrowLeft size={18} /></Link>
          <h1 className="text-xl font-bold text-gray-900 truncate">{complaint.title}</h1>
        </div>

        <div className="grid md:grid-cols-3 gap-4">
          <div className="md:col-span-2 space-y-4">
            <div className="card p-5">
              <h2 className="text-sm font-semibold text-gray-700 mb-3">Details</h2>
              <p className="text-sm text-gray-600 leading-relaxed mb-4">{complaint.description}</p>
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div className="flex items-center gap-2 text-gray-500"><Tag size={14} /> {complaint.category}</div>
                <div className="flex items-center gap-2 text-gray-500"><MapPin size={14} /> {complaint.location}</div>
                <div className="flex items-center gap-2 text-gray-500"><Calendar size={14} /> {new Date(complaint.createdAt).toLocaleDateString()}</div>
                {complaint.assignedWorker && <div className="flex items-center gap-2 text-gray-500"><User size={14} /> {complaint.assignedWorker.name}</div>}
              </div>
            </div>

            {complaint.imageUrl && (
              <div className="card p-5">
                <h2 className="text-sm font-semibold text-gray-700 mb-3">Attached Photo</h2>
                <img src={complaint.imageUrl} alt="complaint" className="rounded-lg max-h-64 object-cover" />
              </div>
            )}
          </div>

          <div className="space-y-4">
            <div className="card p-5">
              <h2 className="text-sm font-semibold text-gray-700 mb-3">Status</h2>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-500">Current</span>
                  <StatusBadge status={complaint.status} />
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-500">Priority</span>
                  <StatusBadge status={complaint.priority} />
                </div>
              </div>
            </div>

            <div className="card p-5">
              <h2 className="text-sm font-semibold text-gray-700 mb-3">Status History</h2>
              {history.length === 0 ? (
                <p className="text-xs text-gray-400">No history yet.</p>
              ) : (
                <div className="space-y-3">
                  {history.map((h, i) => (
                    <div key={i} className="flex gap-3">
                      <div className="flex flex-col items-center">
                        <div className="w-2 h-2 rounded-full bg-primary-400 mt-1 flex-shrink-0" />
                        {i < history.length - 1 && <div className="w-px flex-1 bg-gray-100 mt-1" />}
                      </div>
                      <div className="pb-3">
                        <StatusBadge status={h.status} />
                        {h.remarks && <p className="text-xs text-gray-500 mt-1">{h.remarks}</p>}
                        <p className="text-xs text-gray-400 mt-0.5">{new Date(h.changedAt).toLocaleString()}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </Sidebar>
  );
}
