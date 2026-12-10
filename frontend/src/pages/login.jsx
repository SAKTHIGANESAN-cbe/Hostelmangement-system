import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../components/api";

function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const submit = async (event) => {
    event.preventDefault();
    setError("");
    try {
      const response = await API.post("/api/auth/login", { email, password });
      localStorage.setItem("token", response.data.token);
      localStorage.setItem("user", JSON.stringify(response.data.user));
      navigate("/dashboard");
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Login failed");
    }
  };

  const demo = () => {
    localStorage.setItem("token", "demo");
    localStorage.setItem("user", JSON.stringify({ name: "Student" }));
    navigate("/dashboard");
  };

  return (
    <main className="auth-page">
      <form className="auth-box" onSubmit={submit}>
        <h1>Login</h1>
        {error && <p className="error">{error}</p>}
        <label>Email
          <input type="email" value={email} onChange={(event) => setEmail(event.target.value)} required />
        </label>
        <label>Password
          <input type="password" value={password} onChange={(event) => setPassword(event.target.value)} required />
        </label>
        <button type="submit">Login</button>
        <button type="button" onClick={demo}>Demo login</button>
        <p><Link to="/register">Create account</Link></p>
      </form>
    </main>
  );
}

export default Login;
