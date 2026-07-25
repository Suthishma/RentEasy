import { Link, Outlet } from "react-router-dom";
import { useEffect, useState } from "react";
import '../assets/style/layout.css'
import   '../assets/style/owner.css'
import axios from "axios";
import { useAuth } from "../context/AuthContext";
import { logout } from "../api/authApi";
import { useNavigate } from "react-router-dom";




function OwnerLayout() {
    const [profile, setProfile] = useState(null);
    const navigate = useNavigate();
    const { logoutUser } = useAuth();

        useEffect(() => {
        fetchProfile();
    }, []);

    const fetchProfile = async () => {
        try {

            const res = await axios.get(
                "http://127.0.0.1:8001/api/owner/dashboard/",
                {
                    withCredentials: true,
                }
            );

            setProfile(res.data.profile);

        } catch (err) {
            console.log(err);
        }
    };


    const handleLogout = async () => {

    await logout();

    logoutUser();

    navigate("/login", { replace: true });

};


    return (
        <div className="dashboard-container owner-page">

            {/* Sidebar */}
            <aside className="sidebar">

              

        <div>
            <h2 className="logo">Rent<span>Easy</span></h2>

            <ul className="menu">

                <li className="active">
                    <Link to="/owner-dashboard" >
                            
                        <i className="fa-solid fa-house"></i> Dashboard
                        </Link>
                </li>
                
                <li >
                    <Link to="/add-property" >
                            <i className="fa-solid fa-plus"></i> Add Property
                        </Link>
                </li>
                <li >
                    <Link to="/owner/booking-history" >
                            <i className="fa-solid fa-plus"></i> Booking History
                        </Link>
                </li>
                <li>
                    <Link to="/owner/owner-profile" >
                            <i className="fa-solid fa-user"></i> Profile
                        </Link>
                </li>

            </ul>
        </div>

        {/* <!-- SIDEBAR PROFILE MINI --> */}
        <div className="sidebar-profile">
            <div className="sidebar-avatar">👤</div>
            <div className="sidebar-profile-info">
                <p id="profileName"> {profile?.full_name}</p>
                <span id="profileEmail">{profile?.email}</span>
            </div>
        </div>

        <button
    className="logout-btn"
    onClick={handleLogout}
    style={{
        textDecoration: "none",
        border: "none",
        width: "100%",
        textAlign: "left",
    }}
>
    <i className="fa-solid fa-right-from-bracket"></i>Logout 
</button>

    </aside>

            

            {/* Page Content */}
            <main className="main-content">
                <Outlet />
            </main>

        </div>
    );
}

export default OwnerLayout;