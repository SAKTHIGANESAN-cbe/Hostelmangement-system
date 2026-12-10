import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Tasks() {
  const navigate = useNavigate();
  const [tasks, setTasks] = useState(() => JSON.parse(localStorage.getItem("tasks") || "[]"));
  const [title, setTitle] = useState("");

  const save = (next) => {
    setTasks(next);
    localStorage.setItem("tasks", JSON.stringify(next));
  };

  const add = (event) => {
    event.preventDefault();
    if (!title.trim()) return;
    save([...tasks, { id: Date.now(), title: title.trim(), done: false }]);
    setTitle("");
  };

  const toggle = (id) => {
    save(tasks.map((task) => task.id === id ? { ...task, done: !task.done } : task));
  };

  const remove = (id) => {
    save(tasks.filter((task) => task.id !== id));
  };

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
          <Link to="/dashboard">Dashboard</Link>
          <Link className="active" to="/tasks">Tasks</Link>
          <button type="button" onClick={logout}>Logout</button>
        </nav>
      </aside>
      <section className="content">
        <h1>Tasks</h1>
        <form className="task-form" onSubmit={add}>
          <input value={title} onChange={(event) => setTitle(event.target.value)} placeholder="Enter task" />
          <button type="submit">Add</button>
        </form>
        <div className="box">
          {tasks.length === 0 && <p>No tasks</p>}
          {tasks.map((task) => (
            <div className={task.done ? "task-row done" : "task-row"} key={task.id}>
              <input type="checkbox" checked={task.done} onChange={() => toggle(task.id)} />
              <strong>{task.title}</strong>
              <button type="button" onClick={() => remove(task.id)}>Delete</button>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}

export default Tasks;
