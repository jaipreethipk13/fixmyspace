import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Upload, X, Loader2, CheckCircle } from "lucide-react";
import Sidebar from "../../layouts/Sidebar";
import { complaintsApi } from "../../services/api";

const CATEGORIES = ["Electrical","Plumbing","HVAC","Structural","Cleaning","Security","Elevator","Internet/IT","Other"];
const PRIORITIES = ["LOW","MEDIUM","HIGH","URGENT"];

export default function ReportIssue() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ title: "", category: "", description: "", location: "", priority: "MEDIUM" });
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errors, setErrors] = useState({});

  const set = k => e => setForm(p => ({ ...p, [k]: e.target.value }));

  const handleImage = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setImage(file);
    setPreview(URL.createObjectURL(file));
  };

  const validate = () => {
    const e = {};
    if (!form.title.trim()) e.title = "Title is required";
    if (!form.category) e.category = "Select a category";
    if (!form.description.trim() || form.description.length < 10) e.description = "Provide at least 10 characters";
    if (!form.location.trim()) e.location = "Location is required";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    try {
      const fd = new FormData();
      Object.entries(form).forEach(([k, v]) => fd.append(k, v));
      if (image) fd.append("image", image);
      await complaintsApi.create(fd);
      setSuccess(true);
      setTimeout(() => navigate("/dashboard/complaints"), 1500);
    } catch (err) {
      setErrors({ api: err.response?.data?.message || "Submission failed. Please try again." });
    } finally { setLoading(false); }
  };

  if (success) return (
    <Sidebar>
      <div className="flex flex-col items-center justify-center h-64 gap-4">
        <CheckCircle size={48} className="text-emerald-500" />
        <p className="text-lg font-semibold text-gray-900">Issue reported successfully!</p>
        <p className="text-sm text-gray-500">Redirecting to your complaints…</p>
      </div>
    </Sidebar>
  );

  return (
    <Sidebar>
      <div className="max-w-2xl mx-auto">
        <div className="mb-6">
          <h1 className="text-xl font-bold text-gray-900">Report a New Issue</h1>
          <p className="text-sm text-gray-500 mt-0.5">Fill in the details below and we'll get it resolved.</p>
        </div>

        <div className="card p-6">
          {errors.api && <div className="mb-4 px-4 py-3 bg-red-50 border border-red-100 rounded-lg text-sm text-red-600">{errors.api}</div>}
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="label">Issue Title *</label>
              <input className={`input ${errors.title ? "border-red-300" : ""}`} placeholder="e.g. Broken AC in Room 204" value={form.title} onChange={set("title")} />
              {errors.title && <p className="text-xs text-red-500 mt-1">{errors.title}</p>}
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="label">Category *</label>
                <select className={`input ${errors.category ? "border-red-300" : ""}`} value={form.category} onChange={set("category")}>
                  <option value="">Select category</option>
                  {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
                {errors.category && <p className="text-xs text-red-500 mt-1">{errors.category}</p>}
              </div>
              <div>
                <label className="label">Priority</label>
                <select className="input" value={form.priority} onChange={set("priority")}>
                  {PRIORITIES.map(p => <option key={p} value={p}>{p}</option>)}
                </select>
              </div>
            </div>

            <div>
              <label className="label">Location *</label>
              <input className={`input ${errors.location ? "border-red-300" : ""}`} placeholder="e.g. Block A, Floor 2, Room 204" value={form.location} onChange={set("location")} />
              {errors.location && <p className="text-xs text-red-500 mt-1">{errors.location}</p>}
            </div>

            <div>
              <label className="label">Description *</label>
              <textarea rows={4} className={`input resize-none ${errors.description ? "border-red-300" : ""}`}
                placeholder="Describe the issue in detail…" value={form.description} onChange={set("description")} />
              {errors.description && <p className="text-xs text-red-500 mt-1">{errors.description}</p>}
            </div>

            <div>
              <label className="label">Attach Photo (optional)</label>
              {preview ? (
                <div className="relative inline-block">
                  <img src={preview} alt="preview" className="w-40 h-32 object-cover rounded-lg border border-gray-200" />
                  <button type="button" onClick={() => { setImage(null); setPreview(null); }}
                    className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center hover:bg-red-600">
                    <X size={12} />
                  </button>
                </div>
              ) : (
                <label className="flex flex-col items-center justify-center w-full h-28 border-2 border-dashed border-gray-200 rounded-xl cursor-pointer hover:border-primary-300 hover:bg-primary-50 transition-colors">
                  <Upload size={20} className="text-gray-400 mb-2" />
                  <span className="text-sm text-gray-500">Click to upload image</span>
                  <span className="text-xs text-gray-400 mt-0.5">PNG, JPG up to 5MB</span>
                  <input type="file" accept="image/*" className="hidden" onChange={handleImage} />
                </label>
              )}
            </div>

            <div className="flex gap-3 pt-2">
              <button type="button" onClick={() => navigate(-1)} className="btn-secondary flex-1 justify-center">Cancel</button>
              <button type="submit" disabled={loading} className="btn-primary flex-1 justify-center">
                {loading ? <><Loader2 size={16} className="animate-spin" /> Submitting…</> : "Submit Issue"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </Sidebar>
  );
}
