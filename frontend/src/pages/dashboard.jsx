import { Link, useNavigate } from "react-router-dom";

function Dashboard() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user") || "{}");
  const tasks = JSON.parse(localStorage.getItem("tasks") || "[]");

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <main className="layout">
      <aside className="sidebar">
        <Link className="brand" to="/dashboard">Hostel Management</Link>
        <nav className="nav">
          <Link className="active" to="/dashboard">Dashboard</Link>
          <Link to="/tasks">Tasks</Link>
          <button type="button" onClick={logout}>Logout</button>
        </nav>
      </aside>
      <section className="content">
        <h1>Dashboard</h1>
        <div className="cards">
          <div className="card">Student<strong>{user.name || "Student"}</strong></div>
          <div className="card">Total tasks<strong>{tasks.length}</strong></div>
          <div className="card">Completed<strong>{tasks.filter((task) => task.done).length}</strong></div>
        </div>
        <div className="box">
          <p>Welcome to the Hostel Management System.</p>
          <Link to="/tasks">Open tasks</Link>
        </div>
      </section>
    </main>
  );
}

export default Dashboard;
