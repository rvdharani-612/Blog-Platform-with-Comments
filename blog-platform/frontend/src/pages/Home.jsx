import { useEffect, useState } from "react";
import API from "../api/axios";
import PostCard from "../components/PostCard";

function Home() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] =
    useState(true);

  const fetchPosts = async () => {
    try {
      const res = await API.get("/posts");

      setPosts(res.data);
    } catch (error) {
      console.error(error);
      alert("Failed to load posts");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  if (loading) {
    return <h2>Loading posts...</h2>;
  }

  return (
    <div>
      <h1
        style={{
          marginBottom: "20px",
        }}
      >
        Latest Blog Posts
      </h1>

      {posts.length === 0 ? (
        <h3>No posts available.</h3>
      ) : (
        posts.map((post) => (
          <PostCard
            key={post._id}
            post={post}
            refreshPosts={fetchPosts}
          />
        ))
      )}
    </div>
  );
}

export default Home;