import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../AuthContext";

export default function Navbar() {
  const { token, user, logout } = useAuth();
  const nav = useNavigate();
  return (
    <header className="navbar">
      <Link to="/" className="brand">Route Posts</Link>
      <nav>
        {token ? (
          <>
            <NavLink to="/">Home</NavLink>
            <NavLink to="/profile">{user?.name || "Profile"}</NavLink>
            <NavLink to="/change-password">Password</NavLink>
            <button className="link" onClick={() => { logout(); nav("/login"); }}>Logout</button>
          </>
        ) : (
          <>
            <NavLink to="/login">Login</NavLink>
            <NavLink to="/signup">Sign up</NavLink>
          </>
        )}
      </nav>
    </header>
  );
}
