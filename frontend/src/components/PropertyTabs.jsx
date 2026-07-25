import { useState } from "react";

const PropertyTabs = ({ property }) => {

  const [activeTab, setActiveTab] = useState("overview");

  return (
    <>

      {/* TABS */}

      <div className="detail-tab mt-5">

        <button
          className={`tab-btn ${activeTab === "overview" ? "active" : ""}`}
          onClick={() => setActiveTab("overview")}
        >
          Overview
        </button>

        <button
          className={`tab-btn ${activeTab === "amenities" ? "active" : ""}`}
          onClick={() => setActiveTab("amenities")}
        >
          Amenities
        </button>

        <button
          className={`tab-btn ${activeTab === "reviews" ? "active" : ""}`}
          onClick={() => setActiveTab("reviews")}
        >
          Reviews
        </button>

      </div>

      {/* OVERVIEW */}

      {activeTab === "overview" && (
  <div className="tab-content active">

    <div className="highlight-box">

      <h5 className="fw-bold mb-3">
        Property Description
      </h5>

      <p className="desc-text" id="property-description">
        {property.description}
      </p>

    </div>

    {/* Property Specifications */}

    <div className="highlight-box mt-4">

      <h5 className="fw-bold mb-3">
        Property Specifications
      </h5>

      <div className="row">

        <div className="col-md-6">

          <p>
            <strong>BHK:</strong> {property.bhk}
          </p>

          <p>
            <strong>Bathrooms:</strong> {property.bath}
          </p>

          <p>
            <strong>Area:</strong> {property.area} sq.ft
          </p>

        </div>

        <div className="col-md-6">

          <p>
            <strong>Property Type:</strong> {property.property_type}
          </p>

          <p>
            <strong>District:</strong> {property.district}
          </p>

          <p>
            <strong>Address:</strong> {property.address}
          </p>

        </div>

      </div>

    </div>

    {/* Features */}

    <div className="highlight-box mt-4">

      <h5 className="fw-bold mb-3">
        Features
      </h5>

      <div className="row">

        {property.furnished && (
          <div className="col-md-4">
            ✔ Furnished
          </div>
        )}

        {property.parking && (
          <div className="col-md-4">
            ✔ Parking
          </div>
        )}

        {property.wifi && (
          <div className="col-md-4">
            ✔ WiFi
          </div>
        )}

        {property.balcony && (
          <div className="col-md-4">
            ✔ Balcony
          </div>
        )}

        {property.ac && (
          <div className="col-md-4">
            ✔ Air Conditioning
          </div>
        )}

        {property.lift && (
          <div className="col-md-4">
            ✔ Lift
          </div>
        )}

        {property.pet_friendly && (
          <div className="col-md-4">
            ✔ Pet Friendly
          </div>
        )}

        {property.power_backup && (
          <div className="col-md-4">
            ✔ Power Backup
          </div>
        )}

      </div>

    </div>

    {/* Owner Details */}

    <div className="highlight-box mt-4">

      <h5 className="fw-bold mb-3">
        Owner Details
      </h5>

      <p>
        <strong>Name:</strong> {property.contact_name}
      </p>

      <p>
        <strong>Phone:</strong> {property.contact_phone}
      </p>

    </div>

  </div>
)}

      {/* AMENITIES */}

      {activeTab === "amenities" && (

        <div
          className="tab-content active"
          id="amenities"
        >

          <h5 className="fw-bold mb-3">
            Amenities
          </h5>

          <div className="amenity-grid">

            {property.amenities.length === 0 ? (

              <p>No amenities available.</p>

            ) : (

              property.amenities.map((amenity) => (

                <div
                  key={amenity.id}
                  className="amenity-card"
                >

                  <div className="label">
                    {amenity.name}
                  </div>

                </div>

              ))

            )}

          </div>

        </div>

      )}

      {/* REVIEWS */}

      {activeTab === "reviews" && (

        <div
          className="tab-content active"
          id="reviews"
        >

          <h5 className="fw-bold mb-3">
            Reviews
          </h5>

          <div id="reviews-container">

            {property.reviews.length === 0 ? (

              <p>No reviews yet.</p>

            ) : (

              property.reviews.map((review) => (

                <div
                  key={review.id}
                  className="review-card"
                >

                  <div className="review-name">
                      {review.username.split("@")[0]}

                  </div>

                  <div>
                    ⭐ {review.rating}/5
                  </div>
                  <div className="review-date">
                    <span>📅</span>    
                    {new Date(review.created_at).toLocaleDateString("en-IN", {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                    })}
                </div>

                  <div>
                    {review.comment}
                  </div>


                  {review.images.length > 0 && (

    <div className="d-flex flex-wrap gap-2 mt-3">

        {review.images.map((image) => (

            <img
                key={image.id}
                src={`http://127.0.0.1:8001${image.image}`}
                alt="Review"
                style={{
                    width: "120px",
                    height: "90px",
                    objectFit: "cover",
                    borderRadius: "8px",
                }}
            />

        ))}

    </div>

)}


                  {review.owner_reply && (

                    <div className="alert alert-info mt-2">

                      <strong>Owner Reply:</strong>

                      {" "}

                      {review.owner_reply}

                    </div>

                  )}

                </div>

              ))

            )}

          </div>

        </div>

      )}

    </>
  );
};

export default PropertyTabs;
