
import { Link, useNavigate } from "react-router-dom";
import {
  GraduationCap, LayoutDashboard, Briefcase,
  User, BookOpen, LogOut
} from "lucide-react";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <aside className="sidebar">
      <Link to="/dashboard" className="brand">
        <GraduationCap size={30} />
        <span>PlaceMate</span>
      </Link>

      <div className="nav-links">
        <Link to="/dashboard">
          <LayoutDashboard size={20} /> Dashboard
        </Link>

        <Link to="/jobs">
          <Briefcase size={20} /> Jobs
        </Link>

        <Link to="/preparation">
          <BookOpen size={20} /> Preparation
        </Link>

        <Link to="/profile">
          <User size={20} /> My Profile
        </Link>

        {user?.role === "admin" && (
          <Link to="/admin">Admin Dashboard</Link>
        )}
      </div>

      <div className="sidebar-bottom">
        <div className="user-info">
          <div className="avatar">
            {user?.name?.charAt(0)?.toUpperCase() || "S"}
          </div>
          <div>
            <strong>{user?.name}</strong>
            <small>{user?.role || "Student"}</small>
          </div>
        </div>

        <button onClick={handleLogout} className="logout-btn">
          <LogOut size={18} /> Logout
        </button>
      </div>
    </aside>
  );
};

export default Navbar;
