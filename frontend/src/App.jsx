import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { ProtectedRoute, PublicRoute } from "./routes/ProtectedRoute";

import Landing from "./pages/Landing";
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";
import ForgotPassword from "./pages/auth/ForgotPassword";

import UserDashboard from "./pages/user/UserDashboard";
import ReportIssue from "./pages/user/ReportIssue";
import MyComplaints from "./pages/user/MyComplaints";
import ComplaintDetail from "./pages/user/ComplaintDetail";

import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminComplaints from "./pages/admin/AdminComplaints";
import AdminWorkers from "./pages/admin/AdminWorkers";
import AdminAnalytics from "./pages/admin/AdminAnalytics";

import WorkerDashboard from "./pages/worker/WorkerDashboard";
import WorkerTasks from "./pages/worker/WorkerTasks";
import WorkerTaskDetail from "./pages/worker/WorkerTaskDetail";

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          {/* Public */}
          <Route path="/" element={<Landing />} />
          <Route path="/login" element={<PublicRoute><Login /></PublicRoute>} />
          <Route path="/register" element={<PublicRoute><Register /></PublicRoute>} />
          <Route path="/forgot-password" element={<ForgotPassword />} />

          {/* User */}
          <Route path="/dashboard" element={<ProtectedRoute roles={["USER"]}><UserDashboard /></ProtectedRoute>} />
          <Route path="/dashboard/report" element={<ProtectedRoute roles={["USER"]}><ReportIssue /></ProtectedRoute>} />
          <Route path="/dashboard/complaints" element={<ProtectedRoute roles={["USER"]}><MyComplaints /></ProtectedRoute>} />
          <Route path="/dashboard/complaints/:id" element={<ProtectedRoute roles={["USER"]}><ComplaintDetail /></ProtectedRoute>} />

          {/* Admin */}
          <Route path="/admin" element={<ProtectedRoute roles={["ADMIN"]}><AdminDashboard /></ProtectedRoute>} />
          <Route path="/admin/complaints" element={<ProtectedRoute roles={["ADMIN"]}><AdminComplaints /></ProtectedRoute>} />
          <Route path="/admin/complaints/:id" element={<ProtectedRoute roles={["ADMIN"]}><ComplaintDetail /></ProtectedRoute>} />
          <Route path="/admin/workers" element={<ProtectedRoute roles={["ADMIN"]}><AdminWorkers /></ProtectedRoute>} />
          <Route path="/admin/analytics" element={<ProtectedRoute roles={["ADMIN"]}><AdminAnalytics /></ProtectedRoute>} />

          {/* Worker */}
          <Route path="/worker" element={<ProtectedRoute roles={["WORKER"]}><WorkerDashboard /></ProtectedRoute>} />
          <Route path="/worker/tasks" element={<ProtectedRoute roles={["WORKER"]}><WorkerTasks /></ProtectedRoute>} />
          <Route path="/worker/tasks/:id" element={<ProtectedRoute roles={["WORKER"]}><WorkerTaskDetail /></ProtectedRoute>} />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}
