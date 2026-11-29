import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { api, errMsg, passwordProblem } from "../api";
import { useAuth } from "../AuthContext";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  const { login } = useAuth();
  const nav = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    setErr("");
    const problem = passwordProblem(form.password);
    if (problem) return setErr(problem);
    setBusy(true);
    try {
      const { data } = await api.post("/users/signin", form);
      login(data.data?.token || data.token);
      nav("/");
    } catch (e) {
      setErr(errMsg(e));
    }
    setBusy(false);
  };

  return (
    <form className="card form" onSubmit={submit}>
      <h2>Login</h2>
      {err && <p className="error">{err}</p>}
      <input type="email" placeholder="Email" required value={form.email}
        onChange={(e) => setForm({ ...form, email: e.target.value })} />
      <input type="password" placeholder="Password" required value={form.password}
        onChange={(e) => setForm({ ...form, password: e.target.value })} />
      <button disabled={busy}>{busy ? "Signing in..." : "Login"}</button>
      <p>No account? <Link to="/signup">Sign up</Link></p>
    </form>
  );
}
