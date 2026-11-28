import { useCallback, useEffect, useState } from "react";
import { api, errMsg, listOf, toForm, userOf } from "../api";
import { useAuth } from "../AuthContext";
import { Avatar } from "./PostCard";

function Comment({ postId, c, canDeleteAny, reload }) {
  const { user } = useAuth();
  const [editing, setEditing] = useState(false);
  const [text, setText] = useState(c.content || "");
  const author = userOf(c);
  const mine = user && author._id === user._id;

  const save = async () => {
    try {
      await api.put(`/posts/${postId}/comments/${c._id}`, toForm({ content: text }));
      setEditing(false);
      reload();
    } catch (e) {
      alert(errMsg(e));
    }
  };

  const remove = async () => {
    if (!confirm("Delete this comment?")) return;
    try {
      await api.delete(`/posts/${postId}/comments/${c._id}`);
      reload();
    } catch (e) {
      alert(errMsg(e));
    }
  };

  return (
    <div className="comment">
      <Avatar u={author} />
      <div className="grow">
        <strong>{author.name || "Unknown"}</strong>
        {editing ? (
          <div className="row">
            <input value={text} onChange={(e) => setText(e.target.value)} />
            <button onClick={save}>Save</button>
            <button className="secondary" onClick={() => setEditing(false)}>Cancel</button>
          </div>
        ) : (
          <p>{c.content}</p>
        )}
        {c.image && <img className="post-img small" src={c.image} alt="" />}
      </div>
      {!editing && (mine || canDeleteAny) && (
        <div className="actions">
          {mine && <button className="link" onClick={() => setEditing(true)}>Edit</button>}
          <button className="link danger" onClick={remove}>Delete</button>
        </div>
      )}
    </div>
  );
}

export default function Comments({ postId, postOwnerId, onCountChange }) {
  const { user } = useAuth();
  const [comments, setComments] = useState([]);
  const [text, setText] = useState("");
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    try {
      const { data } = await api.get(`/posts/${postId}/comments`, { params: { limit: 50 } });
      setComments(listOf(data, "comments"));
      onCountChange?.();
    } catch (e) {
      setErr(errMsg(e));
    }
    setLoading(false);
  }, [postId, onCountChange]);

  useEffect(() => { load(); }, [load]);

  const add = async (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    try {
      await api.post(`/posts/${postId}/comments`, toForm({ content: text }));
      setText("");
      setErr("");
      load();
    } catch (e) {
      setErr(errMsg(e));
    }
  };

  return (
    <section className="card">
      <h3>Comments</h3>
      <form className="row" onSubmit={add}>
        <input placeholder="Write a comment..." value={text} onChange={(e) => setText(e.target.value)} />
        <button>Send</button>
      </form>
      {err && <p className="error">{err}</p>}
      {loading && <p>Loading...</p>}
      {!loading && comments.length === 0 && <p className="muted">No comments yet.</p>}
      {comments.map((c) => (
        <Comment key={c._id} postId={postId} c={c} reload={load}
          canDeleteAny={user && postOwnerId === user._id} />
      ))}
    </section>
  );
}
