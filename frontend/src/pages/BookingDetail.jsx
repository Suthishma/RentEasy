import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getBookingDetail,updateBookingStatus } from "../api/adminApi";
import "../assets/style/booking_detail.css";


function BookingDetail() {

    const { id } = useParams();

    const navigate = useNavigate();

    const [booking, setBooking] = useState(null);

    useEffect(() => {
        loadBooking();
    }, []);



    const loadBooking = async () => {

    try {

        const res = await getBookingDetail(id);

        setBooking(res.data);

    } catch (err) {

        console.log(err);

    }

};


const handleReject = async () => {

    try {

        await updateBookingStatus(
            booking.id,
            "reject"
        );

        loadBooking();

    } catch (err) {

        console.log(err);

    }

};


const handleCancel = async () => {

    try {

        await updateBookingStatus(
            booking.id,
            "cancel"
        );

        loadBooking();

    } catch (err) {

        console.log(err);

    }

};



if (!booking) return <h3>Loading...</h3>;


return (

<div className="booking-detail-container">

    <div className="detail-header-bar">

        <div>

            <button
                className="back-link"
                onClick={() => navigate("/admin/bookings")}
                style={{
                    background: "none",
                    border: "none",
                    padding: 0,
                    cursor: "pointer",
                }}
            >
                ← Back to Bookings Directory
            </button>

            <h1 className="page-title">
                Booking Registry #BK{booking.id}
            </h1>

            <p className="record-timestamp">
                Logged on platform records: {booking.booked_at}
            </p>

        </div>

        <div>

            {booking.status === "approved" && (

                <span className="badge badge-green detail-badge-pill">
                    ✓ Platform Approved
                </span>

            )}

            {booking.status === "pending" && (

                <span className="badge badge-amber detail-badge-pill">
                    ⏳ Awaiting Decision
                </span>

            )}

            {booking.status === "rejected" && (

                <span className="badge badge-red detail-badge-pill">
                    ✗ Rejected
                </span>

            )}

            {booking.status === "cancelled" && (

                <span className="badge badge-red detail-badge-pill">
                    ✗ Cancelled
                </span>

            )}

        </div>

    </div>

    <div className="detail-grid-layout">

    <div className="main-flow-column">

        <div className="detail-card">

    <h3 className="detail-card-title">
        📋 Core Booking Specifics
    </h3>

    <div className="grid-specs-two-col">

        <div>

            <label className="spec-label">
                Move In Operational Date
            </label>

            <p className="spec-value">
                {booking.move_in_date}
            </p>

        </div>

        <div>

            <label className="spec-label">
                Lease Framework Duration
            </label>

            <p className="spec-value">
                {booking.duration
                    ? `${booking.duration} month${booking.duration > 1 ? "s" : ""}`
                    : "Not Declared"}
            </p>

        </div>

        <div>

            <label className="spec-label">
                Payment Selection Pipeline
            </label>

            <p className="spec-value">
                {booking.payment_method || "Not Defined"}
            </p>

        </div>

        <div>

            <label className="spec-label">
                System Valuation Rent
            </label>

            <p className="spec-price">

                ₹{booking.amount}

                <span className="price-unit">
                    {" "} / month
                </span>

            </p>

        </div>

    </div>

        </div>


        <div className="detail-card">

    <h3 className="detail-card-title">
        🏢 Selected Property Parameters
    </h3>

    <div className="property-flex-layout">

        {booking.property.image && (

            <img
                src={`http://127.0.0.1:8001${booking.property.image}`}
                alt="Property cover"
                className="property-thumbnail"
            />

        )}

        <div className="property-info-body">

            <h4 className="property-title">
                {booking.property.title}
            </h4>

            <p className="property-address">
                📍 {booking.property.address}, {booking.property.district}, {booking.property.location}
            </p>

            <div className="property-meta-tags">

                <span>
                    <strong>Layout:</strong> {booking.property.bhk}
                </span>

                <span>
                    <strong>Classification:</strong> {booking.property.property_type}
                </span>

                <span>
                    <strong>Context:</strong> {booking.property.status}
                </span>

            </div>

        </div>

    </div>

</div>

 

    </div>

    <div className="sidebar-column">

        <div className="admin-card-panel">

    <h3 className="admin-panel-title">
        🛡️ Admin Control Panel
    </h3>

    <p className="admin-panel-desc">
        Review suspicious bookings and take action when platform rules are violated.
    </p>

    <div className="admin-action-form">

        {booking.status === "pending" && (

            <button
                className="admin-btn btn-reject"
                onClick={handleReject}
            >
                Reject Proposal Application
            </button>

        )}

        {booking.status === "approved" && (

            <button
                className="admin-btn btn-void"
                onClick={handleCancel}
            >
                Void & Cancel Active Booking
            </button>

        )}

    </div>

        </div>


        <div className="sidebar-profile-card">

    <h3 className="sidebar-card-title">
        👤 Tenant Registration Profile
    </h3>

    <div className="profile-data-list">

        <div>

            <small className="profile-field-label">
                Full Legal Name
            </small>

            <strong className="profile-field-value-strong">
                {booking.tenant.full_name || "Not Declared"}
            </strong>

        </div>

        <div>

            <small className="profile-field-label">
                System Identifier Alias
            </small>

            <span className="profile-field-value">
                @{booking.tenant.username}
            </span>

        </div>

        <div>

            <small className="profile-field-label">
                Primary Digital Address
            </small>

            <span className="profile-field-value">
                {booking.tenant.email}
            </span>

        </div>

        <div>

            <small className="profile-field-label">
                Contact Endpoint Line
            </small>

            <span className="profile-field-value">
                {booking.tenant.phone || "No Contact Registered"}
            </span>

        </div>

        <div>

            <small className="profile-field-label">
                Origin Location Context
            </small>

            <span className="profile-field-value">
                {booking.tenant.location || "Not Set"}
            </span>

        </div>

    </div>

        </div>

        {booking.flags.length > 0 && (

    <div className="sidebar-profile-card">

        <h3 className="sidebar-card-title">
            ⚠ Fraud Indicators
        </h3>

        {booking.flags.map((flag, index) => (

            <div
                key={index}
                style={{
                    padding: "10px",
                    marginBottom: "8px",
                    background: "#fff3cd",
                    borderRadius: "6px",
                }}
            >
                {flag}
            </div>

        ))}

    </div>
    

)}


{booking.cancellation_reason && (

    <div className="sidebar-profile-card">

        <h3 className="sidebar-card-title">
            ❌ Cancellation Reason
        </h3>

        <div
            style={{
                padding: "12px",
                background: "#fff3cd",
                borderRadius: "6px",
            }}
        >
            {booking.cancellation_reason}
        </div>

    </div>

)}


<div className="sidebar-profile-card">

    <h3 className="sidebar-card-title">
        🔑 Listing Host Owner Details
    </h3>

    <div className="profile-data-list">

        <div>

            <small className="profile-field-label">
                Host Full Name
            </small>

            <strong className="profile-field-value-strong">
                {booking.owner.full_name || "Not Declared"}
            </strong>

        </div>

        <div>

            <small className="profile-field-label">
                Digital Email Workspace
            </small>

            <span className="profile-field-value">
                {booking.owner.email}
            </span>

        </div>

        <div>

            <small className="profile-field-label">
                Direct Mobile Line
            </small>

            <span className="profile-field-value">
                {booking.owner.phone || "No Contact Registered"}
            </span>

        </div>

    </div>

</div>

    </div>

</div>

</div>

);

}

export default BookingDetail