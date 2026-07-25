import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { logout } from "../api/authApi";
import { useAuth } from "../context/AuthContext";



function Navbar() {
  const navigate = useNavigate();
  const { user, logoutUser } = useAuth();

  // const [user, setUser] = useState(null);

  // const [loading, setLoading] = useState(true);

  // useEffect(() => {
  //   fetch("http://localhost:8001/api/me/", {
  //     credentials: "include"
  //   })
  //     .then(res => res.json())
  //     .then(data => {
  //       if (data.authenticated) setUser(data);
  //       setLoading(false);
  //     });
  // }, []);

  const handleLogout = async () => {
    await logout();

    logoutUser();

    navigate("/login", { replace: true });
  };
  // console.log("Navbar user:", user);

  return (
    <div className="sticky-top home-page">

      <nav className="navbar navbar-expand-lg custom-nav">
        <div className="container-fluid">

          <a href="/" className="navbar-brand mb-0 h1 ms-5 fs-4 fw-bolder logo">
            rentE<span>asy</span>
          </a>

          <button className="navbar-toggler" type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
            aria-controls="navbarSupportedContent"
            aria-expanded="false"
            aria-label="Toggle navigation">
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="navbarNav">

            <div className="navbar ms-auto mb-2 mb-lg-0 nav-underline gap-lg-5">

              <Link to="/" className="btn nav-item border-0 fw-semibold custom-btn">
                Home
              </Link>

              <Link to="/browse" className="btn nav-item border-0 fw-semibold custom-btn">
                Browse
              </Link>

              {/* 👇 AUTH LOGIC ONLY (NO STYLE CHANGES) */}

              {user ? (
                <>
                  <Link
                    to={
                      user.role === "tenant"
                        ? "/tenant-dashboard"
                        : user.role === "owner"
                        ? "/owner-dashboard"
                        : "/admin/dashboard"
                    }
                    className="btn nav-item border-0 fw-semibold custom-btn"
                  >
                    Dashboard
                  </Link>

                  <button
                    onClick={handleLogout}
                    className="btn nav-item border-0 fw-semibold custom-btn get-started"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <Link
                    to="/login"
                    className="btn nav-item border-0 fw-semibold custom-btn"
                  >
                    Login
                  </Link>
 
                  {/* 🔥 RESTORED YOUR ORIGINAL GET STARTED BUTTON */}
                  <Link to="/register"
                    className="btn nav-item border-0 fw-semibold custom-btn get-started"
                   
                  >
                    Get started
                  </Link>
                </>
              )}

            </div>
          </div>
        </div>
      </nav>

    </div>
  );
}

export default Navbar;