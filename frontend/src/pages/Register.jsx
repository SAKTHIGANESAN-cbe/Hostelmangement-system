import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link, useNavigate } from "react-router-dom";
import { registerschema } from "../components/FormSchema/registerschema";
import API from "../components/api";

function Register() {
  const navigate = useNavigate();
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({
    resolver: zodResolver(registerschema),
  });

  const onSubmit = async (data) => {
    try {
      const response = await API.post("/api/auth/register", data);
      if (response.data.success) navigate("/");
    } catch (error) {
      alert(error.response?.data?.message || "Unable to create account.");
    }
  };

  return (
    <div className="auth-page">
      <section className="auth-brand-panel">
        <Link className="auth-brand" to="/">
          <span className="brand-mark">P</span>
          <span>Pulsework</span>
        </Link>
        <div className="auth-hero">
          <p className="auth-kicker">Built for momentum</p>
          <h2>Great work starts with a <span>clear plan.</span></h2>
          <p>Create a workspace, organize your tasks, and keep every project moving.</p>
        </div>
      </section>
      <main className="auth-form-panel">
        <form className="auth-card" onSubmit={handleSubmit(onSubmit)}>
          <p className="eyebrow">Get started</p>
          <h1>Create your account</h1>
          <label>Name<input type="text" placeholder="Alex Morgan" {...register("name")} /></label>
          {errors.name && <p className="field-error">{errors.name.message}</p>}
          <label>Email<input type="email" placeholder="you@example.com" {...register("email")} /></label>
          {errors.email && <p className="field-error">{errors.email.message}</p>}
          <label>Password<input type="password" placeholder="At least 8 characters" {...register("password")} /></label>
          {errors.password && <p className="field-error">{errors.password.message}</p>}
          <label>Age<input type="number" placeholder="18" {...register("age", { valueAsNumber: true })} /></label>
          {errors.age && <p className="field-error">{errors.age.message}</p>}
          <button className="primary-button full" type="submit" disabled={isSubmitting}>
            {isSubmitting ? "Creating account..." : "Create account"}
          </button>
          <p className="auth-switch">Already have an account? <Link to="/">Sign in</Link></p>
        </form>
      </main>
    </div>
  );
}

export default Register;
