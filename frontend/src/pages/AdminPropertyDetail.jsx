import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getPropertyDetail, updatePropertyStatus } from "../api/adminApi";
import "../assets/style/admin_property_detail.css";
import { Link } from "react-router-dom";

function AdminPropertyDetail() {

    const { id } = useParams();

    const [property, setProperty] = useState(null);

    const [selectedImage, setSelectedImage] = useState("");

    useEffect(() => {
        loadProperty();
    }, []);

    const loadProperty = async () => {

        try {

            const res = await getPropertyDetail(id);

            setProperty(res.data);

            if (res.data.cover_image) {
                setSelectedImage(
                    `http://127.0.0.1:8001${res.data.cover_image}`
                );
            }

        } catch (err) {

            console.log(err);

        }

    };


const handleStatus = async (status) => {

    const confirmed = window.confirm(
        `Are you sure you want to ${status} this property?`
    );

    if (!confirmed) return;

    try {

        await updatePropertyStatus(id, status);

        await loadProperty();

        alert(`Property ${status} successfully.`);

    } catch (err) {

        console.log(err);

        alert("Unable to update property status.");

    }

};
    if (!property) return <h3>Loading...</h3>;
    

    return (

<div className="admin-property-details review-container">

    <div className="property-main-card">

        <div className="gallery-showcase-panel">

            <div className="main-viewport">

                {selectedImage ? (

                    <img
                        id="primary-viewscreen"
                        src={selectedImage}
                        alt="Primary View"
                    />

                ) : (

                    <div className="no-image-placeholder">
                        📷 No evaluation imagery uploaded for this asset profile.
                    </div>

                )}

            </div>

            <div className="gallery-tray-grid">

                {property.cover_image && (

                    <div
                        className={`thumb-container ${
                            selectedImage === `http://127.0.0.1:8001${property.cover_image}`
                                ? "active-thumb"
                                : ""
                        }`}
                        onClick={() =>
                            setSelectedImage(
                                `http://127.0.0.1:8001${property.cover_image}`
                            )
                        }
                    >

                        <img
                            src={`http://127.0.0.1:8001${property.cover_image}`}
                            alt="Main Preview"
                        />

                    </div>

                )}

                {property.gallery
                    .filter(img => img !== property.cover_image)
                    .map((img, index) => (

                    <div
                        key={index}
                        className={`thumb-container ${
                            selectedImage === `http://127.0.0.1:8001${img}`
                                ? "active-thumb"
                                : ""
                        }`}
                        onClick={() =>
                            setSelectedImage(
                                `http://127.0.0.1:8001${img}`
                            )
                        }
                    >

                        <img
                            src={`http://127.0.0.1:8001${img}`}
                            alt="Gallery"
                        />

                    </div>

                ))}

            </div>

        </div>


        <div className="hero-heading-block">

    <div>

        <h2>{property.title}</h2>

        <span
            style={{
                color: "#64748b",
                fontSize: "0.9rem",
                fontWeight: "500",
            }}
        >
            📍 {property.location}, {property.district}
        </span>

    </div>

    <div className="valuation-badge">

        ₹{property.price}

        <span
            style={{
                fontSize: "0.8rem",
                fontWeight: "500",
                color: "#047857",
            }}
        >
            /mo
        </span>

    </div>

</div>



     <div className="workspace-section">

    <h4>Physical Parameters</h4>

    <div className="specs-pill-wrapper">

        <div className="spec-metric-card">
            <label>Layout Setup</label>
            <span>{property.bhk || "--"} BHK</span>
        </div>

        <div className="spec-metric-card">
            <label>Bedrooms</label>
            <span>{property.bedrooms || 0} Bed</span>
        </div>

        <div className="spec-metric-card">
            <label>Bathrooms</label>
            <span>{property.bath || 0} Bath</span>
        </div>

        <div className="spec-metric-card">
            <label>Dimension Footprint</label>
            <span>{property.area || 0} sq.ft</span>
        </div>

        <div className="spec-metric-card">
            <label>Max Occupancy</label>
            <span>{property.guests || 0} Guests</span>
        </div>

    </div>

</div>


<div className="workspace-section">

    <h4>Marketing & Editorial Narrative</h4>

    <p
        style={{
            color: "#475569",
            lineHeight: "1.6",
            fontSize: "0.95rem",
            whiteSpace: "pre-line",
        }}
    >
        {property.description}
    </p>

</div>



<div className="split-meta-grid workspace-section">

    {/* LEFT COLUMN */}

    <div>

        <h4>Location Blueprint</h4>

        <div className="info-data-card">

            <div className="data-field-row">
                <label>District Province</label>
                <span>{property.district}</span>
            </div>

            <div className="data-field-row">
                <label>Full Verified Registry Address</label>
                <span>{property.address}</span>
            </div>

            <div className="data-field-row">
                <label>Neighborhood / Area Location</label>
                <span>{property.location}</span>
            </div>

        </div>

    </div>

    {/* RIGHT COLUMN */}

    <div>

        <h4>Ownership & Communication Data</h4>

        <div className="info-data-card">

            <div className="data-field-row">
                <label>Account Owner Profile</label>
                <span>{property.owner}</span>
            </div>

            <div className="data-field-row">
                <label>Designated Point of Contact</label>
                <span>{property.contact_name}</span>
            </div>

            <div className="data-field-row">
                <label>Secure Telephone Connection Line</label>

                <span
                    style={{
                        fontFamily: "monospace",
                        fontSize: "1rem",
                    }}
                >
                    {property.contact_phone}
                </span>

            </div>

        </div>

    </div>

</div>



<div className="workspace-section">

    <h4>Infrastructure Options & Amenities</h4>

    <div className="feature-chip-cloud">

        {property.furnished && (
            <span className="feature-chip">
                ✨ Fully Furnished
            </span>
        )}

        {property.parking && (
            <span className="feature-chip">
                🚗 Allocated Parking Slot
            </span>
        )}

        {property.wifi && (
            <span className="feature-chip">
                🌐 Wi-Fi Connectivity
            </span>
        )}

        {property.ac && (
            <span className="feature-chip">
                ❄️ Air Conditioning
            </span>
        )}

        {property.lift && (
            <span className="feature-chip">
                🛗 Elevator / Lift Access
            </span>
        )}

        {property.balcony && (
            <span className="feature-chip">
                🌅 Extended Balcony View
            </span>
        )}

        {property.pet_friendly && (
            <span className="feature-chip">
                🐾 Pet Friendly Environment
            </span>
        )}

        {property.power_backup && (
            <span className="feature-chip">
                ⚡ Integrated Power Backup
            </span>
        )}

        {/* Amenities from ManyToMany field */}

        {property.amenities &&
            property.amenities.map((item, index) => (

                <span
                    key={index}
                    className="feature-chip"
                >
                    ✔ {item}
                </span>

            ))
        }

    </div>

</div>

    </div>


<aside className="decision-box">

    <div className="decision-status-row">

        <span
            style={{
                fontSize: "0.85rem",
                fontWeight: "600",
                color: "#64748b",
            }}
        >
            Current Status Flag:
        </span>

        
            <span className={`status-badge ${property.status}`}>
                {property.status_display}
            </span>
        

    </div>

    <div className="decision-actions-form">

        <button
            className="btn-decision btn-approve"
            disabled={property.status === "approved"}
            onClick={() => handleStatus("approved")}
        >
            ✓ Approve Listing Profile
        </button>

        <button
            className="btn-decision btn-reject"
            disabled={property.status === "rejected"}
            onClick={() => handleStatus("rejected")}
        >
            ✗ Reject Asset Profile
        </button>

    </div>

    <Link
    to="/admin/properties"
    className="btn-back"
>
    ← Cancel & Return to Dashboard Queue
</Link>

</aside>

</div>

);

}

export default AdminPropertyDetail;