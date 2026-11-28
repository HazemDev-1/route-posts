import { useCallback, useEffect, useState } from "react";
import { api, errMsg, listOf } from "../api";
import PostCard from "../components/PostCard";
import PostForm from "../components/PostForm";

export default function Home() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState("");

  const load = useCallback(async () => {
    try {
      const { data } = await api.get("/posts", { params: { limit: 30 } });
      setPosts(listOf(data, "posts"));
      setErr("");
    } catch (e) {
      setErr(errMsg(e));
    }
    setLoading(false);
  }, []);

  useEffect(() => { load(); }, [load]);

  return (
    <>
      <PostForm onDone={load} />
      {err && <p className="error">{err}</p>}
      {loading && <p>Loading posts...</p>}
      {posts.map((p) => <PostCard key={p._id} post={p} onChange={load} />)}
    </>
  );
}
