import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { Wrench, Loader2, ChevronDown } from "lucide-react";
import { useAuth } from "../../context/AuthContext";

const DEMO = {
  USER:   { email: "user@fixmyspace.com",   password: "user123" },
  WORKER: { email: "worker@fixmyspace.com", password: "worker123" },
  ADMIN:  { email: "admin@fixmyspace.com",  password: "admin123" },
};

export default function Login() {
  const { login, loading } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [role, setRole] = useState("");
  const [error, setError] = useState("");
  const from = location.state?.from?.pathname;

  const handleRoleChange = (e) => {
    setRole(e.target.value);
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!role) { setError("Please select a role."); return; }
    setError("");
    const { email, password } = DEMO[role];
    try {
      const user = await login(email, password);
      const redirect = from || (user.role === "ADMIN" ? "/admin" : user.role === "WORKER" ? "/worker" : "/dashboard");
      navigate(redirect, { replace: true });
    } catch (err) {
      if (!err.response) setError("Cannot reach the server. Make sure the backend is running on port 8080.");
      else setError(err.response?.data?.message || "Sign in failed. Please try again.");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-2 mb-6">
            <div className="w-9 h-9 bg-primary-600 rounded-xl flex items-center justify-center">
              <Wrench size={18} className="text-white" />
            </div>
            <span className="text-xl font-bold text-gray-900">FixMySpace</span>
          </Link>
          <h1 className="text-2xl font-bold text-gray-900">Welcome back</h1>
          <p className="text-sm text-gray-500 mt-1">Select your role to sign in</p>
        </div>

        <div className="card p-6">
          {error && <div className="mb-4 px-4 py-3 bg-red-50 border border-red-100 rounded-lg text-sm text-red-600">{error}</div>}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="label">Select Role</label>
              <div className="relative">
                <select className="input appearance-none pr-10" value={role} onChange={handleRoleChange}>
                  <option value="">-- Choose your role --</option>
                  <option value="USER">User</option>
                  <option value="WORKER">Maintenance Worker</option>
                  <option value="ADMIN">Admin</option>
                </select>
                <ChevronDown size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
              </div>
            </div>
            <button type="submit" disabled={loading || !role} className="btn-primary w-full justify-center py-2.5">
              {loading ? <><Loader2 size={16} className="animate-spin" /> Signing in…</> : "Sign in"}
            </button>
          </form>
        </div>

        <p className="text-center text-sm text-gray-500 mt-5">
          Need a custom account?{" "}
          <Link to="/register" className="text-primary-600 font-medium hover:underline">Register here</Link>
        </p>
      </div>
    </div>
  );
}
