import { Link, useNavigate } from "react-router-dom";
import API from "../api/axios";
import { useAuth } from "../context/AuthContext";

function PostCard({ post, refreshPosts }) {
  const { user } = useAuth();

  const navigate = useNavigate();

  const handleDelete = async () => {
    const confirmDelete = window.confirm(
      "Delete this post?"
    );

    if (!confirmDelete) return;

    try {
      await API.delete(`/posts/${post._id}`);

      if (refreshPosts) {
        refreshPosts();
      }
    } catch (error) {
      alert(
        error.response?.data?.message ||
          "Failed to delete post"
      );
    }
  };

  return (
    <div className="post-card">
      <h2>{post.title}</h2>

      <p>
        <strong>Author:</strong>{" "}
        {post.author?.name}
      </p>

      <p>
        {post.content.length > 150
          ? post.content.substring(0, 150) + "..."
          : post.content}
      </p>

      <div className="post-actions">
        <Link to={`/post/${post._id}`}>
          <button>Read More</button>
        </Link>

        {user &&
          post.author &&
          user.id === post.author._id && (
            <>
              <button
                onClick={() =>
                  navigate(`/edit/${post._id}`)
                }
              >
                Edit
              </button>

              <button onClick={handleDelete}>
                Delete
              </button>
            </>
          )}
      </div>
    </div>
  );
}

export default PostCard;