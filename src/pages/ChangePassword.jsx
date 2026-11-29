import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { api, errMsg, passwordProblem } from "../api";
import { useAuth } from "../AuthContext";

export default function ChangePassword() {
  const [f, setF] = useState({ password: "", newPassword: "" });
  const [msg, setMsg] = useState({ type: "", text: "" });
  const { login } = useAuth();
  const nav = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    const problem = passwordProblem(f.newPassword);
    if (problem) return setMsg({ type: "error", text: problem });
    try {
      const { data } = await api.patch("/users/change-password", f);
      const t = data.data?.token || data.token;
      if (t) login(t);
      setMsg({ type: "ok", text: "Password changed" });
      setF({ password: "", newPassword: "" });
      setTimeout(() => nav("/"), 1000);
    } catch (e) {
      setMsg({ type: "error", text: errMsg(e) });
    }
  };

  return (
    <form className="card form" onSubmit={submit}>
      <h2>Change password</h2>
      {msg.text && <p className={msg.type}>{msg.text}</p>}
      <input type="password" placeholder="Current password" required value={f.password}
        onChange={(e) => setF({ ...f, password: e.target.value })} />
      <input type="password" placeholder="New password" required value={f.newPassword}
        onChange={(e) => setF({ ...f, newPassword: e.target.value })} />
      <button>Update password</button>
    </form>
  );
}
