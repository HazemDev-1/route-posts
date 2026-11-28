import { useCallback, useEffect, useState } from "react";
import { api, errMsg, listOf, toForm } from "../api";
import { useAuth } from "../AuthContext";
import PostCard, { Avatar } from "../components/PostCard";

export default function Profile() {
  const { user, loadProfile } = useAuth();
  const [posts, setPosts] = useState([]);
  const [err, setErr] = useState("");

  const loadPosts = useCallback(async () => {
    if (!user?._id) return;
    try {
      const { data } = await api.get(`/users/${user._id}/posts`);
      setPosts(listOf(data, "posts"));
    } catch (e) {
      setErr(errMsg(e));
    }
  }, [user?._id]);

  useEffect(() => { loadPosts(); }, [loadPosts]);

  const upload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    try {
      await api.put("/users/upload-photo", toForm({ photo: file }));
      loadProfile();
    } catch (e) {
      setErr(errMsg(e));
    }
  };

  if (!user) return <p>Loading...</p>;

  return (
    <>
      <section className="card profile">
        <Avatar u={user} />
        <div>
          <h2>{user.name}</h2>
          <p className="muted">{user.email}</p>
          {user.username && <p className="muted">@{user.username}</p>}
          <label className="upload">
            Change photo
            <input type="file" accept="image/*" hidden onChange={upload} />
          </label>
        </div>
      </section>
      {err && <p className="error">{err}</p>}
      <h3>My posts</h3>
      {posts.length === 0 && <p className="muted">No posts yet.</p>}
      {posts.map((p) => <PostCard key={p._id} post={p} onChange={loadPosts} />)}
    </>
  );
}
