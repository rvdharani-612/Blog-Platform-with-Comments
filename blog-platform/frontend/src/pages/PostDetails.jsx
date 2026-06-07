import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import API from "../api/axios";
import CommentSection from "../components/CommentSection";

function PostDetails() {
  const { id } = useParams();

  const [post, setPost] = useState(null);

  const [loading, setLoading] =
    useState(true);

  const fetchPost = async () => {
    try {
      const res = await API.get(
        `/posts/${id}`
      );

      setPost(res.data);
    } catch (error) {
      alert("Failed to fetch post");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPost();
  }, []);

  if (loading) {
    return <h2>Loading...</h2>;
  }

  if (!post) {
    return <h2>Post not found</h2>;
  }

  return (
    <div className="post-card">
      <h1>{post.title}</h1>

      <p>
        <strong>Author:</strong>{" "}
        {post.author?.name}
      </p>

      <br />

      <p>{post.content}</p>

      <hr
        style={{
          margin: "20px 0",
        }}
      />

      <CommentSection
        postId={post._id}
        comments={post.comments}
        refreshPost={fetchPost}
      />
    </div>
  );
}

export default PostDetails;