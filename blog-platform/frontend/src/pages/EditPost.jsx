import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import API from "../api/axios";
import PostForm from "../components/PostForm";

function EditPost() {
  const { id } = useParams();

  const navigate = useNavigate();

  const [post, setPost] = useState(null);

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPost();
  }, []);

  const fetchPost = async () => {
    try {
      const res = await API.get(`/posts/${id}`);

      setPost({
        title: res.data.title,
        content: res.data.content,
      });
    } catch (error) {
      alert("Failed to load post");
    } finally {
      setLoading(false);
    }
  };

  const handleUpdatePost = async (
    formData
  ) => {
    try {
      await API.put(
        `/posts/${id}`,
        formData
      );

      alert("Post updated successfully");

      navigate("/");
    } catch (error) {
      alert(
        error.response?.data?.message ||
          "Failed to update post"
      );
    }
  };

  if (loading) {
    return <h2>Loading...</h2>;
  }

  return (
    <PostForm
      initialData={post}
      buttonText="Update Post"
      onSubmit={handleUpdatePost}
    />
  );
}

export default EditPost;