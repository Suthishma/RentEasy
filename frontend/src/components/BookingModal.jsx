import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";

const BookingModal = ({ show, onClose, onSubmit, property, user }) => {
  const [bookingData, setBookingData] = useState({
    move_in_date: "",
    duration: "",
    payment_method: "UPI",
  });
//   const navigate = useNavigate();

// const handleBooking = async () => {
//   const res = await fetch(
//     `http://localhost:8001/booking/${property.id}/`,
//     {
//       method: "POST",
//       headers: {
//         "Content-Type": "application/json",
//       },
//       credentials: "include",
//       body: JSON.stringify(bookingData),
//     }
//   );

//   const data = await res.json();

//   if (res.ok) {
//     alert("Booking successful");
//     onClose(); // close modal
//     navigate("/tenant-dashboard");
//   } else {
//     alert(data.message || "Booking failed");
//   }
// };


    if (!show) return null;
    // console.log("BookingModal user:", user);

   return (
    <>
        <div
            className="booking-modal-overlay"
            onClick={onClose}
        >
            <div
                className="booking-modal-wrapper"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="booking-modal-content">

                    {/* HEADER */}

                    <div className="booking-modal-header">

                        <h4 className="fw-bold m-0">
                            Complete Your Booking
                        </h4>

                        <button
                            type="button"
                            className="btn-close"
                            onClick={onClose}
                        ></button>

                    </div>

                    {/* BODY */}

                    <div className="booking-modal-body">

                        <form>

                            <div className="row">

                                <div className="mb-3">

                                    <label>Tenant Name</label>

                                    <input
                                        type="text"
                                        className="form-control"
                                        readOnly
                                        value={user?.full_name || ""}
                                    />

                                </div>

                                <div className="mb-3">

                                    <label>Phone</label>

                                    <input
                                        type="text"
                                        className="form-control"
                                        readOnly
                                        value={user?.phone || ""}
                                    />

                                </div>

                                <div className="mb-3">

                                    <label>Email</label>

                                    <input
                                        type="email"
                                        className="form-control"
                                        readOnly
                                        value={user?.email || ""}
                                    />

                                </div>

                            </div>

                            <div className="row">

                                <div className="col-md-6 mb-3">

                                    <label className="form-label">
                                        Move-in Date
                                    </label>

                                    <input
                                        type="date"
                                        className="form-control"
                                        value={bookingData.move_in_date}
                                        onChange={(e) =>
                                            setBookingData({
                                                ...bookingData,
                                                move_in_date: e.target.value,
                                            })
                                        }
                                    />

                                </div>

                                <div className="col-md-6 mb-3">

                                    <label className="form-label">
                                        Duration (Months)
                                    </label>

                                    <input
                                        type="number"
                                        className="form-control"
                                        min="1"
                                        max="36"
                                        value={bookingData.duration}
                                        onChange={(e) =>
                                            setBookingData({
                                                ...bookingData,
                                                duration: e.target.value,
                                            })
                                        }
                                    />

                                </div>

                            </div>

                            <div className="mb-3">

                                <label className="form-label">
                                    Payment Method
                                </label>

                                <select
                                    className="form-select"
                                    value={bookingData.payment_method}
                                    onChange={(e) =>
                                        setBookingData({
                                            ...bookingData,
                                            payment_method: e.target.value,
                                        })
                                    }
                                >
                                    <option>UPI</option>
                                    <option>Credit Card</option>
                                    <option>Debit Card</option>
                                    <option>Net Banking</option>
                                </select>

                            </div>

                            <div className="booking-summary p-4 rounded-4 mt-4">

                                <h5 className="fw-bold mb-3">
                                    Booking Summary
                                </h5>

                                <div className="d-flex justify-content-between mb-2">
                                    <span>Monthly Rent</span>
                                    <span>₹{property.price}</span>
                                </div>

                                <div className="d-flex justify-content-between mb-2">
                                    <span>💰 Security Deposit</span>
                                    <strong>₹{property.security_deposit}</strong>
                                </div>

                                <hr />

                                <div className="d-flex justify-content-between fw-bold fs-5">
                                    <span>Total Amount</span>

                                    <span>
                                        ₹
                                        {Number(property.price) +
                                            Number(property.security_deposit)}
                                    </span>

                                </div>

                            </div>

                            <button
                                type="button"
                                className="booking-confirm-btn"
                                onClick={() => onSubmit(bookingData)}
                            >
                                Confirm Booking
                            </button>

                        </form>

                    </div>

                </div>
            </div>
        </div>
    </>
);

};

export default BookingModal;