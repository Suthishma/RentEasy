import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import   '../assets/style/view_details.css'
import axios from "axios";
import { useNavigate } from "react-router-dom";


function OwnerPropertyDetails() {

    const { id } = useParams();

    const [data, setData] = useState(null);
    const [lightboxOpen, setLightboxOpen] = useState(false);
    const [selectedImage, setSelectedImage] = useState("");
    const navigate = useNavigate();

    useEffect(() => {
        fetchProperty();
    }, []);

    const fetchProperty = async () => {

        const res = await axios.get(
            `http://127.0.0.1:8001/api/owner/property/${id}/`,
            {
                withCredentials: true,
            }
        );

        setData(res.data);
    };


    const openLightbox = (image) => {
    setSelectedImage(image);
    setLightboxOpen(true);
    };

    const closeLightbox = () => {
        setLightboxOpen(false);
    };

    if (!data)
        return <h3>Loading...</h3>;

    const property = data.property;

    return (
        <>
    <div className="topbar">

        <div className="topbar-left">

            <button
                className="topbar-back"
                onClick={() => window.history.back()}
            >
                <i className="fa-solid fa-arrow-left"></i>
            </button>

            <div>
                <p className="topbar-label">
                    PROPERTY MANAGEMENT
                </p>

                <h3>
                    Property Details
                </h3>

            </div>

        </div>

    </div>


    <div className="vpd" style={{ padding: "28px 32px 60px" }}>

    <div className="vpd-title-row">

        <div>

            <h1>{property.title}</h1>

            <div className="vpd-meta">

                <span>
                    <i className="fa-solid fa-location-dot"></i>
                    {property.location}
                </span>

                <span>
                    <i className="fa-solid fa-map"></i>
                    {property.district}
                </span>

            </div>

        </div>

        <div className="vpd-title-actions">

            <p
                className={`vpd-status
                ${property.status === "approved" ? "is-approved" : ""}
                ${property.status === "pending" ? "is-pending" : ""}
                ${property.status === "rejected" ? "is-rejected" : ""}
                ${property.status === "cancelled" ? "is-cancelled" : ""}
                `}
            >

                <i className="fa-solid fa-circle"></i>

                {property.status}

            </p>
            <button
                className="vpd-edit-btn"
                onClick={() => navigate(`/owner/edit-property/${property.id}`)}
            >
                <i className="fa-solid fa-pen"></i>
                Edit Property
            </button>
         

        </div>

    </div>

    {property.image ? (

<div className="vpd-hero">

    <span className="vpd-hero-tag">
        Cover Image
    </span>

    <img
        src={property.image}
        alt={property.title}
        onClick={() => openLightbox(property.image)}
        style={{ cursor: "pointer" }}
    />

    <div className="vpd-hero-price">

        <span className="amt">
            ₹{property.price}
        </span>

        <span className="per">
            / month
        </span>

    </div>

</div>

) : (

<div className="vpd-no-cover">
    No cover image uploaded
</div>

)}


<div className="vpd-gallery-label">
    Gallery Images
</div>

<div className="vpd-gallery">

    {data.gallery_images.length > 0 ? (

        data.gallery_images.map((img) => (

            <img
                key={img.id}
                src={img.image}
                alt=""
                onClick={() => openLightbox(img.image)}
                style={{ cursor: "pointer" }}
            />

        ))

    ) : (

        <p className="vpd-gallery-empty">
            No gallery images available.
        </p>

    )}

</div>





<div className="vpd-section">

    <h2>Reviews</h2>

    {data.reviews.length > 0 ? (

        data.reviews.map((review) => (

            <div
                key={review.id}
                className="review-box"
            >

                <strong>
                    {review.tenant_name}
                </strong>

                <div>
                    ⭐ {review.rating}/5
                </div>

                <p>
                    {review.comment}
                </p>

                {review.owner_reply && (

                    <div className="alert alert-info mt-2">

                        <strong>Your Reply:</strong>

                        <br />

                        {review.owner_reply}

                    </div>

                )}

            </div>

        ))

    ) : (

        <p>No reviews yet.</p>

    )}

</div>



<div className="vpd-specs">

    <div className="vpd-spec">
        <i className="fa-solid fa-bed"></i>
        <div className="val">{property.bedrooms}</div>
        <div className="lbl">Bedrooms</div>
    </div>

    <div className="vpd-spec">
        <i className="fa-solid fa-bath"></i>
        <div className="val">{property.bath}</div>
        <div className="lbl">Bathrooms</div>
    </div>

    <div className="vpd-spec">
        <i className="fa-solid fa-vector-square"></i>
        <div className="val">{property.area}</div>
        <div className="lbl">Sqft Area</div>
    </div>

    <div className="vpd-spec">
        <i className="fa-solid fa-users"></i>
        <div className="val">{property.guests}</div>
        <div className="lbl">Max Guests</div>
    </div>

</div>







<div className="vpd-layout">

    {/* Main Column */}
    <div className="vpd-main">

        <div className="vpd-section">

    <h2>About this home</h2>

    <p className="vpd-description">
        {property.description}
    </p>
</div>

    <div className="vpd-section">

    <h2>Additional Details</h2>

    <div className="vpd-details-grid">

        <div className="vpd-detail-item">
            <div className="k">Property Type</div>
            <div className="v">{property.property_type}</div>
        </div>

        <div className="vpd-detail-item">
            <div className="k">BHK</div>
            <div className="v">{property.bhk}</div>
        </div>

        <div className="vpd-detail-item">
            <div className="k">Security Deposit</div>
            <div className="v">₹{property.security_deposit}</div>
        </div>

        <div className="vpd-detail-item">
            <div className="k">Availability</div>
            <div className="v">{property.availability}</div>
        </div>

        <div className="vpd-detail-item full">
            <div className="k">Address</div>
            <div className="v">{property.address}</div>
        </div>

    </div>

</div>


<div className="vpd-section">

    <h2>Features</h2>

    <ul className="vpd-chip-list">

        {property.furnished && <li>Furnished</li>}
        {property.parking && <li>Parking</li>}
        {property.wifi && <li>WiFi</li>}
        {property.balcony && <li>Balcony</li>}
        {property.ac && <li>Air Conditioning</li>}
        {property.lift && <li>Lift</li>}
        {property.pet_friendly && <li>Pet Friendly</li>}
        {property.power_backup && <li>Power Backup</li>}

    </ul>

</div>


<div className="vpd-section">

    <h2>Amenities</h2>

    <ul className="vpd-chip-list amenities">

        {data.amenities.length > 0 ? (

            data.amenities.map((amenity, index) => (

                <li key={index}>
                    {amenity}
                </li>

            ))

        ) : (

            <li
                className="vpd-empty-note"
                style={{
                    background: "none",
                    border: "none",
                    padding: 0,
                }}
            >
                No amenities added
            </li>

        )}

    </ul>

</div>


<div className="vpd-section">

    <h2>Location</h2>

    <iframe
        width="100%"
        height="350"
        style={{
            border: 0,
            borderRadius: "12px",
        }}
        loading="lazy"
        src={`https://maps.google.com/maps?q=${property.location}&output=embed`}
        title="Property Location"
    ></iframe>

</div>



    </div>

    {/* Right Sidebar */}
    {/* Right Sidebar */}
<aside className="vpd-aside">

    <div className="vpd-card vpd-price-card">

        <h3>Monthly Rent</h3>

        <span className="amt">
            ₹{property.price}
        </span>

        <span className="per">
            / month
        </span>

        <div className="vpd-field">

            <label>Available From</label>

            <input
                type="date"
                className="input"
                value={property.available_from}
                readOnly
            />

        </div>

    </div>

    <div className="vpd-card">

        <h3>Listing Contact</h3>

        <div className="vpd-contact-row">

            <i className="fa-solid fa-user"></i>

            <div>

                <div className="k">Name</div>

                <div className="v">
                    {property.contact_name}
                </div>

            </div>

        </div>

        <div className="vpd-contact-row">

            <i className="fa-solid fa-phone"></i>

            <div>

                <div className="k">Phone</div>

                <div className="v">
                    {property.contact_phone}
                </div>

            </div>

        </div>

    </div>

</aside>

</div>


</div>

<div
    className={`vpd-lightbox ${lightboxOpen ? "is-open" : ""}`}
    onClick={closeLightbox}
>

    <img
        src={selectedImage}
        alt=""
    />

</div>
</>

    );
}

export default OwnerPropertyDetails;