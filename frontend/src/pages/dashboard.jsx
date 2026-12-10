import { Link } from "react-router-dom";
import AppLayout from "../components/AppLayout";

const stats = [{label:"Active projects",value:"8",tone:"blue"},{label:"Tasks completed",value:"124",tone:"green"},{label:"In progress",value:"32",tone:"orange"},{label:"Team focus",value:"92%",tone:"purple"}];
const tasks = [{title:"Finalize onboarding flow",project:"Product redesign",status:"In progress",due:"Today"},{title:"Review campaign assets",project:"Spring campaign",status:"Review",due:"Tomorrow"},{title:"Prepare sprint report",project:"Operations",status:"To do",due:"Jun 18"}];

function Dashboard() {
  const user = JSON.parse(localStorage.getItem("pulsework-user") || "{}");
  return <AppLayout title="Overview" action={<Link className="primary-button" to="/projects">New project</Link>}>
    <section className="welcome-row"><div><p className="eyebrow">Monday, June 16</p><h2>Good morning, {user.name?.split(" ")[0] || "Alex"}</h2></div></section>
    <section className="stats-grid">{stats.map((stat) => <article className="stat-card" key={stat.label}><div className={`stat-icon ${stat.tone}`} /><p>{stat.label}</p><strong>{stat.value}</strong><span>{stat.label === "Active projects" ? "+2 this month" : stat.label === "Tasks completed" ? "18 this week" : stat.label === "In progress" ? "6 due soon" : "+4% vs last week"}</span></article>)}</section>
    <section className="dashboard-grid">
      <article className="panel progress-panel"><div className="panel-heading"><div><p className="eyebrow">This week</p><h3>Work progress</h3></div></div><div className="chart">{[48,68,54,82,72,94,76].map((height,index) => <div className="chart-column" key={index}><div className="chart-track"><span style={{height:`${height}%`}} /></div><small>{["M","T","W","T","F","S","S"][index]}</small></div>)}</div></article>
      <article className="panel focus-panel"><div className="panel-heading"><div><p className="eyebrow">Team pulse</p><h3>Focus</h3></div></div><div className="focus-score"><div className="score-ring"><strong>92%</strong></div><div><b>Healthy</b><p>Team capacity is balanced</p></div></div></article>
    </section>
    <article className="panel task-panel"><div className="panel-heading"><div><p className="eyebrow">Upcoming</p><h3>Priority tasks</h3></div><Link className="text-link" to="/tasks">View all</Link></div><div className="task-table">{tasks.map((task) => <div className="task-row" key={task.title}><span className="task-check" /><div className="task-name"><strong>{task.title}</strong><small>{task.project}</small></div><span className="status-chip">{task.status}</span><span className="due-date">{task.due}</span></div>)}</div></article>
  </AppLayout>;
}
export default Dashboard;
