import { Outlet, Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { logout } from "../api/authApi";

import "../assets/style/user.css"

const TenantLayout = () => {
  const navigate = useNavigate();
  const { logoutUser } = useAuth();

  const handleLogout = async () => {
      await logout();
      logoutUser();
      navigate("/login", { replace: true });
  };

  return (
    <div className="dashboard-container">

      {/* SIDEBAR */}
      <aside className="sidebar-wrapper">
        <div className="sidebar-top">

          <div className="brand-logo">
            rent<span>Easy</span>
          </div>

          <nav className="sidebar-navigation">
            <Link to="/tenant-dashboard" className="nav-item">
              Dashboard
            </Link>

            <Link to="/browse" className="nav-item">
              Browse Properties
            </Link>

            <Link to="/" className="nav-item">
              Main Site Home
            </Link>
            <Link to="/tenant/booking-history" className="nav-item">
                Booking History
            </Link>
            
          </nav>
        </div>

        <button
    className="sidebar-logout"
    onClick={handleLogout}
>
    Logout
</button>
      </aside>

      {/* MAIN CONTENT */}
      <main className="main-content-wrapper">
        <Outlet />
      </main>

    </div>
  );
};

export default TenantLayout;