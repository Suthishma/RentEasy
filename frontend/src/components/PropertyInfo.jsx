import React from 'react'

const PropertyInfo = ({ property }) => {

  const availabilityText = {
    available: "Available",
    booked: "Booked",
    rented: "Rented",
    maintenance: "Under Maintenance",
};

const availabilityClass = {
    available: "green",
    booked: "red",
    rented: "red",
    maintenance: "orange",
};

  return (
    <div className="mt-4 view-property-details">

      <span
        className="badge-pill"
        id="property-type"
      >
        {property.property_type}
      </span>

      {/* <span className="badge-pill orange ms-2">
          {availabilityText[property.availability]}
      </span> */}

      <span
          className={`badge-pill ${availabilityClass[property.availability]}`}
      >
          {availabilityText[property.availability]}
      </span>

      {property.availability === "maintenance" && (

    
    
    <div className="maintenance-message">

        <strong>
            Property Under Maintenance
        </strong>

        <p>
            This property is temporarily unavailable due to maintenance.
            Please check again later.
        </p>

    </div>

)}




      <h1
        className="prop-title mt-3"
        id="property-title"
      >
        {property.title}
      </h1>

      <p className="prop-loc">

        <i className="fa fa-location-dot"></i>

        <span id="property-location">
          {property.location}
        </span>

      </p>

      <div className="star-row">

        <span className="stars">
          ⭐ {property.avg_rating}/5
        </span>

        <span
          className="rating-count"
          id="property-review-count"
        >
          ({property.review_count} Reviews)
        </span>

      </div>

      <div className="d-flex gap-3 flex-wrap mt-3">

        <span className="chip">
          {property.bhk} BHK
        </span>

        <span className="chip">
          {property.bath} Bath
        </span>

        <span className="chip">
          {property.area} sq.ft
        </span>

      </div>

      <div className="view-property-price prop-price mt-3">

        ₹{property.price}

        <small>/month</small>

      </div>

    </div>
  );
};

export default PropertyInfo;
