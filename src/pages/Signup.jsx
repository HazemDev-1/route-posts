import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { api, errMsg, passwordProblem } from "../api";

export default function Signup() {
  const [f, setF] = useState({
    name: "", username: "", email: "", dateOfBirth: "",
    gender: "male", password: "", rePassword: "",
  });
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  const nav = useNavigate();
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setErr("");
    const problem = passwordProblem(f.password);
    if (problem) return setErr(problem);
    if (f.password !== f.rePassword) return setErr("Passwords do not match");
    setBusy(true);
    try {
      const body = { ...f };
      if (!body.username) delete body.username;
      await api.post("/users/signup", body);
      nav("/login");
    } catch (e) {
      setErr(errMsg(e));
    }
    setBusy(false);
  };

  return (
    <form className="card form" onSubmit={submit}>
      <h2>Create account</h2>
      {err && <p className="error">{err}</p>}
      <input placeholder="Full name" required value={f.name} onChange={set("name")} />
      <input placeholder="Username (optional)" value={f.username} onChange={set("username")} />
      <input type="email" placeholder="Email" required value={f.email} onChange={set("email")} />
      <input type="date" required value={f.dateOfBirth} onChange={set("dateOfBirth")} />
      <select value={f.gender} onChange={set("gender")}>
        <option value="male">Male</option>
        <option value="female">Female</option>
      </select>
      <input type="password" placeholder="Password" required value={f.password} onChange={set("password")} />
      <input type="password" placeholder="Confirm password" required value={f.rePassword} onChange={set("rePassword")} />
      <button disabled={busy}>{busy ? "Creating..." : "Sign up"}</button>
      <p>Have an account? <Link to="/login">Login</Link></p>
    </form>
  );
}
