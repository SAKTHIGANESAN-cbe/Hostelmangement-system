import { useState } from "react";
import AppLayout from "../components/AppLayout";

const seedTasks = [
  { id: 1, title: "Finalize onboarding flow", project: "Website redesign", status: "In progress", priority: "High", due: "Today" },
  { id: 2, title: "Review campaign assets", project: "Spring campaign", status: "Review", priority: "Medium", due: "Tomorrow" },
  { id: 3, title: "Prepare sprint report", project: "Team operations", status: "To do", priority: "Low", due: "Jun 18" },
  { id: 4, title: "User testing sessions", project: "Mobile app", status: "In progress", priority: "High", due: "Jun 20" },
];

function Tasks() {
  const [tasks, setTasks] = useState(() => JSON.parse(localStorage.getItem("pulsework-tasks") || "null") || seedTasks);
  const [filter, setFilter] = useState("All");
  const [title, setTitle] = useState("");
  const [showForm, setShowForm] = useState(false);

  const visibleTasks = filter === "All" ? tasks : tasks.filter((task) => task.status === filter);

  const addTask = (event) => {
    event.preventDefault();
    if (!title.trim()) return;
    const next = [...tasks, { id: Date.now(), title: title.trim(), project: "Website redesign", status: "To do", priority: "Medium", due: "Not set" }];
    setTasks(next);
    localStorage.setItem("pulsework-tasks", JSON.stringify(next));
    setTitle("");
    setShowForm(false);
  };

  return (
    <AppLayout
      title="Tasks"
      action={<button className="primary-button" onClick={() => setShowForm(true)}>Add task</button>}
    >
      <section className="task-toolbar">
        {["All", "To do", "In progress", "Review"].map((item) => (
          <button key={item} className={filter === item ? "active" : ""} onClick={() => setFilter(item)}>
            {item}
          </button>
        ))}
      </section>
      {showForm && (
        <form className="inline-form" onSubmit={addTask}>
          <input autoFocus value={title} onChange={(event) => setTitle(event.target.value)} placeholder="Task name" />
          <button className="primary-button" type="submit">Add</button>
          <button className="secondary-button" type="button" onClick={() => setShowForm(false)}>Cancel</button>
        </form>
      )}
      <section className="panel task-list">
        {visibleTasks.map((task) => (
          <article className="full-task-row" key={task.id}>
            <button
              className={task.status === "Completed" ? "task-check checked" : "task-check"}
              aria-label="Toggle task"
              onClick={() => {
                const next = tasks.map((item) => item.id === task.id ? { ...item, status: item.status === "Completed" ? "To do" : "Completed" } : item);
                setTasks(next);
                localStorage.setItem("pulsework-tasks", JSON.stringify(next));
              }}
            />
            <div className="task-name"><strong>{task.title}</strong><small>{task.project}</small></div>
            <span className={`status-chip ${task.status.toLowerCase().replace(" ", "-")}`}>{task.status}</span>
            <span className={`priority ${task.priority.toLowerCase()}`}>{task.priority}</span>
            <span className="due-date">{task.due}</span>
          </article>
        ))}
        {visibleTasks.length === 0 && <div className="empty-state">No tasks in this view.</div>}
      </section>
    </AppLayout>
  );
}

export default Tasks;
