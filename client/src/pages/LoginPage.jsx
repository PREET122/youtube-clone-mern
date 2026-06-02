import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import api from "../api/api.js";
import { useAuth } from "../context/AuthContext.jsx";

export default function LoginPage() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const { saveAuth } = useAuth();
  const navigate = useNavigate();

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");

    if (!form.email || !form.password) {
      setError("Please fill all fields");
      return;
    }

    try {
      const { data } = await api.post("/auth/login", form);
      saveAuth(data);
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
    }
  }

  return (
    <main className="auth-page">
      <form className="auth-box" onSubmit={handleSubmit}>
        <h1>Sign in</h1>
        <input
          value={form.email}
          onChange={(event) => setForm({ ...form, email: event.target.value })}
          placeholder="Email"
          type="email"
        />
        <input
          value={form.password}
          onChange={(event) => setForm({ ...form, password: event.target.value })}
          placeholder="Password"
          type="password"
        />
        {error && <p className="error">{error}</p>}
        <button type="submit">Sign in</button>
        <p>
          New user? <Link to="/register">Create account</Link>
        </p>
      </form>
    </main>
  );
}
