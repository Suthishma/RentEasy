import React from 'react'
import { addToWishlist, removeFromWishlist } from "../api/wishlistApi";

const BookingCard = ({ property,user,onBook,onWishlist }) => {
  if (!property) return null;

  console.log("Availability:", property.availability);
console.log("Already booked:", property.already_booked);

  return (
    <div className="booking-card">

      <h5>
        Quick Booking
      </h5>

      <div className="bc-price">
        ₹
        <span id="side-price">
          {property.price}
        </span>

        <small>/month</small>
      </div>

      <div className="divider"></div>

      <div className="quick-info-box">

        <div className="info-row">
          <span>🏠 Property Type</span>
          <strong id="side-type">
            {property.property_type}
          </strong>
        </div>

        <div className="info-row">
          <span>📍 Location</span>
          <strong id="side-location">
            {property.location}
          </strong>
        </div>

        <div className="info-row">
          <span>💰 Deposit</span>
          <strong>
            ₹{property.security_deposit}
          </strong>
        </div>

        <div className="info-row">
          <span>🛏 Configuration</span>
          <strong id="side-bhk">
            {property.bhk} 
          </strong>
        </div>

        <div className="info-row">
          <span>📅 Available From</span>
          <strong>
            {property.available_from || "Immediately"}
          </strong>
        </div>

      </div>

{property.availability === "maintenance" ? (

    <button
        className="btn-book-now"
        disabled
    >
        Under Maintenance
    </button>

) : property.availability === "booked" ? (

    <button
        className="btn-book-now"
        disabled
    >
        Property Already Booked
    </button>

) : (

    <button
        className="btn-book-now"
        disabled={property.already_booked}
        onClick={() => {

            if (!user?.authenticated) {

                window.location.href =
                    `/login?next=${encodeURIComponent(`/property/${property.id}`)}`;

                return;
            }

            onBook();

        }}
    >
        {property.already_booked
            ? "Already Booked"
            : "Proceed to Booking"}
    </button>

)}

{property.availability === "maintenance" && (

    <div className="maintenance-message mt-3">

        <strong>Property Under Maintenance</strong>

        <p>
            This property is temporarily unavailable for booking.
            Please check back later.
        </p>

    </div>

)}

{(  property.availability === "booked" ||
    property.availability === "rented"

)&& (

    <div className="maintenance-message mt-3">

        <strong>Currently Occupied</strong>

        <p>
            This property is already occupied and cannot be booked at the moment.
        </p>

    </div>

)}

      <button
        className="btn-wishlist"
        type="button"
        onClick={onWishlist}
    >
        {property.is_in_wishlist
            ? "Remove from Wishlist"
            : "Save to Wishlist"}
    </button>

    
    </div>
  );
};

export default BookingCard;
