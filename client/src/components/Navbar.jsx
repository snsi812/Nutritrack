import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/login");
  }

  return (
    <nav className="bg-ink text-cream">
      <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link to="/" className="font-display text-xl tracking-tight">
          Nutri<span className="text-clay">Track</span>
        </Link>

        {user ? (
          <div className="flex items-center gap-6 text-sm font-medium">
            <Link to="/dashboard" className="hover:text-sage transition-colors">Dashboard</Link>
            <Link to="/history" className="hover:text-sage transition-colors">History</Link>
            <Link to="/profile" className="hover:text-sage transition-colors">Profile</Link>
            <button
              onClick={handleLogout}
              className="border border-cream/30 rounded-full px-4 py-1.5 hover:bg-cream/10 transition-colors"
            >
              Log out
            </button>
          </div>
        ) : (
          <div className="flex items-center gap-4 text-sm font-medium">
            <Link to="/login" className="hover:text-sage transition-colors">Log in</Link>
            <Link
              to="/register"
              className="bg-clay text-cream rounded-full px-4 py-1.5 hover:bg-clay/90 transition-colors"
            >
              Sign up
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}
