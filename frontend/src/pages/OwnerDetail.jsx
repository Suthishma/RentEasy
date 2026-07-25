import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getOwnerDetail, toggleOwnerStatus } from "../api/adminApi";
import { useNavigate } from "react-router-dom";
import '../assets/style/owner_detail.css'

function OwnerDetail() {

    const { id } = useParams();
    const [data, setData] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        load();
    }, [id]);

    const load = async () => {
        try {
            const res = await getOwnerDetail(id);
            setData(res.data);
            console.log(res.data);
        } catch (err) {
            console.log(err);
        }
    };


    const handleToggleStatus = async () => {
    try {
        await toggleOwnerStatus(owner.id);

        // Reload the owner details
        load();

    } catch (err) {
        console.log(err);
    }
};



    if (!data) return <h3>Loading...</h3>;

    const { owner } = data;

    return (
    <div className="owner-detail-container">

        <div className="owner-header-bar">

    <div>

         <button
                    className="btn btn-ghost btn-sm"
                    onClick={() => navigate("/admin/owners")}
                    style={{ marginBottom: "15px" }}
                >
                    ← Back to Owners Management
                </button>

        <div className="title-identity-group">

            <div className="identity-avatar">
                {owner.full_name?.charAt(0).toUpperCase()}
            </div>

            <div>

                <h1 className="owner-main-title">
                    {owner.full_name}
                </h1>

                <p className="owner-meta-subtext">
                    Host Registry ID: #OWN-00{owner.id} • Joined {owner.date_joined}
                </p>

            </div>

        </div>

    </div>

    <div className="header-action-cluster">

        {owner.is_active ? (
            <span className="status-badge state-active">
                Active Portfolio
            </span>
        ) : (
            <span className="status-badge state-suspended">
                Account Suspended
            </span>
        )}

    </div>

</div>



   <div className="metrics-summary-hud">

    <div className="hud-card">
        <span className="hud-label">Managed Properties</span>
        <span className="hud-value">{data.property_count}</span>
    </div>

    <div className="hud-card">
        <span className="hud-label">Total Volume Bookings</span>
        <span className="hud-value">{data.booking_count}</span>
    </div>

    <div className="hud-card highlight-financial">
        <span className="hud-label">
            Aggregated Revenue Earned
        </span>

        <span className="hud-value">
            ₹{data.total_revenue}
        </span>
    </div>

</div>

<div className="detail-split-landscape">

    <div className="primary-stream">

        <div className="component-card">

    <h3 className="component-title">
        🏠 Active Property Portfolio
    </h3>

    <div className="nested-table-wrap">

        <table>

            <thead>

                <tr>
                    <th>Property Name</th>
                    <th>Location</th>
                    <th>Monthly Rent</th>
                    <th>Active Leases</th>
                </tr>

            </thead>

            <tbody>

                {data.properties.length > 0 ? (

                    data.properties.map((property) => (

                        <tr key={property.id}>

                            <td>
                                <strong>{property.title}</strong>
                            </td>

                            <td>
                                {property.location}, {property.district}
                            </td>

                            <td className="financial-text">
                                ₹{property.price}
                            </td>

                            <td>
                                <span className="inline-count-tag">
                                    {property.active_bookings}
                                </span>
                            </td>

                        </tr>

                    ))

                ) : (

                    <tr>

                        <td
                            colSpan="4"
                            className="empty-table-placeholder"
                        >
                            No properties registered by this user account.
                        </td>

                    </tr>

                )}

            </tbody>

        </table>

    </div>

</div>


   <div className="component-card">

    <h3 className="component-title">
        📋 Incoming Bookings Stream (Recent)
    </h3>

    <div className="nested-table-wrap">

        <table>

            <thead>

                <tr>
                    <th>ID</th>
                    <th>Tenant</th>
                    <th>Property Assets</th>
                    <th>Status</th>
                </tr>

            </thead>

            <tbody>

                {data.bookings.length > 0 ? (

                    data.bookings.map((booking) => (

                        <tr key={booking.id}>

                            <td>
                                <small className="mono-id">
                                    #BK{booking.id}
                                </small>
                            </td>

                            <td>
                                {booking.tenant}
                            </td>

                            <td>
                                {booking.property}
                            </td>

                            <td>

                                <span
                                    className={`mini-badge-status status-${booking.status}`}
                                >
                                    {booking.status}
                                </span>

                            </td>

                        </tr>

                    ))

                ) : (

                    <tr>

                        <td
                            colSpan="4"
                            className="empty-table-placeholder"
                        >
                            No booking requests processed by this host.
                        </td>

                    </tr>

                )}

            </tbody>

        </table>

    </div>

</div>

    </div>

    <div className="sidebar-stream">

    {/* Administrative Operations */}

    <div className="sidebar-card action-panel-card">

    <h4 className="sidebar-title">
        Administrative Operations
    </h4>

    <p className="panel-warning-text">
        Altering owner access rules modifies live property states and visibility metrics across user directories.
    </p>

    <div className="operations-action-form">

        {owner.is_active ? (

            <button
                className="action-btn btn-danger"
                onClick={handleToggleStatus}
            >
                🚫 Suspend Host Account
            </button>

        ) : (

            <button
                className="action-btn btn-success"
                onClick={handleToggleStatus}
            >
                ⚡ Reactivate Account Access
            </button>

        )}

    </div>

</div>

    {/* Profile Context Metadata */}


    <div className="sidebar-card information-card">

    <h4 className="sidebar-title">
        Profile Context Metadata
    </h4>

    <div className="meta-profile-list">

        <div className="meta-item">
            <label>Registered System Email</label>
            <span>{owner.email}</span>
        </div>

        <div className="meta-item">
            <label>Verified Contact Line</label>
            <span>{owner.phone || "No Phone Provided"}</span>
        </div>

        <div className="meta-item">
            <label>Geographic Hub Base</label>
            <span>{owner.location || "Not Configured"}</span>
        </div>

        <div className="meta-item">
            <label>Assigned System Role</label>
            <span className="role-tag-highlight">
                OWNER
            </span>
        </div>

    </div>

</div>

</div>

</div>

    </div>
);
}

export default OwnerDetail;