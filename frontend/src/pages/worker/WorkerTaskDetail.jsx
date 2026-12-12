import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { ArrowLeft, Loader2, MapPin, Tag, Calendar, CheckCircle } from "lucide-react";
import Sidebar from "../../layouts/Sidebar";
import StatusBadge from "../../components/StatusBadge";
import { complaintsApi } from "../../services/api";

const WORKER_STATUSES = ["IN_PROGRESS", "COMPLETED"];

export default function WorkerTaskDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [task, setTask] = useState(null);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [status, setStatus] = useState("");
  const [remarks, setRemarks] = useState("");
  const [updating, setUpdating] = useState(false);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    Promise.all([complaintsApi.getById(id), complaintsApi.getHistory(id)])
      .then(([t, h]) => { setTask(t.data); setHistory(h.data); setStatus(t.data.status); })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [id]);

  const handleUpdate = async (e) => {
    e.preventDefault();
    setUpdating(true);
    try {
      await complaintsApi.updateStatus(id, status, remarks);
      setSuccess(true);
      setTimeout(() => navigate("/worker/tasks"), 1500);
    } catch {}
    finally { setUpdating(false); }
  };

  if (loading) return <Sidebar><div className="flex items-center justify-center h-64"><Loader2 size={24} className="animate-spin text-primary-500" /></div></Sidebar>;
  if (!task) return <Sidebar><div className="text-center py-20 text-gray-500">Task not found.</div></Sidebar>;

  return (
    <Sidebar>
      <div className="max-w-3xl mx-auto space-y-5">
        <div className="flex items-center gap-3">
          <Link to="/worker/tasks" className="btn-ghost p-2"><ArrowLeft size={18} /></Link>
          <h1 className="text-xl font-bold text-gray-900 truncate">{task.title}</h1>
        </div>

        <div className="grid md:grid-cols-3 gap-4">
          <div className="md:col-span-2 space-y-4">
            <div className="card p-5">
              <h2 className="text-sm font-semibold text-gray-700 mb-3">Task Details</h2>
              <p className="text-sm text-gray-600 leading-relaxed mb-4">{task.description}</p>
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div className="flex items-center gap-2 text-gray-500"><Tag size={14} /> {task.category}</div>
                <div className="flex items-center gap-2 text-gray-500"><MapPin size={14} /> {task.location}</div>
                <div className="flex items-center gap-2 text-gray-500"><Calendar size={14} /> {new Date(task.createdAt).toLocaleDateString()}</div>
              </div>
            </div>

            {task.imageUrl && (
              <div className="card p-5">
                <h2 className="text-sm font-semibold text-gray-700 mb-3">Reference Photo</h2>
                <img src={task.imageUrl} alt="task" className="rounded-lg max-h-64 object-cover" />
              </div>
            )}

            {!success && (
              <div className="card p-5">
                <h2 className="text-sm font-semibold text-gray-700 mb-4">Update Status</h2>
                <form onSubmit={handleUpdate} className="space-y-4">
                  <div>
                    <label className="label">New Status</label>
                    <select className="input" value={status} onChange={e => setStatus(e.target.value)}>
                      {WORKER_STATUSES.map(s => <option key={s} value={s}>{s.replace("_"," ")}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="label">Remarks / Notes</label>
                    <textarea rows={3} className="input resize-none" placeholder="Add completion notes or progress update…"
                      value={remarks} onChange={e => setRemarks(e.target.value)} />
                  </div>
                  <button type="submit" disabled={updating} className="btn-primary w-full justify-center">
                    {updating ? <><Loader2 size={16} className="animate-spin" /> Updating…</> : "Update Status"}
                  </button>
                </form>
              </div>
            )}

            {success && (
              <div className="card p-5 flex items-center gap-3 text-emerald-600">
                <CheckCircle size={20} /> <span className="text-sm font-medium">Status updated successfully!</span>
              </div>
            )}
          </div>

          <div className="space-y-4">
            <div className="card p-5">
              <h2 className="text-sm font-semibold text-gray-700 mb-3">Status</h2>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-500">Current</span>
                  <StatusBadge status={task.status} />
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-500">Priority</span>
                  <StatusBadge status={task.priority} />
                </div>
              </div>
            </div>

            <div className="card p-5">
              <h2 className="text-sm font-semibold text-gray-700 mb-3">History</h2>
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
