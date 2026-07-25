import React from 'react'
import { useState } from 'react';
import { useEffect } from 'react';
import axios from 'axios';
import '../assets/style/booking_history.css'

function TenantBookingHistory() {
    const [history, setHistory] = useState([]);

    const fetchBookingHistory = async () => {

    try {

        const res = await axios.get(
            "http://127.0.0.1:8001/api/tenant/booking-history/",
            {
                withCredentials: true,
            }
        );
        console.log(res.data);
        

        setHistory(res.data.bookings);

    } catch (err) {

        console.log(err);

    }

};


useEffect(() => {

    fetchBookingHistory();

}, []);

console.log(history);

if (!history) {
    return <h3>Loading...</h3>;
}

return (

<div className="booking-history-page">

    <div className="history-header">

        <h2>Booking History</h2>

        <p>
            View all your cancellation requests, cancelled, completed and rejected bookings.
        </p>

    </div>


    {history.length === 0 ? (

    <div className="empty-history">

        <i className="fa-solid fa-clock-rotate-left"></i>

        <h3>No Booking History</h3>

        <p>
            Your completed or cancelled bookings will appear here.
        </p>

    </div>

) : (history.map((booking) => (
    <div className="history-card" key={booking.id}>

    <div className="history-card-header">

    <div>

        <h3>{booking.title}</h3>

        <p>

            <i className="fa-solid fa-location-dot"></i>

            {booking.location}

        </p>

    </div>

    <span className={`status-badge badge-${booking.status}`}>

        {booking.status
            .replaceAll("_", " ")
            .replace(/\b\w/g, c => c.toUpperCase())}

    </span>

</div>

<div className="history-details">

    <p>

        <strong>Booked On:</strong>

        {booking.booking_date}

    </p>

    <p>

        <strong>Monthly Rent:</strong>

        ₹{booking.price}

    </p>

</div>

{booking.status === "rejected" && booking.cancellation_reason && (

<div className="history-reason">

    <strong>Rejection Reason</strong>

    <p>{booking.cancellation_reason}</p>

</div>

)}

{booking.status === "cancelled" && booking.cancellation_reason && (

<div className="history-reason">

    <strong>Cancellation Reason</strong>

    <p>{booking.cancellation_reason}</p>

</div>

)}

{booking.status === "completed" && booking.cancellation_reason && (

<div className="history-reason">

    <strong>Move-out Reason</strong>

    <p>{booking.cancellation_reason}</p>

</div>

)}





{booking.status === "cancel_requested" && (

<div className="alert alert-warning mt-3">

    <strong>Cancellation Request Pending</strong>

    <p>
        Your cancellation request has been sent to the owner.
        The booking will remain active until the owner approves it.
    </p>

</div>

)}


{booking.move_out_date && (

<p className="move-out-date">

    <strong>Move Out Date:</strong>

    {booking.move_out_date}

</p>

)}

</div>   // history-card
))
)}
</div>
);

  
}

export default TenantBookingHistory
