import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../components/api";

function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "", age: "" });
  const [error, setError] = useState("");

  const change = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value });
  };

  const submit = async (event) => {
    event.preventDefault();
    setError("");
    try {
      await API.post("/api/auth/register", { ...form, age: Number(form.age) });
      navigate("/login");
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Registration failed");
    }
  };

  return (
    <main className="auth-page">
      <form className="auth-box" onSubmit={submit}>
        <h1>Register</h1>
        {error && <p className="error">{error}</p>}
        <label>Name<input name="name" value={form.name} onChange={change} required /></label>
        <label>Email<input type="email" name="email" value={form.email} onChange={change} required /></label>
        <label>Password<input type="password" name="password" value={form.password} onChange={change} required /></label>
        <label>Age<input type="number" name="age" value={form.age} onChange={change} required /></label>
        <button type="submit">Register</button>
        <p><Link to="/login">Back to login</Link></p>
      </form>
    </main>
  );
}

export default Register;
