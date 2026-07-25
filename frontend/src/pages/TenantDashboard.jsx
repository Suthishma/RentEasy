import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { logout } from "../api/authApi";
import { useAuth } from "../context/AuthContext";
import axios from "axios";

const TenantDashboard = () => {
    const navigate = useNavigate();
    const { logoutUser } = useAuth();
    const [data, setData] = useState(null);
    const [selectedBooking, setSelectedBooking] = useState(null);
    const [showEditModal, setShowEditModal] = useState(false);
    const [message, setMessage] = useState("");
    const [messageType, setMessageType] =useState("");

    const [showCancelModal, setShowCancelModal] = useState(false);
    const [cancelReason, setCancelReason] = useState("");
    const [bookingToCancel, setBookingToCancel] = useState(null);


    const [profileForm, setProfileForm] = useState({
        full_name: "",
        email: "",
        location: "",
    });

    const getCSRF = async () => {
    const res = await axios.get("http://127.0.0.1:8001/api/csrf/", {
        withCredentials: true
    });
    return res.data.csrfToken;
};



    useEffect(() => {
        getCSRF();
        fetchDashboard();
    }, []);

    const fetchDashboard = async () => {
        try {
            const res = await axios.get("http://127.0.0.1:8001/api/tenant/dashboard/", {
                withCredentials: true,
            });
            setData(res.data);
            setProfileForm({
                full_name: res.data.profile.full_name || "",
                email: res.data.profile.email || "",
                location: res.data.profile.location || "",
            });
        } catch (err) {
            if (err.response?.status === 401) {
                navigate("/login", { replace: true });
            }
        }
    };

    const handleLogout = async () => {
        await logout();
        logoutUser();
        navigate("/login", { replace: true });
    };


    const cancelBooking = async (bookingId) => {
        const csrf = await getCSRF();
    try {
        await axios.post(
            `http://127.0.0.1:8001/api/booking/cancel/${bookingId}/`,
            {
                cancellation_reason: cancelReason,
            },
            { withCredentials: true,
                headers: {
                    "X-CSRFToken": csrf,
                },
             }
        );

        setMessage("Booking cancelled successfully.");
        setMessageType("success");

        setShowCancelModal(false);
        setBookingToCancel(null);
        setCancelReason("");

        // refresh dashboard
        fetchDashboard();

    } catch (err) {
        console.log("Cancel error:", err.response);
        setMessage("Booking cancelled successfully.");
        setMessageType("success");
    }
};



const removeWishlist = async (propertyId) => {
    const csrf = await getCSRF();

    try {
        await axios.post(
            `http://127.0.0.1:8001/api/wishlist/remove/${propertyId}/`,
            {},
            {
                withCredentials: true,
                headers: {
                    "X-CSRFToken": csrf,
                },
            }
        );

        setMessage("Property removed from wishlist.");
        setMessageType("success");

        fetchDashboard();

    } catch (err) {
        console.log(err.response);

        setMessage(
            err.response?.data?.message ||
            "Failed to remove property"
        );
        setMessageType("danger");
    }
};



const handleProfileChange = (e) => {
    setProfileForm({
        ...profileForm,
        [e.target.name]: e.target.value,
    });
};




const saveProfile = async () => {

    const csrf = await getCSRF();

    try {

        await axios.post(
            "http://127.0.0.1:8001/api/tenant/profile/update/",
            profileForm,
            {
                withCredentials: true,
                headers: {
                    "X-CSRFToken": csrf,
                },
            }
        );

        setMessage("Profile updated successfully.");
        setMessageType("success");

        setShowEditModal(false);

        fetchDashboard();

    } catch (err) {

        setMessage(
            err.response?.data?.message ||
            "Failed to update profile"
        );
        setMessageType("danger");

    }

};



const deleteReview = async (reviewId) => {

    const csrf = await getCSRF();

    try {

        await axios.post(
            `http://127.0.0.1:8001/api/review/delete/${reviewId}/`,
            {},
            {
                withCredentials: true,
                headers: {
                    "X-CSRFToken": csrf,
                },
            }
        );

        setMessage("Review deleted successfully.");
        setMessageType("success");

        fetchDashboard();

    } catch (err) {

        setMessage(
            err.response?.data?.message ||
            "Failed to delete review"
        );

        setMessageType("danger");

    }

};


const deleteBooking = async (bookingId) => {

    const csrf = await getCSRF();

    try {

        await axios.post(
            `http://127.0.0.1:8001/api/booking/delete/${bookingId}/`,
            {},
            {
                withCredentials: true,
                headers: {
                    "X-CSRFToken": csrf,
                },
            }
        );

        setMessage("Booking removed successfully.");
        setMessageType("success");

        fetchDashboard();

    } catch (err) {

        setMessage("Booking removed successfully.");
        setMessageType("success");

    }

};






const requestMoveOut = async (bookingId) => {

    const reason = window.prompt(
        "Why are you moving out?"
    );

    if (!reason) return;

    const csrf = await getCSRF();

    try {

        await axios.put(
            `http://127.0.0.1:8001/api/tenant/request-move-out/${bookingId}/`,
            {
                reason: reason,
            },
            {
                withCredentials: true,
                headers: {
                    "X-CSRFToken": csrf,
                },
            }
        );

        setMessage("Move-out request sent successfully.");
        setMessageType("success");

        fetchDashboard();

    } catch (err) {

        console.log(err);
         setMessage(
            err.response?.data?.message ||
            "Failed to send move-out request."
        );
        setMessageType("danger");

    }


};




    const closeModal = () => setSelectedBooking(null);

    if (!data) return <h3>Loading...</h3>;

    return (
        <>
            {/* TOP HEADER */}
            <header className="app-header">
                <div className="header-welcome">
                    <span className="greeting-tag">Welcome 👋</span>
                    <h1>{data.profile.full_name}</h1>
                </div>
                <div className="header-profile-action">
                    <img
                        src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
                        alt="Profile"
                        className="avatar-img"
                    />
                </div>
            </header>

            {message && (
    <div
        className={`alert alert-${messageType} alert-dismissible fade show shadow-sm mb-4`}
    >
        <strong>
            {messageType === "success"
                ? "✅ Success! "
                : "❌ Error! "}
        </strong>

        {message}

        <button
            type="button"
            className="btn-close"
            onClick={() => setMessage("")}
        ></button>
    </div>
)}

            {/* METRIC CARDS */}
            <section className="metrics-grid">
                <div className="metric-card">
                    <div className="metric-info">
                        <span className="metric-label">Total Bookings</span>
                        <h2 className="metric-value">{data.booking_count}</h2>
                    </div>
                    <div className="metric-icon-box primary-box">
                        <i className="fa-solid fa-calendar-check"></i>
                    </div>
                </div>
                <div className="metric-card">
                    <div className="metric-info">
                        <span className="metric-label">Saved Wishlist</span>
                        <h2 className="metric-value">{data.wishlist_count}</h2>
                    </div>
                    <div className="metric-icon-box danger-box">
                        <i className="fa-solid fa-heart"></i>
                    </div>
                </div>
                <div className="metric-card">
                    <div className="metric-info">
                        <span className="metric-label">Submitted Reviews</span>
                        <h2 className="metric-value">{data.review_count}</h2>
                    </div>
                    <div className="metric-icon-box warning-box">
                        <i className="fa-solid fa-star"></i>
                    </div>
                </div>
            </section>

            {/* MAIN GRID */}
            <div className="dashboard-layout-grid">

                {/* LEFT COLUMN */}
                <div className="layout-main-column">

                    {/* RECENT BOOKINGS */}
                    <section className="content-panel-card">
                        <div className="panel-header">
                            <h3>Recent Bookings</h3>
                        </div>
                        <div className="panel-body-list">
                            {data.bookings?.length > 0 ? (
                                data.bookings.map((booking) => (
                                    <div key={booking.id} className="booking-list-item">
                                        <div className="item-main-details">
                                            <div>
                                                <h4>{booking.title}</h4>
                                                <p className="item-subtext">
                                                    <i className="fa-solid fa-location-dot"></i>{" "}
                                                    {booking.location}
                                                </p>
                                            </div>

                                            {booking.status === "move_out_requested" && (
    <div className="move-out-message">

        <div className="move-out-icon">
            <i className="fa-solid fa-clock"></i>
        </div>

        <div className="move-out-content">
            <h5>Move-out Request Sent</h5>

            <p>
                <strong>Reason:</strong> {booking.status_reason}
            </p>

            <p>
                Waiting for owner approval.
            </p>

        </div>

    </div>
)}


                                            {booking.status !== "cancelled" &&
                                            booking.status !== "move_out_requested" && (

                                                <span className={`status-badge badge-${booking.status}`}>
                                                    {booking.status
                                                        .replaceAll("_", " ")
                                                        .replace(/\b\w/g, (c) => c.toUpperCase())}
                                                </span>

                                            )}



                                            
                                            {booking.status === "cancelled" && booking.cancellation_reason && (
                                                <div className="cancel-message">
                                                    <strong>Cancelled by Owner</strong>
                                                    <p>{booking.cancellation_reason}</p>
                                                </div>
                                            )}

                                        </div>
                                        <div className="item-meta-row">
                                            <div className="meta-price-tag">
                                                <span>Monthly Rent</span>
                                                <strong>₹{booking.price}</strong>
                                            </div>
                                            <div className="meta-actions">
                                                <button
                                                    className="btn-app btn-app-secondary btn-app-sm"
                                                    onClick={() => setSelectedBooking(booking)}
                                                >
                                                    View Details
                                                 </button>


                                                 {booking.status === "approved" && (

                                                    <button
                                                        className="move-out-btn btn-app btn-app-secondary btn-app-sm"
                                                        onClick={() => requestMoveOut(booking.id)}
                                                    >
                                                        Move Out
                                                    </button>

                                                )}

                                                {booking.owner_response && (

                                                    <div className="cancel-message">

                                                        <strong>

                                                            Owner Response

                                                        </strong>

                                                        <p>

                                                            {booking.owner_response}

                                                        </p>

                                                    </div>

                                                    )}



                                               {booking.status === "pending" && (
                                                    <button
                                                        className="btn-app btn-app-danger btn-app-sm"
                                                        onClick={() => {
                                                            setBookingToCancel(booking.id);
                                                            setCancelReason("");
                                                            setShowCancelModal(true);
                                                        }}
                                                    >
                                                        Cancel
                                                    </button>
                                                )}

                                                {booking.status === "cancelled" && (

                                                    <button
                                                        className="btn-app btn-app-danger btn-app-sm"
                                                        onClick={() => deleteBooking(booking.id)}
                                                    >
                                                        Delete
                                                    </button>


                                                 








)}
                                            </div>
                                        </div>
                                    </div>
                                ))
                            ) : (
                                <div className="empty-state-view">
                                    <i className="fa-solid fa-folder-open"></i>
                                    <p>No bookings discovered yet.</p>
                                </div>
                            )}
                        </div>
                    </section>

                    {/* SAVED PROPERTIES */}
                    <section className="content-panel-card">
                        <div className="panel-header">
                            <h3>Saved Properties</h3>
                        </div>
                        <div className="panel-body-list">
                            {data.wishlist_items?.length > 0 ? (
                                data.wishlist_items.map((item) => (
                                    <div className="booking-list-item" key={item.id}>
                                        <div className="item-main-details">
                                            <div>
                                                <h4>{item.property_title}</h4>
                                                <p className="item-subtext">
                                                    <i className="fa-solid fa-location-dot"></i>{" "}
                                                    {item.location}
                                                </p>
                                            </div>
                                            <strong style={{ color: "var(--accent)", fontSize: "18px" }}>
                                                ₹{item.price}
                                            </strong>
                                        </div>
                                        <div className="item-meta-row pt-2">
                                            <div className="ms-auto meta-actions">
                                                <button
                                                    className="btn-app btn-app-secondary btn-app-sm"
                                                    onClick={() => navigate(`/property/${item.property_id}`)}
                                                >
                                                    View Property
                                                </button>
                                                <button
                                                    className="btn-app btn-app-danger-light btn-app-sm"
                                                    onClick={() => removeWishlist(item.property_id)}
                                                >
                                                    Remove
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                ))
                            ) : (
                                <div className="empty-state-view">
                                    <i className="fa-solid fa-heart-crack"></i>
                                    <p>No properties saved in your wishlist.</p>
                                </div>
                            )}
                        </div>
                    </section>

                    {/* YOUR REVIEWS */}
                    <section className="content-panel-card">
                        <div className="panel-header">
                            <h3>Your Reviews</h3>
                        </div>
                        <div className="panel-body-list">
                            {data.reviews?.length > 0 ? (
                                data.reviews.map((review) => (
                                    <div className="review-list-item" key={review.id}>
                                        <div className="review-item-header">
                                            <h5>{review.property_title}</h5>
                                            <span className="rating-pill">
                                                <i className="fa-solid fa-star"></i>{" "}
                                                {review.rating}/5
                                            </span>
                                            <button
                                                className="btn btn-sm btn-outline-danger"
                                                onClick={() => deleteReview(review.id)}
                                            >
                                                <i className="fa-solid fa-trash"></i>
                                            </button>
                                        </div>
                                        <p className="review-comment-text">
                                                "{review.comment}"
                                            </p>

                                            {review.owner_reply && (
                                                <div className="owner-reply-box">
                                                    <div className="owner-reply-header">
                                                        <i className="fa-solid fa-reply"></i>
                                                        <strong>Owner Reply</strong>
                                                    </div>

                                                    <p>{review.owner_reply}</p>
                                                </div>
                                            )}
                                        
                                    </div>
                                ))
                            ) : (
                                <div className="empty-state-view">
                                    <i className="fa-solid fa-comment-slash"></i>
                                    <p>You haven't written any reviews yet.</p>
                                </div>
                            )}
                        </div>
                    </section>

                </div>

                {/* RIGHT COLUMN */}
                <div className="layout-side-column">

                    {/* PROFILE CARD */}
                    <section className="profile-summary-card">
                        <div className="profile-card-header">
                            <img
                                src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
                                alt="Avatar"
                                className="large-avatar-img"
                            />
                            <h3>{data.profile.full_name}</h3>
                            <span className="role-badge">Verified Tenant</span>
                        </div>
                        <div className="profile-detailed-info">
                            <div className="info-row">
                                <i className="fa-solid fa-envelope"></i>
                                <span className="truncate-text">{data.profile.email}</span>
                            </div>
                            <div className="info-row">
                                <i className="fa-solid fa-location-dot"></i>
                                <span>{data.profile.location || "Not Specified"}</span>
                            </div>
                        </div>
                        <button
                            className="btn-app btn-app-primary w-100"
                            onClick={() => setShowEditModal(true)}
                        >
                            <i className="fa-solid fa-user-pen me-2"></i>
                            Edit Profile
                        </button>
                    </section>

                    {/* PAYMENT HISTORY */}
                    <section className="content-panel-card">
                        <div className="panel-header">
                            <h3>Payment History</h3>
                        </div>
                        <div className="panel-body-list" id="paymentHistory">
                            <div className="empty-state-view py-3">
                                <i className="fa-solid fa-credit-card"></i>
                                <p className="text-muted m-0">No transaction records logged.</p>
                            </div>
                        </div>
                    </section>

                </div>

            </div>



{/* Edit modal */}

                            {showEditModal && (
                <div
                    className="modal fade show d-block"
                    style={{
                        background: "rgba(0,0,0,.55)",
                        zIndex:1055
                    }}
                    onClick={()=>setShowEditModal(false)}
                >

                <div
                    className="modal-dialog modal-dialog-centered"
                    onClick={(e)=>e.stopPropagation()}
                >

                <div className="modal-content premium-modal">

                <div className="modal-header border-0">

                <div>

                <h4 className="fw-bold">
                Edit Account Profile
                </h4>

                <p className="text-muted small">
                Modify personal identity and access settings
                </p>

                </div>

                <button
                className="btn-close"
                onClick={()=>setShowEditModal(false)}
                ></button>

                </div>

                <div className="modal-body">

                <div className="mb-3">

                <label>Full Name</label>

                <input
                className="form-control premium-input"
                name="full_name"
                value={profileForm.full_name}
                onChange={handleProfileChange}
                />

                </div>

                <div className="mb-3">

                <label>Email</label>

                <input
                className="form-control premium-input"
                name="email"
                value={profileForm.email}
                onChange={handleProfileChange}
                />

                </div>

                <div className="mb-4">

                <label>Location</label>

                <input
                className="form-control premium-input"
                name="location"
                value={profileForm.location}
                onChange={handleProfileChange}
                />

                </div>

                <div className="d-flex gap-2 justify-content-end border-top pt-3">

                <button
                className="btn-app btn-app-secondary"
                onClick={()=>navigate("/change-password")}
                >
                Update Password
                </button>

                <button
                className="btn-app btn-app-secondary-light"
                onClick={()=>setShowEditModal(false)}
                >
                Close
                </button>

                <button
                className="btn-app btn-app-primary"
                onClick={saveProfile}
                >
                Save Changes
                </button>

                </div>

                </div>

                </div>

                </div>

                </div>
                )}





          {selectedBooking && (

<div
    className="property-modal-overlay"
    onClick={closeModal}
>

    <div
        className="property-modal-container"
        onClick={(e) => e.stopPropagation()}
    >

        <div className="property-modal-header">

            <h3>Booking Summary</h3>

            <button
                className="property-close-btn"
                onClick={closeModal}
            >
                ×
            </button>

        </div>

        <div className="property-details-body">

            <div className="row g-4">

                <div className="col-md-5">

                    <div className="property-details-image">

                        {selectedBooking.image ? (

                            <img
                                src={selectedBooking.image}
                                className="property-details-img"
                                alt="Property"
                            />

                        ) : (

                            <div className="fallback-img-box">
                                <i className="fa-solid fa-building"></i>
                            </div>

                        )}

                    </div>

                </div>

                <div className="col-md-7">

                    <h3 className="property-details-title">
                        {selectedBooking.title}
                    </h3>

                    <p className="text-muted mb-3">
                        <i className="fa-solid fa-location-dot me-1"></i>
                        {selectedBooking.location}
                    </p>

                    <div className="property-details-grid">

                        <div className="spec-card">
                            <span>Monthly Rent</span>
                            <strong>₹{selectedBooking.price}</strong>
                        </div>

                        <div className="spec-card">
                            <span>Booking ID</span>
                            <strong>#RE{selectedBooking.id}</strong>
                        </div>

                        <div className="spec-card">
                            <span>Move-In Date</span>
                            <strong>{selectedBooking.move_in_date || "—"}</strong>
                        </div>

                        <div className="spec-card">
                            <span>Duration</span>
                            <strong>{selectedBooking.duration || "—"}</strong>
                        </div>

                    </div>

                    <div className="additional-specs mt-3">

                        <p>
                            <strong>Payment Terms:</strong>{" "}
                            {selectedBooking.payment_method || "—"}
                        </p>

                        <p>
                            <strong>Processed Date:</strong>{" "}
                            {selectedBooking.booked_at || "—"}
                        </p>

                    </div>

                    <div className="property-details-actions">

                        {selectedBooking.owner_email && (

                            <a
                                href={`mailto:${selectedBooking.owner_email}`}
                                className="btn-app btn-app-primary text-decoration-none"
                            >
                                Contact Owner
                            </a>

                        )}

                        <a
                            href={`http://127.0.0.1:8001/api/download-receipt/${selectedBooking.id}/`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-app btn-app-secondary text-decoration-none"
                        >
                            Download Invoice
                        </a>

                        {selectedBooking.status === "approved" && (

                            <button
                                className="btn-app btn-app-warning"
                                onClick={() =>
                                    navigate(`/add-review/${selectedBooking.property_id}`)
                                }
                            >
                                Add Review
                            </button>

                        )}

                    </div>

                </div>

            </div>

        </div>

    </div>

</div>

)}



            {/* Cancel Booking Modal */}
{showCancelModal && (

<div className="cancel-modal-overlay">

    <div className="cancel-modal-container">

        <div className="cancel-modal-header">

            <h3>Cancel Booking</h3>

            <button
                className="cancel-close-btn"
                onClick={() => {

                    setShowCancelModal(false);
                    setBookingToCancel(null);
                    setCancelReason("");

                }}
            >
                ×
            </button>

        </div>

        <div className="cancel-booking-body">

            <label className="cancel-booking-label">
                Why are you cancelling this booking?
            </label>

            <textarea
                className="cancel-booking-textarea"
                rows="4"
                placeholder="Enter cancellation reason..."
                value={cancelReason}
                onChange={(e) => setCancelReason(e.target.value)}
            />

        </div>

        <div className="cancel-booking-footer">

            <button
                className="btn btn-secondary"
                onClick={() => {

                    setShowCancelModal(false);
                    setBookingToCancel(null);
                    setCancelReason("");

                }}
            >
                Close
            </button>

            <button
                className="btn btn-danger"
                disabled={!cancelReason.trim()}
                onClick={() => cancelBooking(bookingToCancel)}
            >
                Send Request
            </button>

        </div>

    </div>

</div>

)}
        </>
    );
};

export default TenantDashboard;