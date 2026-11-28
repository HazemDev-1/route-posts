import { useState } from "react";
import { api, errMsg, toForm } from "../api";

export default function PostForm({ post, onDone, onCancel }) {
  const [body, setBody] = useState(post?.body || "");
  const [image, setImage] = useState(null);
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    if (!body.trim() && !image && !post?.image) return setErr("Write something or add an image");
    setBusy(true);
    setErr("");
    try {
      const form = toForm({ body, image });
      if (post) await api.put(`/posts/${post._id}`, form);
      else await api.post("/posts", form);
      setBody("");
      setImage(null);
      onDone?.();
    } catch (e) {
      setErr(errMsg(e));
    }
    setBusy(false);
  };

  return (
    <form className="card form" onSubmit={submit}>
      {err && <p className="error">{err}</p>}
      <textarea rows={3} placeholder="What's on your mind?" value={body}
        onChange={(e) => setBody(e.target.value)} />
      <input type="file" accept="image/*" onChange={(e) => setImage(e.target.files[0])} />
      <div className="row">
        <button disabled={busy}>{busy ? "Saving..." : post ? "Save" : "Post"}</button>
        {onCancel && <button type="button" className="secondary" onClick={onCancel}>Cancel</button>}
      </div>
    </form>
  );
}
