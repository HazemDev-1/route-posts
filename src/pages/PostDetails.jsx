import { useCallback, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { api, errMsg, userOf } from "../api";
import PostCard from "../components/PostCard";
import Comments from "../components/Comments";

export default function PostDetails() {
  const { id } = useParams();
  const nav = useNavigate();
  const [post, setPost] = useState(null);
  const [err, setErr] = useState("");

  const load = useCallback(async () => {
    try {
      const { data } = await api.get(`/posts/${id}`);
      setPost(data.data?.post || data.data);
    } catch (e) {
      setErr(errMsg(e));
    }
  }, [id]);

  useEffect(() => { load(); }, [load]);

  if (err) return <p className="error">{err}</p>;
  if (!post) return <p>Loading...</p>;

  return (
    <>
      <PostCard post={post} detailed
        onChange={(a) => (a === "deleted" ? nav("/") : load())} />
      <Comments postId={id} postOwnerId={userOf(post)._id} onCountChange={undefined} />
    </>
  );
}
