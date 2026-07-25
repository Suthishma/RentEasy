import React from "react";

const SuccessModal = ({ show, onClose }) => {

    if (!show) return null;

    return (

        <div
            className="booking-success-overlay"
            onClick={onClose}
        >

            <div
                className="booking-success-wrapper"
                onClick={(e) => e.stopPropagation()}
            >

                <div className="booking-success-content">

                    <div className="booking-success-body">

                        <div className="booking-success-check">
                            ✓
                        </div>

                        <h3 className="booking-success-title">
                            Booking Successful!
                        </h3>

                        <p className="booking-success-text">
                            Your booking request has been submitted successfully.
                        </p>

                        <button
                            className="booking-success-btn"
                            onClick={onClose}
                        >
                            Done
                        </button>

                    </div>

                </div>

            </div>

        </div>

    );

};

export default SuccessModal;