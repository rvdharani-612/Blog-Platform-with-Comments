import { useState } from "react";
import API from "../api/axios";
import { useAuth } from "../context/AuthContext";

function CommentSection({
  postId,
  comments,
  refreshPost,
}) {
  const [text, setText] = useState("");

  const { user } = useAuth();

  const handleComment = async (e) => {
    e.preventDefault();

    if (!text.trim()) return;

    try {
      await API.post(
        `/posts/${postId}/comment`,
        {
          text,
        }
      );

      setText("");

      refreshPost();
    } catch (error) {
      alert(
        error.response?.data?.message ||
          "Failed to add comment"
      );
    }
  };

  return (
    <div className="comment-box">
      <h3>Comments</h3>

      {comments?.length === 0 && (
        <p>No comments yet.</p>
      )}

      {comments?.map((comment) => (
        <div
          key={comment._id}
          className="comment"
        >
          <strong>
            {comment.user?.name || "User"}
          </strong>

          <p>{comment.text}</p>
        </div>
      ))}

      {user ? (
        <form onSubmit={handleComment}>
          <textarea
            rows="3"
            placeholder="Write a comment..."
            value={text}
            onChange={(e) =>
              setText(e.target.value)
            }
            required
          />

          <button type="submit">
            Add Comment
          </button>
        </form>
      ) : (
        <p>
          Login to add comments.
        </p>
      )}
    </div>
  );
}

export default CommentSection;