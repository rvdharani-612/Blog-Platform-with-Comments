import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <h2>
        <Link to="/">Blog Platform</Link>
      </h2>

      <div>
        <Link to="/">Home</Link>

        {user ? (
          <>
            <Link to="/create">Create Post</Link>

            <span
              style={{
                color: "white",
                marginLeft: "15px",
                marginRight: "15px",
              }}
            >
              {user.name}
            </span>

            <button onClick={handleLogout}>
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login">Login</Link>

            <Link to="/register">Register</Link>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;