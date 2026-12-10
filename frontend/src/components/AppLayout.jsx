import { Link, useLocation, useNavigate } from "react-router-dom";

const navigation = [
  { to: "/dashboard", label: "Overview", icon: "grid" },
  { to: "/projects", label: "Projects", icon: "folder" },
  { to: "/tasks", label: "Tasks", icon: "check" },
];

function Icon({ name }) {
  const paths = {
    grid: "M3 3h7v7H3V3Zm11 0h7v7h-7V3ZM3 14h7v7H3v-7Zm11 0h7v7h-7v-7Z",
    folder: "M3 6h7l2 2h9v11H3V6Z",
    check: "M20 6 9 17l-5-5",
  };
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      {name === "grid" ? <path d={paths[name]} /> : name === "folder" ? <path d={paths[name]} /> : <path d={paths[name]} fill="none" stroke="currentColor" strokeWidth="2" />}
    </svg>
  );
}

export default function AppLayout({ children, title, action }) {
  const location = useLocation();
  const navigate = useNavigate();
  const storedUser = JSON.parse(localStorage.getItem("pulsework-user") || "{}");

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("pulsework-user");
    navigate("/");
  };

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <Link className="brand" to="/dashboard">
          <span className="brand-mark">P</span>
          <span>Pulsework</span>
        </Link>
        <nav className="side-nav" aria-label="Main navigation">
          {navigation.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className={location.pathname === item.to ? "active" : ""}
            >
              <Icon name={item.icon} />
              <span>{item.label}</span>
            </Link>
          ))}
        </nav>
        <div className="sidebar-footer">
          <Link to="/admin/dashboard" className="sidebar-link">
            <Icon name="grid" />
            <span>Admin</span>
          </Link>
          <button className="sidebar-link" onClick={logout}>
            <span className="logout-dot">↗</span>
            <span>Log out</span>
          </button>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div>
            <p className="eyebrow">Workspace</p>
            <h1>{title}</h1>
          </div>
          <div className="topbar-actions">
            {action}
            <button className="avatar" aria-label="Open profile">
              {(storedUser.name || "Alex Morgan").slice(0, 1)}
            </button>
          </div>
        </header>
        {children}
      </main>
    </div>
  );
}
