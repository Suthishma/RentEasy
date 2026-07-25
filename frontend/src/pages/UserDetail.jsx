import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getUserDetail, toggleUserStatus } from "../api/adminApi";
import { useNavigate } from "react-router-dom";


function UserDetail() {

    const { id } = useParams();
    const [data, setData] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        load();
    }, [id]);

    const load = async () => {
        try {
            const res = await getUserDetail(id);
            setData(res.data);
            console.log(res.data);
        } catch (err) {
            console.log(err);
        }
    };

    
    if (!data) return <h3>Loading...</h3>;
    const { tenant } = data;




    const handleToggleStatus = async () => {

    try {

        await toggleUserStatus(id);

        load();

    } catch (err) {

        console.log(err);

    }

};

    return (
        <div className="user-detail-container">

            <div
                className="page-header"
                style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginBottom: "24px",
                }}
            >

                <div className="page-header-left">

                    <button
                        className="btn btn-ghost btn-sm"
                        style={{
                            marginBottom: "8px",
                            display: "inline-flex",
                            alignItems: "center",
                            gap: "6px",
                        }}
                        onClick={() => navigate("/admin/users")}
                    >
                        ← Back to Tenant Registry
                    </button>

                    <h1
                        style={{
                            margin: 0,
                            fontSize: "1.75rem",
                            fontWeight: 700,
                        }}
                    >
                        Tenant Workspace
                    </h1>

                </div>

                <div
                    className="page-header-right"
                    style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "12px",
                    }}
                >

                    {data.risk_level === "High Risk" ? (
                        <span className="badge badge-red">High Risk</span>
                    ) : data.risk_level === "Medium Risk" ? (
                        <span className="badge badge-amber">Medium Risk</span>
                    ) : (
                        <span className="badge badge-green">Low Risk</span>
                    )}

                    <button
                        className={
                            tenant.is_active
                                ? "btn btn-danger"
                                : "btn btn-success"
                        }
                        onClick={handleToggleStatus}
                    >
                        {tenant.is_active
                            ? "🚫 Suspend Account"
                            : "✅ Activate Account"}
                    </button>

                </div>

            </div>

            <div
                style={{
                    display: "grid",
                    gridTemplateColumns: "350px 1fr",
                    gap: "24px",
                    alignItems: "start",
                }}
            >

                {/* LEFT COLUMN — profile card */}

                <div
                    className="card"
                    style={{
                        padding: "24px",
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        textAlign: "center",
                    }}
                >
                    <div
                        className="user-avatar"
                        style={{
                            width: "80px",
                            height: "80px",
                            fontSize: "2rem",
                            borderRadius: "50%",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            background: "var(--accent-dim)",
                            color: "var(--accent)",
                            fontWeight: "bold",
                            marginBottom: "16px",
                        }}
                    >
                        {tenant.full_name
                            ? tenant.full_name.charAt(0).toUpperCase()
                            : "U"}
                    </div>

                    <h2 style={{ margin: "0 0 4px 0", fontSize: "1.25rem", fontWeight: 600 }}>
                        {tenant.full_name || "Unassigned Identity Name"}
                    </h2>
                    <p style={{ margin: "0 0 16px 0", fontSize: "0.88rem", color: "var(--text-muted)" }}>
                        {tenant.email}
                    </p>

                    <div style={{ marginBottom: "24px" }}>
                        {tenant.is_active ? (
                            <span className="badge badge-green" style={{ padding: "6px 12px", fontSize: "0.78rem", fontWeight: 600 }}>
                                Active Tenant
                            </span>
                        ) : (
                            <span className="badge badge-red" style={{ padding: "6px 12px", fontSize: "0.78rem", fontWeight: 600 }}>
                                Account Blocked
                            </span>
                        )}
                    </div>

                    <hr style={{ width: "100%", border: 0, borderTop: "1px solid var(--border)", margin: "0 0 20px 0" }} />

                    <div style={{ width: "100%", textAlign: "left", display: "flex", flexDirection: "column", gap: "16px" }}>
                        <div>
                            <label style={{ display: "block", fontSize: "0.72rem", textTransform: "uppercase", letterSpacing: "0.05em", color: "var(--text-muted)", marginBottom: "4px" }}>
                                Phone Connection
                            </label>
                            <div style={{ fontSize: "0.92rem", fontWeight: 500 }}>
                                {tenant.phone || "No Recorded Number Phone"}
                            </div>
                        </div>

                        <div>
                            <label style={{ display: "block", fontSize: "0.72rem", textTransform: "uppercase", letterSpacing: "0.05em", color: "var(--text-muted)", marginBottom: "4px" }}>
                                Geographic Location Base
                            </label>
                            <div style={{ fontSize: "0.92rem", fontWeight: 500, display: "flex", alignItems: "center", gap: "6px" }}>
                                📍 {tenant.location || "Not Declared Specified"}
                            </div>
                        </div>

                        <div>
                            <label style={{ display: "block", fontSize: "0.72rem", textTransform: "uppercase", letterSpacing: "0.05em", color: "var(--text-muted)", marginBottom: "4px" }}>
                                Platform Registry Date
                            </label>
                            <div style={{ fontSize: "0.92rem", fontWeight: 500 }}>
                                {new Date(tenant.date_joined).toLocaleDateString(
    "en-US",
    {
        month: "short",
        day: "2-digit",
        year: "numeric",
    }
)}
                            </div>
                        </div>
                    </div>
                </div>

                {/* RIGHT COLUMN — stats, bookings, risk flags, reviews */}

                <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>

                    <div className="stats-grid" style={{ gridTemplateColumns: "repeat(2, 1fr)", gap: "16px" }}>
                        <div className="stat-card blue" style={{ display: "flex", alignItems: "center", gap: "16px", padding: "20px" }}>
                            <div className="stat-icon" style={{ fontSize: "2rem" }}>🛏️</div>
                            <div>
                                <div className="stat-value" style={{ fontSize: "1.5rem", fontWeight: 700 }}>
                                    {data.booking_count ?? data.bookings.length}
                                </div>
                                <div className="stat-label" style={{ color: "var(--text-muted)", fontSize: "0.88rem" }}>
                                    Total Active & Past Rentals
                                </div>
                            </div>
                        </div>

                        <div className="stat-card amber" style={{ display: "flex", alignItems: "center", gap: "16px", padding: "20px" }}>
                            <div className="stat-icon" style={{ fontSize: "2rem" }}>⭐</div>
                            <div>
                                <div className="stat-value" style={{ fontSize: "1.5rem", fontWeight: 700 }}>
                                    {data.review_count ?? (data.reviews ? data.reviews.length : 0)}
                                </div>
                                <div className="stat-label" style={{ color: "var(--text-muted)", fontSize: "0.88rem" }}>
                                    Authored Review Submissions
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="card">
                        <div className="card-header" style={{ padding: "16px 20px", borderBottom: "1px solid var(--border)" }}>
                            <h3 style={{ margin: 0, fontSize: "1.1rem", fontWeight: 600 }}>
                                Rental Booking Placement History
                            </h3>
                        </div>

                        <div className="table-wrap">
                            <table style={{ width: "100%", borderCollapse: "collapse" }}>
                                <thead>
                                    <tr style={{ textAlign: "left", background: "var(--bg-elevated)" }}>
                                        <th style={{ padding: "12px 20px" }}>Target Real Estate Property</th>
                                        <th style={{ padding: "12px 20px" }}>Operational Status</th>
                                        <th style={{ padding: "12px 20px" }}>Check-In Date</th>
                                        <th style={{ padding: "12px 20px" }}>Move-Out</th>
                                        <th style={{ padding: "12px 20px" }}>Duration</th>
                                        <th style={{ padding: "12px 20px" }}>Payment</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {data.bookings.length > 0 ? (
                                        data.bookings.map((b, i) => (
                                            <tr key={i} style={{ borderBottom: "1px solid var(--border)" }}>

                                                <td style={{ padding: "14px 20px", fontWeight: 500 }}>
                                                    {b.property}
                                                </td>

                                                <td style={{ padding: "14px 20px" }}>
                                                    {b.status === "approved" ? (
                                                        <span className="badge badge-green">APPROVED</span>
                                                    ) : b.status === "pending" ? (
                                                        <span className="badge badge-amber">PENDING</span>
                                                    ) : b.status === "cancelled" ? (
                                                        <span className="badge badge-red">CANCELLED</span>
                                                    ) : b.status === "rejected" ? (
                                                        <span className="badge badge-red">REJECTED</span>
                                                    ) : b.status === "move_out_requested" ? (
                                                        <span className="badge badge-blue">MOVE OUT REQUESTED</span>
                                                    ) : (
                                                        <span className="badge badge-gray">COMPLETED</span>
                                                    )}
                                                </td>

                                                <td style={{ padding: "14px 20px" }}>
                                                    {b.move_in_date}
                                                </td>

                                                <td style={{ padding: "14px 20px" }}>
                                                    {b.move_out_date || "—"}
                                                </td>

                                                <td style={{ padding: "14px 20px" }}>
                                                    {b.duration || "—"}
                                                </td>

                                                <td style={{ padding: "14px 20px" }}>
                                                    {b.payment_method || "—"}
                                                </td>

                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td colSpan="3" style={{ textAlign: "center", padding: "32px", color: "var(--text-muted)" }}>
                                                No historical reservations matching this tenant found.
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    <div className="card" style={{ padding: "20px" }}>
                        <h3 style={{ marginBottom: "15px" }}>
                            🚨 Tenant Risk Flags
                        </h3>

                        <p style={{ color: "var(--text-muted)", marginBottom: "15px" }}>
                            Risk Score: {data.risk_score}
                        </p>

                        {data.flags.length > 0 ? (
                            <ul style={{ margin: 0, paddingLeft: "20px" }}>
                                {data.flags.map((flag, index) => (
                                    <li key={index} style={{ marginBottom: "8px", color: "#dc3545" }}>
                                        {flag}
                                    </li>
                                ))}
                            </ul>
                        ) : (
                            <div style={{ background: "#d1fae5", color: "#065f46", padding: "12px", borderRadius: "8px" }}>
                                ✅ No risk indicators detected.
                            </div>
                        )}
                    </div>

                    <div className="card">
                        <div className="card-header" style={{ padding: "16px 20px", borderBottom: "1px solid var(--border)" }}>
                            <h3 style={{ margin: 0, fontSize: "1.1rem", fontWeight: 600 }}>
                                Authored Property Feedback Scores
                            </h3>
                        </div>

                        <div className="table-wrap">
                            <table style={{ width: "100%", borderCollapse: "collapse" }}>
                                <thead>
                                    <tr style={{ textAlign: "left", background: "var(--bg-elevated)" }}>
                                        <th style={{ padding: "12px 20px", width: "30%" }}>Real Estate Unit</th>
                                        <th style={{ padding: "12px 20px", width: "20%" }}>Assigned Score</th>
                                        <th style={{ padding: "12px 20px", width: "50%" }}>Comment Context Remarks</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {data.reviews && data.reviews.length > 0 ? (
                                        data.reviews.map((review, i) => (
                                            <tr key={i} style={{ borderBottom: "1px solid var(--border)" }}>
                                                <td style={{ padding: "14px 20px", fontWeight: 500 }}>
                                                    {review.property}
                                                </td>
                                                <td style={{ padding: "14px 20px" }}>
                                                    <span style={{ color: "var(--amber)", fontWeight: 700 }}>★ {review.rating}</span>
                                                    <span style={{ color: "var(--text-muted)", fontSize: "0.8rem" }}> / 5</span>
                                                </td>
                                                <td style={{ padding: "14px 20px", color: "var(--text-muted)", fontSize: "0.88rem", lineHeight: 1.4 }}>
                                                    {review.comment || "— Pure Numeric Score Input Provided —"}
                                                </td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td colSpan="3" style={{ textAlign: "center", padding: "32px", color: "var(--text-muted)" }}>
                                                This user has not drafted evaluation critiques for system properties yet.
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
}

export default UserDetail;