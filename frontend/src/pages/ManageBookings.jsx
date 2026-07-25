import React, { useEffect, useState } from "react";
import { getBookings } from "../api/adminApi";
import { useNavigate } from "react-router-dom";

function ManageBookings() {
    const [data, setData] = useState(null);

    const [status, setStatus] = useState("all");

    const navigate = useNavigate();

    useEffect(() => {
        loadBookings();
    }, [status]);


    const loadBookings = async () => {

    try {

        const res = await getBookings(status);

        setData(res.data);

    } catch (err) {

        console.log(err);

    }

};


if (!data) return <h3>Loading...</h3>;


  return (
   <>
    <div className="page-header">
        <div className="page-header-left">
            <h1>All Bookings</h1>

            <p>
                Monitor, accept, and manage bookings across the platform
            </p>
        </div>
    </div>


    <div
    className="stats-grid"
    style={{ gridTemplateColumns: "repeat(5,1fr)" }}
>

    <div className="stat-card purple">
        <div className="stat-icon">📅</div>
        <div className="stat-value">
            {data.total_bookings}
        </div>
        <div className="stat-label">
            Total Bookings
        </div>
    </div>

    <div className="stat-card green">
        <div className="stat-icon">✅</div>
        <div className="stat-value">
            {data.approved_bookings}
        </div>
        <div className="stat-label">
            Accepted
        </div>
    </div>

    <div className="stat-card blue">
        <div className="stat-icon">⏳</div>
        <div className="stat-value">
            {data.pending_bookings}
        </div>
        <div className="stat-label">
            Pending
        </div>
    </div>

    <div className="stat-card red">
        <div className="stat-icon">✗</div>
        <div className="stat-value">
            {data.cancelled_bookings}
        </div>
        <div className="stat-label">
            Cancelled / Rejected
        </div>
    </div>

    <div className="stat-card amber">
        <div className="stat-icon">💰</div>
        <div className="stat-value">
            ₹{data.revenue}
        </div>
        <div className="stat-label">
            Revenue (Accepted)
        </div>
    </div>

</div>



<div className="card">

    <div className="card-header">

        <div className="filter-bar">

            <div className="tab-pills">

                <button
                    className={status === "all" ? "tab-pill active" : "tab-pill"}
                    onClick={() => setStatus("all")}
                >
                    All
                </button>

                <button
                    className={status === "pending" ? "tab-pill active" : "tab-pill"}
                    onClick={() => setStatus("pending")}
                >
                    Pending
                </button>

                <button
                    className={status === "approved" ? "tab-pill active" : "tab-pill"}
                    onClick={() => setStatus("approved")}
                >
                    Accepted
                </button>

                <button
                    className={status === "cancelled" ? "tab-pill active" : "tab-pill"}
                    onClick={() => setStatus("cancelled")}
                >
                    Rejected / Cancelled
                </button>

            </div>

        </div>

    </div>


    <div className="table-wrap">

    <table>

        <thead>

            <tr>

                <th>Booking ID</th>
                <th>Tenant</th>
                <th>Property</th>
                <th>Move-in / Duration</th>
                <th>Amount</th>
                <th>Status</th>
                <th>Actions</th>

            </tr>

        </thead>

        <tbody>

{
    data.bookings.length > 0 ? (

        data.bookings.map((booking) => (

            <tr key={booking.id}>

                <td>
                    #BK{booking.id}
                </td>

                <td>
                    {booking.tenant}
                </td>

                <td>
                    {booking.property}
                </td>

                <td>

                    {booking.move_in_date}

                    {booking.duration && (
                        <>
                            <br />
                            {booking.duration} month{booking.duration > 1 ? "s" : ""}
                        </>
                    )}

                </td>

                <td>
                    ₹{booking.amount}
                </td>

                <td>

                    {booking.status === "approved" ? (

                        <span className="badge badge-green">
                            Approved
                        </span>

                    ) : booking.status === "pending" ? (

                        <span className="badge badge-amber">
                            Pending
                        </span>

                    ) : (

                        <span className="badge badge-red">
                            {booking.status_display}
                        </span>

                    )}

                </td>

                <td>

                    <button
                        className="btn btn-ghost btn-sm"
                        onClick={() =>
                            navigate(`/admin/booking-detail/${booking.id}`)
                        }
                    >
                        View
                    </button>

                </td>

            </tr>

        ))

    ) : (

        <tr>

            <td
                colSpan="7"
                style={{ textAlign: "center" }}
            >
                No bookings found
            </td>

        </tr>

    )

}

</tbody>

    </table>

</div>

</div>




</>
  )
}

export default ManageBookings
