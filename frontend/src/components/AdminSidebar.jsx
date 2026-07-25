import React from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { logout } from '../api/authApi';
import { NavLink } from 'react-router-dom';


function AdminSidebar() {

    const { user, logoutUser } = useAuth();
    const navigate = useNavigate();

    const handleLogout = async () => {
        await logout();
        logoutUser();
        navigate("/login", { replace: true });
    };
  return (
    
      <aside className="sidebar">
  <div className="sidebar-logo">
    <div className="logo-icon">R</div>
    <div className="logo-text">Rent<span>Easy</span></div>
  </div>
  
  <nav className="sidebar-nav">
    <div className="nav-section-label">Overview</div>
    <NavLink
        to="/admin/dashboard"
        className={({ isActive }) =>
            isActive ? "nav-link active" : "nav-link"
        }
    >
        <span className="icon">⬛</span>
        <span>Dashboard</span>
    </NavLink>

    <div className="nav-section-label">Management</div>
    <NavLink to="/admin/users" className={({ isActive }) => isActive ? "nav-link active" : "nav-link" }>
      <span className="icon">👤</span> <span>Users</span>
    </NavLink>
    <NavLink to="/admin/owners" className={({ isActive }) => isActive ? "nav-link active" : "nav-link" }>
      <span className="icon">🏠</span> <span>Owners</span> 
    </NavLink>
    <NavLink to="/admin/properties" className={({ isActive }) => isActive ? "nav-link active" : "nav-link" }>
      <span className="icon">🏢</span> <span>Properties</span>
    </NavLink>
    <NavLink to="/admin/bookings" className={({ isActive }) => isActive ? "nav-link active" : "nav-link" }>
      <span className="icon">📅</span> <span>Bookings</span>
    </NavLink>

    <div className="nav-section-label">System</div>
   
   

    <NavLink to="/admin/profile" className={({ isActive }) => isActive ? "nav-link active" : "nav-link" }>
       <span className="icon">👤</span> <span>Profile</span>
    </NavLink>

    <NavLink to="/admin/change-password" className={({ isActive }) => isActive ? "nav-link active" : "nav-link" }>
      <span className="icon">🔒</span> <span>Change Password</span>
    </NavLink>
  </nav>

  <div className="sidebar-footer">
    <button onClick={handleLogout}   className="logout-btn btn-primary">
      <span>🚪</span> <span>Logout</span>
    </button>
    <div className="admin-profile">
      <div className="avatar">{user?.full_name?.slice(0,2).toUpperCase()}</div>
      <div className="admin-info">
        <div className="admin-name">{user?.email}</div>
        <div className="admin-role">
          {user?.is_superuser
            ? "super_admin"
            : "staff_admin"}
        </div>
      </div>
    </div>
  </div>
</aside>
    
  )
}

export default AdminSidebar
