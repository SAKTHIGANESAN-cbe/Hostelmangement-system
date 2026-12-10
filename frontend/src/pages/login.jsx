import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../components/api";
import { jwtDecode } from "jwt-decode";

function Login() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setLoading(true);
    try {
      const response = await API.post("/api/auth/login", form);
      if (response.data.success) {
        localStorage.setItem("token", response.data.token);
        localStorage.setItem("pulsework-user", JSON.stringify(response.data.user));
        const decoded = jwtDecode(response.data.token);
        navigate(decoded.role === "admin" ? "/admin/dashboard" : "/dashboard");
      }
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Unable to sign in. Check the server and try again.");
    } finally {
      setLoading(false);
    }
  };

  const continueDemo = () => {
    localStorage.setItem("token", "demo-session");
    localStorage.setItem("pulsework-user", JSON.stringify({ name: "Alex Morgan", email: "alex@pulsework.com" }));
    navigate("/dashboard");
  };

  return (
    <div className="auth-page">
      <section className="auth-brand-panel">
        <Link className="auth-brand" to="/">
          <span className="brand-mark">P</span>
          <span>Pulsework</span>
        </Link>
        <div className="auth-hero">
          <p className="auth-kicker">One workspace. Every team.</p>
          <h2>Turn plans into <span>progress.</span></h2>
          <p>Projects, tasks, and conversations stay in sync so your team can focus on work that matters.</p>
        </div>
      </section>
      <main className="auth-form-panel">
        <form className="auth-card" onSubmit={handleSubmit}>
          <p className="eyebrow">Welcome back</p>
          <h1>Sign in to Pulsework</h1>
          {error && <div className="form-error">{error}</div>}
          <label>
            Email
            <input type="email" name="email" value={form.email} onChange={handleChange} placeholder="you@example.com" required />
          </label>
          <label>
            Password
            <input type="password" name="password" value={form.password} onChange={handleChange} placeholder="Enter your password" required />
          </label>
          <button className="primary-button full" type="submit" disabled={loading}>
            {loading ? "Signing in..." : "Sign in"}
          </button>
          <button className="secondary-button full" type="button" onClick={continueDemo}>
            Continue with demo workspace
          </button>
          <p className="auth-switch">New to Pulsework? <Link to="/register">Create an account</Link></p>
        </form>
      </main>
    </div>
  );
}

export default Login;
