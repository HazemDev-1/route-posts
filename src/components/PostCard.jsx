import { useState } from "react";
import { Link } from "react-router-dom";
import { api, errMsg, userOf } from "../api";
import { useAuth } from "../AuthContext";
import PostForm from "./PostForm";

export const Avatar = ({ u }) =>
  u?.photo ? <img className="avatar" src={u.photo} alt="" /> : (
    <span className="avatar ph">{(u?.name || "?")[0]}</span>
  );

export default function PostCard({ post, onChange, detailed }) {
  const { user } = useAuth();
  const [editing, setEditing] = useState(false);
  const owner = userOf(post);
  const mine = user && owner._id === user._id;

  const remove = async () => {
    if (!confirm("Delete this post?")) return;
    try {
      await api.delete(`/posts/${post._id}`);
      onChange?.("deleted");
    } catch (e) {
      alert(errMsg(e));
    }
  };

  const like = async () => {
    try {
      await api.put(`/posts/${post._id}/like`);
      onChange?.();
    } catch (e) {
      alert(errMsg(e));
    }
  };

  if (editing)
    return (
      <PostForm post={post} onCancel={() => setEditing(false)}
        onDone={() => { setEditing(false); onChange?.(); }} />
    );

  return (
    <article className="card post">
      <div className="post-head">
        <Avatar u={owner} />
        <div>
          <strong>{owner.name || "Unknown"}</strong>
          <small>{post.createdAt && new Date(post.createdAt).toLocaleString()}</small>
        </div>
        {mine && (
          <div className="actions">
            <button className="link" onClick={() => setEditing(true)}>Edit</button>
            <button className="link danger" onClick={remove}>Delete</button>
          </div>
        )}
      </div>
      {post.body && <p>{post.body}</p>}
      {post.image && <img className="post-img" src={post.image} alt="" />}
      <div className="post-foot">
        <button className="link" onClick={like}>
          Like ({post.likesCount ?? post.likes?.length ?? 0})
        </button>
        {!detailed && (
          <Link to={`/posts/${post._id}`}>
            Comments ({post.commentsCount ?? 0})
          </Link>
        )}
      </div>
    </article>
  );
}
