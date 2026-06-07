import { useNavigate } from "react-router-dom";
import API from "../api/axios";
import PostForm from "../components/PostForm";

function CreatePost() {
  const navigate = useNavigate();

  const handleCreatePost = async (formData) => {
    try {
      await API.post("/posts", formData);

      alert("Post created successfully!");

      navigate("/");
    } catch (error) {
      alert(
        error.response?.data?.message ||
          "Failed to create post"
      );
    }
  };

  return (
    <PostForm
      buttonText="Create Post"
      onSubmit={handleCreatePost}
    />
  );
}

export default CreatePost;