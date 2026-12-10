import { BrowserRouter, Navigate, Outlet, Route, Routes } from "react-router-dom";
import Projects from "./pages/projects";
import Login from "./pages/login";
import Tasks from "./pages/tasks";
import Dashboard from "./pages/dashboard";
import Register from "./pages/Register";
import Admin from "./pages/admin/adminlayout";
import AdminDashboard from "./pages/admin/dashboard";
import Details from "./pages/admin/userDetails";
import Settings from "./pages/admin/settings";

function ProtectedApp() {
  const token = localStorage.getItem("token");
  return token ? <Outlet /> : <Navigate to="/" replace />;
}

function NotFound() {
  return <Navigate to="/dashboard" replace />;
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/login" element={<Navigate to="/" replace />} />
        <Route path="/register" element={<Register />} />
        <Route path="/signup" element={<Navigate to="/register" replace />} />
        <Route path="/sign-in" element={<Navigate to="/" replace />} />
        <Route path="/sign-up" element={<Navigate to="/register" replace />} />
        <Route element={<ProtectedApp />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/overview" element={<Navigate to="/dashboard" replace />} />
          <Route path="/home" element={<Navigate to="/dashboard" replace />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/projects/:projectId" element={<Projects />} />
          <Route path="/tasks" element={<Tasks />} />
          <Route path="/tasks/:taskId" element={<Tasks />} />
          <Route path="/admin" element={<Admin />}>
            <Route index element={<Navigate to="dashboard" replace />} />
            <Route path="dashboard" element={<AdminDashboard />} />
            <Route path="userdetails" element={<Details />} />
            <Route path="people" element={<Navigate to="/admin/userdetails" replace />} />
            <Route path="users" element={<Navigate to="/admin/userdetails" replace />} />
            <Route path="settings" element={<Settings />} />
          </Route>
          <Route path="/settings" element={<Navigate to="/admin/settings" replace />} />
        </Route>
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;