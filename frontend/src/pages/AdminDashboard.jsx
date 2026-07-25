import { useEffect, useState } from "react";
import { getAdminDashboard } from "../api/adminApi";
import { Link } from "react-router-dom";


function AdminDashboard() {

    const [dashboard, setDashboard] = useState(null);

    useEffect(() => {

        loadDashboard();

    }, []);

    const loadDashboard = async () => {

        try {

            const res = await getAdminDashboard();

            console.log(res.data);

            setDashboard(res.data);

        }

        catch(err){

            console.log(err);

        }

    };

    if(!dashboard){

        return <h3>Loading...</h3>;

    }

    return (
    <div className="admin-dashboard-page">
        <div className="page-header">
            <div className="page-header-left">
                <h1>Platform Metrics</h1>

                <p>
                    Welcome back,
                    <strong> {dashboard.username}</strong>. Real-time operations snapshot for today.
                </p>
            </div>

            <div className="page-header-right">
                <span
                    style={{
                        fontSize: "0.8rem",
                        color: "var(--text-muted)"
                    }}
                >
                    System Health:
                    <strong style={{ color: "#10b981" }}>
                        {" "}● Online
                    </strong>
                </span>
            </div>
        </div>

        <div className="stats-grid">

            <div className="stat-card amber">
                <div className="stat-icon">👤</div>
                <div className="stat-value">
                    {dashboard.total_users}
                </div>
                <div className="stat-label">
                    Total Users
                </div>
            </div>

            <div className="stat-card green">
                <div className="stat-icon">🏠</div>
                <div className="stat-value">
                    {dashboard.total_owners}
                </div>
                <div className="stat-label">
                    Total Owners
                </div>
            </div>

            <div className="stat-card blue">
                <div className="stat-icon">🏢</div>
                <div className="stat-value">
                    {dashboard.total_properties}
                </div>
                <div className="stat-label">
                    Total Properties
                </div>
            </div>

            <div className="stat-card purple">
                <div className="stat-icon">📅</div>
                <div className="stat-value">
                    {dashboard.total_bookings}
                </div>
                <div className="stat-label">
                    Total Bookings
                </div>
            </div>

            <div className="stat-card red">
                <div className="stat-icon">⏳</div>

                <div className="stat-value">
                    {dashboard.pending_approval_count}
                </div>

                <div className="stat-label">
                    Pending Approvals
                </div>

                <div
                    className={
                        dashboard.pending_approval_count > 0
                            ? "stat-change down"
                            : "stat-change"
                    }
                >
                    {dashboard.pending_approval_count > 0
                        ? "▼ Action Required"
                        : "✓ All Clear"}
                </div>

            </div>

        </div>


        <div className="dashboard-split">

    <div className="panel-card">

        <div className="panel-header">

            <h3>Properties Pending Verification</h3>

            <a
                href="#"
                style={{
                    color: "#3b82f6",
                    fontSize: "0.85rem",
                    fontWeight: "600",
                    textDecoration: "none"
                }}
            >
                View All
            </a>

        </div>

        <div className="data-table-wrapper">

            <table className="custom-table">

                <thead>
                    <tr>
                        <th>Property Title</th>
                        <th>Owner</th>
                        <th>Location</th>
                        <th>Status</th>
                        <th>Action</th>
                    </tr>
                </thead>

                <tbody>

                    {dashboard.pending_properties_list.length === 0 ? (

                        <tr>
                            <td colSpan="5">
                                No pending properties found
                            </td>
                        </tr>

                    ) : (

                        dashboard.pending_properties_list.map((property) => (

                            <tr key={property.id}>

                                <td>
                                    <strong>{property.title}</strong>
                                </td>

                                <td>
                                    {property.owner}
                                </td>

                                <td>
                                    {property.location}
                                </td>

                                <td>
                                    <span className="status-badge pending">
                                        {property.status}
                                    </span>
                                </td>

                                <td>

                                    <Link to="/admin/properties"
                                        className="btn-action"
                                    >
                                        Review
                                    </Link>


                                </td>

                            </tr>

                        ))

                    )}

                </tbody>

            </table>

        </div>

    </div>

</div>

    </div>
);

}

export default AdminDashboard;