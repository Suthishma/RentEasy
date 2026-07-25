import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import '../assets/style/owner.css'

function OwnerDashboard(){

    const [data,setData]=useState(null);
    const [replyText, setReplyText] = useState({});
    const [message, setMessage] = useState("");
    const [messageType, setMessageType] = useState("");
    const [rejectReason, setRejectReason] = useState("");
    const [rejectBookingId, setRejectBookingId] = useState(null);
    const [showRejectModal, setShowRejectModal] = useState(false);

    useEffect(()=>{
        fetchCSRF();
        fetchDashboard();
    },[]);



    const fetchCSRF = async () => {
    const res = await axios.get(
        "http://127.0.0.1:8001/api/csrf/",
        {
            withCredentials: true,
        }
    );

    axios.defaults.headers.common["X-CSRFToken"] = res.data.csrfToken;
};




    const fetchDashboard=async()=>{

        const res=await axios.get(
            "http://127.0.0.1:8001/api/owner/dashboard/",
            {
                withCredentials:true
            }
        );

        setData(res.data);

    }


const deleteProperty = async (propertyId) => {

    const confirmDelete = window.confirm(
        "Are you sure you want to delete this property?"
    );

    if (!confirmDelete) return;

    try {

        await axios.delete(
            `http://127.0.0.1:8001/api/owner/delete-property/${propertyId}/`,
            {
                withCredentials: true,
            }
        );

        // Refresh the dashboard after deleting
        fetchDashboard();

    } catch (err) {
        console.log(err);
    }
};



const approveBooking = async (bookingId) => {

    const confirmApprove = window.confirm(
        "Approve this booking request?"
    );

    if (!confirmApprove) return;

    try {

        await axios.put(
            `http://127.0.0.1:8001/api/owner/approve-booking/${bookingId}/`,
            {},
            {
                withCredentials: true,
            }
        );

        // Refresh dashboard
        fetchDashboard();

    } catch (err) {
        console.log(err);
    }
};





const rejectBooking = async (bookingId) => {

    setRejectBookingId(bookingId);
    setRejectReason("");
    setShowRejectModal(true);
};

const rejectBookingRequest = async () => {

    try {

        await axios.put(
            `http://127.0.0.1:8001/api/owner/reject-booking/${rejectBookingId}/`,
            {
                reason: rejectReason,
            },
            {
                withCredentials: true,
            }
        );

        setShowRejectModal(false);

        fetchDashboard();

    }

    catch (err) {

        console.log(err);

    }

};

// console.log(showRejectModal);

const replyReview = async (reviewId) => {
    const reply = replyText[reviewId]?.trim();

    if (!reply) {
        setMessage("Reply cannot be empty.");
        setMessageType("danger");

        setTimeout(() => {
            setMessage("");
        }, 3000);

        return;
    }

    try {

        const res = await axios.put(
            `http://127.0.0.1:8001/api/owner/reply-review/${reviewId}/`,
            {
                owner_reply: reply
            },
            {
                withCredentials: true,
            }
        );

        setMessage(res.data.message);
        setMessageType("success");

        setTimeout(() => {
            setMessage("");
        }, 3000);

        fetchDashboard();

    } catch (err) {

        console.log(err);

        setMessage(
            err.response?.data?.message ||
            "Failed to save reply."
        );
        setMessageType("danger");

    }

};





const approveMoveOut = async (bookingId) => {

    const confirmMoveOut = window.confirm(
        "Approve the tenant's move-out request?"
    );

    if (!confirmMoveOut) return;

    try {

        await axios.put(
            `http://127.0.0.1:8001/api/owner/approve-move-out/${bookingId}/`,
            {},
            {
                withCredentials: true,
            }
        );

        fetchDashboard();

    } catch (err) {
        console.log(err);
    }
};




const approveCancellation = async (bookingId) => {

    try {

        await axios.put(
            `http://127.0.0.1:8001/api/owner/approve-cancellation/${bookingId}/`,
            {
                reason: rejectReason   // 👈 ADD THIS
            },
            {
                withCredentials: true,
            }
        );

        setShowRejectModal(false);
        fetchDashboard();

    } catch (err) {
        console.log(err);
    }
};



// const rejectCancellation = async () => {

//     try {

//         await axios.put(

//             `http://127.0.0.1:8001/api/owner/reject-cancellation/${rejectBookingId}/`,

//             {
//                 reason: rejectReason,
//             },

//             {
//                 withCredentials: true,
//             }

//         );

//         setShowRejectModal(false);

//         fetchDashboard();

//     }

//     catch(err){

//         console.log(err);

//     }

// };




const cancelBooking = async (bookingId) => {

    const reason = window.prompt(
        "Why are you cancelling this booking?"
    );

    if (!reason) return;

    try {

        await axios.put(
            `http://127.0.0.1:8001/api/owner/cancel-booking/${bookingId}/`,
            {
                reason: reason,
            },
            {
                withCredentials: true,
            }
        );

        fetchDashboard();

    } catch (err) {

        console.log(err);

    }

};



    if(!data)
        return <h3>Loading...</h3>;

    return(
        <>
    {/* TOPBAR */}
    <div className="topbar owner-page">
        <div className="topbar-text">
            <p className="topbar-label">OVERVIEW</p>

            <h2>Welcome Back 👋</h2>

            <p className="topbar-sub">
                Manage all your rental properties easily
            </p>
        </div>
    </div>

    <div className="stats-grid">

    <div className="stats-card">

        <div className="stats-icon teal">
            <i className="fa-solid fa-building"></i>
        </div>

        <div className="stats-info">
            <h3>{data.property_count}</h3>
            <p>Total Properties</p>
        </div>

        <div className="stats-trend">
            <i className="fa-solid fa-arrow-trend-up"></i>
        </div>

    </div>


    <div className="stats-card">

        <div className="stats-icon gold">
            <i className="fa-solid fa-calendar-check"></i>
        </div>

        <div className="stats-info">
            <h3>{data.booking_count}</h3>
            <p>Bookings</p>
        </div>

        <div className="stats-trend">
            <i className="fa-solid fa-arrow-trend-up"></i>
        </div>

    </div>


    <div className="stats-card">

        <div className="stats-icon green">
            <i className="fa-solid fa-wallet"></i>
        </div>

        <div className="stats-info">
            <h3>0</h3>
            <p>Earnings</p>
        </div>

        <div className="stats-trend">
            <i className="fa-solid fa-arrow-trend-up"></i>
        </div>

    </div>

</div>


{/* PROPERTY SECTION */}
<div className="section-box">

    <div className="section-title">

        <div className="section-title-left">
            <span className="section-dot"></span>
            <h4>My Properties</h4>
        </div>

    </div>

    <div className="property-grid">

        {data.properties.length > 0 ? (

            data.properties.map((property) => (

                <div className="property-card" key={property.id}>

                    {property.image && (
                        <img
                            src={property.image}
                            alt={property.title}
                            style={{
                                width: "100%",
                                height: "200px",
                                objectFit: "cover"
                            }}
                        />
                    )}

                    <div className="property-content">

                        <div className="property-top">

                            <div>
                                <h5>{property.title}</h5>
                                <p>{property.location}</p>
                            </div>

                        </div>

                        <div className="property-statuses">

                            <span className="status pending">
                                Admin: {property.status}
                            </span>

                            <span className={`status ${property.availability}`}>
                                {property.availability}
                            </span>

                        </div>

                        <h4 className="price">
                            ₹{property.price}/month
                        </h4>

                        <p className="description">
                            {property.description}
                        </p>

                        <div className="property-actions">

                            <Link
                                to={`/owner/property/${property.id}`}
                                className="view-btn"
                            >
                                View
                            </Link>

                            <Link to={`/owner/edit-property/${property.id}`} className="edit-btn">
                                Edit
                            </Link>

                            <button
                                className="delete-btn"
                                onClick={() => deleteProperty(property.id)}
                            >
                                Delete
                            </button>

                        </div>

                    </div>

                </div>

            ))

        ) : (

            <div className="empty-state">
                <p>No Properties Added</p>
            </div>

        )}

    </div>

</div>



{/* BOOKING REQUESTS */}
<div className="section-box mt-4">

    <div className="section-title">

        <div className="section-title-left">
            <span className="section-dot gold-dot"></span>
            <h4>Booking Requests</h4>
        </div>

    </div>

    <div id="bookingRequestContainer">

        {data.bookings.length > 0 ? (

            data.bookings.map((booking) => (
                

                <div
                    className="booking-card-owner"
                    key={booking.id}
                >
                    {/* <div style={{color:"red", fontWeight:"bold"}}>
    Current Status: {booking.status}
</div> */}

                    <div className="booking-top">

                        <div className="booking-image-box">

                            {booking.property.image && (
                                <img
                                    src={booking.property.image}
                                    alt={booking.property.title}
                                />
                            )}

                        </div>

                        <div className="booking-main-info">

                            <h4>{booking.property.title}</h4>

                            <p>
                                <i className="fa-solid fa-location-dot"></i>
                                {" "}
                                {booking.property.location}
                            </p>

                            <div className="booking-price">
                                ₹{booking.property.price}/month
                            </div>

                        </div>

                        <div>

                            <span className={`booking-status ${booking.status}`}>
                                {booking.status === "move_out_requested"
                                    ? "Move-out Requested"
                                    : booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                            </span>

                        </div>

                    </div>

                    <div className="tenant-details">

                        <h5>Tenant Details</h5>

                        <div className="tenant-grid">

                            <div>
                                <span>Name</span>
                                <strong>
                                    {booking.tenant.full_name}
                                </strong>
                            </div>

                            <div>
                                <span>Email</span>
                                <strong>
                                    {booking.tenant.email}
                                </strong>
                            </div>

                            <div>
                                <span>Phone</span>
                                <strong>
                                    {booking.tenant.phone}
                                </strong>
                            </div>

                        </div>

                    </div>

                    <div className="tenant-details mt-3">

                        <h5>Booking Details</h5>

                        <div className="tenant-grid">
                            <div>
                                <span>📌 Booking Date</span>
                                <strong>{booking.booking_date}</strong>
                            </div>


                            <div>
                                <span>📅 Move-in Date</span>
                                <strong>
                                    {booking.move_in_date}
                                </strong>
                            </div>

                            <div>
                                <span>⏱ Duration</span>
                                <strong>
                                    {booking.duration}
                                </strong>
                            </div>

                            <div>
                                <span>💳 Payment Method</span>
                                <strong>
                                    {booking.payment_method}
                                </strong>
                            </div>

                        </div>

                    </div>

                    <div className="booking-actions">

                        {booking.status === "pending" && (

                            <>
                                <button className="accept-btn" onClick={() => approveBooking(booking.id)}>
                                    Accept
                                </button>

                                <button className="reject-btn" onClick={() => rejectBooking(booking.id)}>
                                    Reject
                                </button>
                            </>

                        )}

                        {booking.status === "move_out_requested" && (

                        <button
                            className="accept-btn"
                            onClick={() => approveMoveOut(booking.id)}
                        >
                            Approve Move Out
                        </button>

                    )}

                        {booking.status === "move_out_requested" && (
                            <div className="move-out-owner-message">
                                <strong>🏠 Move-out Requested</strong>
                                <p>
                                    The tenant has requested to vacate this property.
                                    Approve the request to make the property available again.
                                </p>
                            </div>
                        )}


                        {booking.status === "approved" && (

                            <button
                                className="cancel-btn"
                                onClick={() => cancelBooking(booking.id)}
                            >
                                Cancel Booking
                            </button>

                        )}

                        {booking.status === "cancel_requested" && (

    <>
        <div className="move-out-owner-message">

            <strong>
                Tenant Cancellation Request
            </strong>

            <p>
                {booking.cancellation_reason}
            </p>

        </div>

        <button
            className="accept-btn"
            onClick={() => approveCancellation(booking.id)}
        >
            Approve Cancellation
        </button>

        <button
            className="reject-btn"
            onClick={() => {

                setRejectBookingId(booking.id);

                setRejectReason("");

                setShowRejectModal(true);

            }}
        >
            Reject Request
        </button>

    </>

)}

                    </div>

                </div>

            ))

        ) : (

            <div className="empty-state">
                <i className="fa-solid fa-calendar-xmark"></i>
                <p>No booking requests yet</p>
            </div>

        )}

    </div>

</div>


{/* PROPERTY REVIEWS */}
<div className="section-box mt-4">

    <div className="section-title">

        <div className="section-title-left">
            <span className="section-dot"></span>
            <h4>Property Reviews</h4>
        </div>

    </div>

    {data.reviews.length > 0 ? (

        data.reviews.map((review) => (

            <div
                className="booking-card-owner mb-3"
                key={review.id}
            >

                <h5>{review.property_title}</h5>

                <p>
                    <strong>Tenant:</strong> {review.tenant_name}
                </p>

                <p>
                    <strong>Rating:</strong> ⭐ {review.rating}/5
                </p>

                <p className="text-muted">
                    "{review.comment}"
                </p>

                <textarea
                    className="form-control"
                    rows="2"
                    placeholder="Write a reply..."
                    value={
                        replyText[review.id] !== undefined
                            ? replyText[review.id]
                            : review.owner_reply || ""
                    }
                                        onChange={(e) =>
                        setReplyText({
                            ...replyText,
                            [review.id]: e.target.value
                        })
                    }
                ></textarea>

                <button
                    className="btn btn-sm btn-primary mt-3 mb-3"
                    onClick={() => replyReview(review.id)}
                >
                    {review.owner_reply ? "Update Reply" : "Reply"}
                </button>

                        {message && (
                            <div className={`alert alert-${messageType}`}>
                                {message}
                            </div>
                        )}

            </div>
            

        ))

    ) : (

        <p>No reviews yet.</p>

    )}

</div>

{showRejectModal && (

<div className="owner-modal-overlay">

    <div className="modal-content">

        <h3>Reject Booking Request</h3>

        <textarea

            rows="4"

            value={rejectReason}

            onChange={(e)=>setRejectReason(e.target.value)}

            placeholder="Enter the reason for rejecting this booking"

        />

        <div className="modal-buttons">

            <button

                className="accept-btn"

                
                onClick={rejectBookingRequest}

            >

                Submit

            </button>

            <button

                className="reject-btn"

                onClick={()=>setShowRejectModal(false)}

            >

                Close

            </button>

        </div>

    </div>

</div>


)}

</>

    )
}

export default OwnerDashboard;