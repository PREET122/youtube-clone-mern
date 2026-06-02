import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export default function Header({ searchText, onSearchChange, onMenuClick }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/");
  }

  return (
    <header className="header">
      <button className="icon-button" onClick={onMenuClick} aria-label="Toggle sidebar">
        Menu
      </button>
      <Link className="logo" to="/">
        <span className="play-mark">Play</span>
        YouTube Clone
      </Link>
      <input
        className="search-input"
        value={searchText}
        onChange={(event) => onSearchChange(event.target.value)}
        placeholder="Search videos by title"
      />
      {user ? (
        <div className="header-user">
          <Link to="/channel">{user.username}</Link>
          <button onClick={handleLogout}>Logout</button>
        </div>
      ) : (
        <Link className="sign-in" to="/login">Sign in</Link>
      )}
    </header>
  );
}
