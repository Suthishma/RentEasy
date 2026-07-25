






import React from 'react'
import { useState, useEffect } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

function OwnerBookingHistory() {
    const [history, setHistory] = useState([]);

    useEffect(() => {
        fetchHistory();
    }, []);

    const fetchHistory = async () => {

        const res = await axios.get(
            "http://127.0.0.1:8001/api/owner/booking-history/",
            {
                withCredentials: true,
            }
        );

        setHistory(res.data.bookings);

    };


 return (
    <div className="section-box">

        <div className="section-title">

            <div className="section-title-left">
                <span className="section-dot gold-dot"></span>
                <h4>Booking History</h4>
            </div>

        </div>

        {history.length > 0 ? (

            history.map((booking) => (

                <div
                    className="booking-card-owner mb-4"
                    key={booking.id}
                >

                    {/* TOP */}

                    <div className="booking-top">

                        <div className="booking-image-box">

                            {booking.image && (
                                <img
                                    src={booking.image}
                                    alt={booking.title}
                                />
                            )}

                        </div>

                        <div className="booking-main-info">

                            <h4>{booking.title}</h4>

                            <p>
                                <i className="fa-solid fa-location-dot"></i>{" "}
                                {booking.location}
                            </p>

                            <div className="booking-price">
                                ₹{booking.price}/month
                            </div>

                        </div>

                        <div>

                            <span
                                className={`booking-status ${booking.status}`}
                            >
                                {booking.status
                                    .replaceAll("_", " ")
                                    .replace(/\b\w/g, c => c.toUpperCase())}
                            </span>

                        </div>

                    </div>

                    {/* TENANT */}

                    <div className="tenant-details">

                        <h5>Tenant Details</h5>

                        <div className="tenant-grid">

                            <div>

                                <span>Name</span>

                                <strong>
                                    {booking.tenant_name}
                                </strong>

                            </div>

                            <div>

                                <span>Email</span>

                                <strong>
                                    {booking.tenant_email}
                                </strong>

                            </div>

                        </div>

                    </div>

                    {/* BOOKING */}

                    <div className="tenant-details mt-3">

                        <h5>Booking Details</h5>

                        <div className="tenant-grid">

                            <div>

                                <span>📌 Booking Date</span>

                                <strong>
                                    {booking.booking_date}
                                </strong>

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
                                    {booking.duration} month{booking.duration > 1 ? "s" : ""}
                                </strong>

                            </div>

                            <div>

                                <span>💳 Payment Method</span>

                                <strong>
                                    {booking.payment_method}
                                </strong>

                            </div>

                            {booking.move_out_date && (

                                <div>

                                    <span>🏠 Move-out Date</span>

                                    <strong>
                                        {booking.move_out_date}
                                    </strong>

                                </div>

                            )}

                        </div>

                    </div>

                    {/* STATUS MESSAGE */}

                    {booking.status === "completed" && (

                        <div className="completed-message">

                            <strong>
                                Booking Completed
                            </strong>

                            <p>
                                This booking has been successfully completed.
                            </p>

                        </div>

                    )}



{booking.status === "rejected" && (

    <div className="rejected-message">

        <strong>Booking Rejected</strong>

        <p>
            This booking request was rejected by the owner.
        </p>

        {booking.cancellation_reason && (
            <p>
                <strong>Reason:</strong> {booking.cancellation_reason}
            </p>
        )}

    </div>

)}

                    {booking.status === "cancelled" && (

                            <div className="cancel-message">

                                <strong>Booking Cancelled</strong>

                                <p>
                                    This booking was cancelled by the owner.
                                </p>

                                {booking.cancellation_reason && (
                                    <p>
                                        <strong>Reason:</strong> {booking.cancellation_reason}
                                    </p>
                                )}

                            </div>

                        )}


                        {booking.status === "completed" && booking.move_out_date && (
    <div className="move-out-message">
        <strong>Tenant Moved Out</strong>
        <p>
            Move-out completed on: {booking.move_out_date}
        </p>

        {booking.move_out_reason && (
            <p>
                <strong>Reason:</strong> {booking.move_out_reason}
            </p>
        )}
    </div>
)}

                </div>

            ))

        ) : (

            <div className="empty-state">

                <i className="fa-solid fa-clock-rotate-left"></i>

                <p>No booking history found.</p>

            </div>

        )}

    </div>
);
}


export default OwnerBookingHistory
