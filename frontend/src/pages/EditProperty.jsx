import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate,useParams } from "react-router-dom";
import   "../assets/style/view_details.css"; // reuse same css


function EditProperty() {

    const [successMsg, setSuccessMsg] = useState("");
    const navigate = useNavigate();
    const { id } = useParams();

    const [amenities, setAmenities] = useState([]);
    const [images, setImages] = useState([]);
    const [selectedAmenities, setSelectedAmenities] = useState([]);
    const [previewImages, setPreviewImages] = useState([]);
    const [existingImages, setExistingImages] = useState([]);

    const [form, setForm] = useState({
    propertyName: "",
    propertyLocation: "",
    propertyDistrict: "",
    propertyAddress: "",
    propertyPrice: "",
    securityDeposit: "",
    propertyType: "Apartment",
    propertyStatus: "Available",
    availableFrom: "",
    propertyBhk: "2BHK",
    propertyBath: "",
    propertyArea: "",
    propertyGuests: "",
    propertyBedrooms: "",
    propertyDescription: "",
    contactName: "",
    contactPhone: "",

    furnished: false,
    parking: false,
    wifi: false,
    balcony: false,
    ac: false,
    lift: false,
    pet_friendly: false,
    power_backup: false,
});


useEffect(() => {

    fetchAmenities();
    fetchCSRF();
    fetchProperty();

}, []);



const fetchCSRF = async () => {
    const res = await axios.get("http://127.0.0.1:8001/api/csrf/", {
        withCredentials: true
    });

    axios.defaults.headers.common["X-CSRFToken"] = res.data.csrfToken;
};



const fetchAmenities = async () => {

    try {

        const res = await axios.get(
            "http://127.0.0.1:8001/api/amenities/"
        );

        setAmenities(res.data);

    }

    catch (error) {

        console.log(error);

    }

};


const fetchProperty = async () => {
    try {
        const res = await axios.get(
            `http://127.0.0.1:8001/api/owner/edit-property/${id}/`,
            {
                withCredentials: true,
            }
        );

        console.log(res.data);
        
        setForm({
        propertyName: res.data.propertyName || "",
        propertyLocation: res.data.propertyLocation || "",
        propertyDistrict: res.data.propertyDistrict || "",
        propertyAddress: res.data.propertyAddress || "",
        propertyPrice: res.data.propertyPrice || "",
        securityDeposit: res.data.securityDeposit || "",
        propertyType: res.data.propertyType || "Apartment",
        propertyStatus: res.data.propertyStatus || "Available",
        availableFrom: res.data.availableFrom || "",
        propertyBhk: res.data.propertyBhk || "2BHK",
        propertyBath: res.data.propertyBath || "",
        propertyArea: res.data.propertyArea || "",
        propertyGuests: res.data.propertyGuests || "",
        propertyBedrooms: res.data.propertyBedrooms || "",
        propertyDescription: res.data.propertyDescription || "",
        contactName: res.data.contactName || "",
        contactPhone: res.data.contactPhone || "",

        furnished: res.data.furnished,
        parking: res.data.parking,
        wifi: res.data.wifi,
        balcony: res.data.balcony,
        ac: res.data.ac,
        lift: res.data.lift,
        pet_friendly: res.data.pet_friendly,
        power_backup: res.data.power_backup,
});

setSelectedAmenities(res.data.amenities || []);
setExistingImages(res.data.images || []);


    } catch (err) {
        console.log(err);
    }
};




const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setForm({
        ...form,
        [name]: type === "checkbox" ? checked : value,
    });
};



const handleImages = (e) => {
    const files = Array.from(e.target.files);

    setImages(files);

    const previews = files.map((file) => URL.createObjectURL(file));
    setPreviewImages(previews);
};
    



const handleAmenityChange = (e) => {
    const value = Number(e.target.value);

    setSelectedAmenities((prev) =>
        e.target.checked
            ? [...prev, value]
            : prev.filter((id) => id !== value)
    );
};



const deleteImage = async (imageId) => {

    await axios.delete(
        `http://127.0.0.1:8001/api/owner/delete-property-image/${imageId}/`,
        {
            withCredentials: true,
        }
    );

    setExistingImages(prev =>
        prev.filter(img => img.id !== imageId)
    );
};





const makeCover = async (imageId) => {

    await axios.put(
        `http://127.0.0.1:8001/api/owner/property/${id}/cover/${imageId}/`,
        {},
        {
            withCredentials: true,
        }
    );

    setExistingImages(prev =>
        prev.map(img => ({
            ...img,
            is_cover: img.id === imageId
        }))
    );
};








const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    selectedAmenities.forEach((id) => {
    formData.append("amenities", id);
});

    Object.keys(form).forEach((key) => {
        formData.append(key, form[key]);
    });

    images.forEach((img) => {
        formData.append("images", img);
    });

    try {
        const res = await axios.put(
    `http://127.0.0.1:8001/api/owner/edit-property/${id}/`,
    formData,
    {
        withCredentials: true,
        headers: {
            "Content-Type": "multipart/form-data",
        },
    }
);

         // ✅ show success message from backend
            setSuccessMsg(res.data.message || "Property added successfully");

            // ✅ clear message after 3 seconds
            setTimeout(() => {
                setSuccessMsg("");
                navigate("/owner-dashboard"); // move after message disappears
            }, 3000);
    } catch (err) {
        console.log(err);
    }
};






    return (
        <div className="add-property-page">
            {/* TOPBAR */}
            <div className="topbar">
                    <div className="topbar-left">

                        <button
                            className="topbar-back"
                            onClick={() => navigate(-1)}
                        >
                            <i className="fa-solid fa-arrow-left"></i>
                        </button>

                        <div>
                            <p className="topbar-label">PROPERTY MANAGEMENT</p>
                            <h3>Edit Property</h3>
                        </div>

                    </div>

                    <div className="topbar-step">Step 1 of 1</div>
                </div>
                    {successMsg && (
                        <div className="success-message">
                            {successMsg}
                        </div>
                    )}

                <div className="form-wrapper form-wrapper--single">
                

                    <form className="premium-form" onSubmit={handleSubmit}>

    {/* 01 BASIC INFO */}

    <div className="form-section">

        <div className="section-label">
            <span className="section-num">01</span>
            Basic Information
        </div>

        <div className="form-grid">

            <div className="field">

                <label>
                    <i className="fa-solid fa-building"></i>
                    Property Name *
                </label>

                <input
                    type="text"
                    name="propertyName"
                    className="input"
                    placeholder="e.g. Sea View Apartment"
                    value={form.propertyName}
                    onChange={handleChange}
                    required
                />

            </div>

            <div className="field">

                <label>
                    <i className="fa-solid fa-location-dot"></i>
                    Location *
                </label>

                <input
                    type="text"
                    name="propertyLocation"
                    className="input"
                    placeholder="e.g. Kochi, Kerala"
                    value={form.propertyLocation}
                    onChange={handleChange}
                    required
                />

            </div>

            <div className="field">

                <label>
                    District *
                </label>

                <input
                    type="text"
                    name="propertyDistrict"
                    className="input"
                    value={form.propertyDistrict}
                    onChange={handleChange}
                    required
                />

            </div>

            <div className="field">

                <label>
                    Full Address *
                </label>

                <textarea
                    name="propertyAddress"
                    className="textarea"
                    rows="3"
                    value={form.propertyAddress}
                    onChange={handleChange}
                    required
                ></textarea>

            </div>

        </div>

    </div>
    






    <div className="form-section">

        <div className="section-label">
            <span className="section-num">02</span>
            Property Details
        </div>

        <div className="form-grid">

            <div className="field">

                <label>
                    <i className="fa-solid fa-home"></i>
                    Property Type
                </label>

                <select
            name="propertyType"
            className="input"
            value={form.propertyType}
            onChange={handleChange}
        >

            <option value="Apartment">Apartment</option>
            <option value="Villa">Villa</option>
            <option value="House">House</option>
            <option value="Studio">Studio</option>
            <option value="Cottage">Cottage</option>
            <option value="Homestay">Homestay</option>

        </select>

    </div>


    <div className="field">
    <label>
        <i className="fa-solid fa-indian-rupee-sign"></i>
        Price / Month *
    </label>

    <input
        type="number"
        name="propertyPrice"
        className="input"
        placeholder="e.g. 15000"
        value={form.propertyPrice}
        onChange={handleChange}
        required
    />
</div>
<div className="field">
    <label>Security Deposit (₹)</label>

    <input
        type="number"
        name="securityDeposit"
        className="input"
        placeholder="e.g. 10000"
        value={form.securityDeposit}
        onChange={handleChange}
    />
</div>

    <div className="field">

        <label>
            <i className="fa-solid fa-circle-dot"></i>
            Availability Status
        </label>

        <select
            name="propertyStatus"
            className="input"
            value={form.propertyStatus}
            onChange={handleChange}
        >

            <option value="Available">Available</option>
            {/* <option value="Booked">Booked</option> */}
            {/* <option value="Rented">Rented</option> */}
            <option value="Maintenance">Under Maintenance</option>

        </select>

    </div>

    <div className="field">

        <label>Available From</label>

        <input
            type="date"
            name="availableFrom"
            className="input"
            value={form.availableFrom}
            onChange={handleChange}
        />

    </div>

    <div className="field">

        <label>
            <i className="fa-solid fa-bed"></i>
            BHK Configuration
        </label>

        <select
            name="propertyBhk"
            className="input"
            value={form.propertyBhk}
            onChange={handleChange}
        >

            <option value="1BHK">1 BHK</option>
            <option value="2BHK">2 BHK</option>
            <option value="3BHK">3 BHK</option>
            <option value="4BHK">4 BHK</option>
            <option value="Studio">Studio</option>

        </select>

    </div>

</div>

<div className="form-grid">

    <div className="field">

        <label>
            <i className="fa-solid fa-bath"></i>
            Bathrooms
        </label>

        <input
            type="number"
            name="propertyBath"
            className="input"
            placeholder="e.g. 2"
            min="1"
            max="10"
            value={form.propertyBath}
            onChange={handleChange}
        />

    </div>

    <div className="field">

        <label>
            <i className="fa-solid fa-vector-square"></i>
            Area (sqft)
        </label>

        <input
            type="number"
            name="propertyArea"
            className="input"
            placeholder="e.g. 1200"
            value={form.propertyArea}
            onChange={handleChange}
        />

    </div>

</div>

<div className="form-grid">

    <div className="field">

        <label>
            <i className="fa-solid fa-users"></i>
            Max Guests
        </label>

        <input
            type="number"
            name="propertyGuests"
            className="input"
            placeholder="e.g. 6"
            min="1"
            value={form.propertyGuests}
            onChange={handleChange}
        />

    </div>

    <div className="field">

        <label>
            <i className="fa-solid fa-door-closed"></i>
            Bedrooms
        </label>

        <input
            type="number"
            name="propertyBedrooms"
            className="input"
            placeholder="e.g. 3"
            min="1"
            value={form.propertyBedrooms}
            onChange={handleChange}
        />

    </div>

</div>



    </div>




    {/* PROPERTY FEATURES */}
<div className="form-section">

    <div className="section-label">
        <span className="section-num">03</span>
        Property Features
    </div>

    <div className="form-grid features-grid">

        <label>
            <input
                type="checkbox"
                name="furnished"
                checked={form.furnished}
                onChange={handleChange}
            />
            Furnished
        </label>

        <label>
            <input
                type="checkbox"
                name="parking"
                checked={form.parking}
                onChange={handleChange}
            />
            Parking
        </label>

        <label>
            <input
                type="checkbox"
                name="wifi"
                checked={form.wifi}
                onChange={handleChange}
            />
            WiFi
        </label>

        <label>
            <input
                type="checkbox"
                name="balcony"
                checked={form.balcony}
                onChange={handleChange}
            />
            Balcony
        </label>

        <label>
            <input
                type="checkbox"
                name="ac"
                checked={form.ac}
                onChange={handleChange}
            />
            Air Conditioning
        </label>

        <label>
            <input
                type="checkbox"
                name="lift"
                checked={form.lift}
                onChange={handleChange}
            />
            Lift
        </label>

        <label>
            <input
                type="checkbox"
                name="pet_friendly"
                checked={form.pet_friendly}
                onChange={handleChange}
            />
            Pet Friendly
        </label>

        <label>
            <input
                type="checkbox"
                name="power_backup"
                checked={form.power_backup}
                onChange={handleChange}
            />
            Power Backup
        </label>

    </div>
</div>


    <div className="form-section">
    <div className="section-label">
        <span className="section-num">04</span>
        Amenities
    </div>

    <div className="form-grid">
        {amenities.map((a) => (
            <label key={a.id}>
                <input
    type="checkbox"
    value={a.id}
    checked={selectedAmenities.includes(a.id)}
    onChange={handleAmenityChange}
/>
                {a.name}
            </label>
        ))}
    </div>











{/* Existing Images */}
<div className="form-section">

    <div className="section-label">
        <span className="section-num">
            {existingImages.length + 1}
        </span>
        Photos
    </div>

    <p className="image-count">
        Total Images: {existingImages.length}
    </p>

    <div className="image-gallery">

        {existingImages.map((img) => (

            <div className="image-card" key={img.id}>

                <img
                    src={img.image}
                    alt="Property"
                />

                {img.is_cover && (
                    <span className="cover-badge">
                        Cover
                    </span>
                )}

                <button
                    type="button"
                    className="delete-image-btn"
                    onClick={() => deleteImage(img.id)}
                >
                    <i className="fa-solid fa-xmark"></i>
                </button>

                {!img.is_cover && (
                    <button
                        type="button"
                        className="cover-image-btn"
                        onClick={() => makeCover(img.id)}
                    >
                        ⭐ Set Cover
                    </button>
                )}

            </div>

        ))}

    </div>

</div>




<div className="form-section">
    <div className="section-label">
        <span className="section-num">05</span>
        Photos
    </div>

    <div className="image-upload-box">
        <input type="file" multiple onChange={handleImages} />
        <p>Click or drag images here</p>
    </div>

    <div className="image-preview">
        {previewImages.map((img, index) => (
            <img key={index} src={img} alt="preview" />
        ))}
    </div>
</div>

<div className="form-section">
    <div className="section-label">
        <span className="section-num">05</span>
        Description
    </div>

    <div className="field">
        <label>
            <i className="fa-solid fa-align-left"></i>
            Property Description *
        </label>

        <textarea
            name="propertyDescription"
            className="textarea"
            rows="5"
            placeholder="Describe the property..."
            value={form.propertyDescription}
            onChange={handleChange}
            required
        />
    </div>
</div>

{/* CONTACT SECTION */}
<div className="form-section">

    <div className="section-label">
        <span className="section-num">06</span>
        Contact Information
    </div>

    <div className="form-grid">

        <div className="field">
            <label>Contact Name *</label>
            <input
                type="text"
                name="contactName"
                className="input"
                value={form.contactName}
                onChange={handleChange}
                required
            />
        </div>

        <div className="field">
            <label>Contact Phone *</label>
            <input
                type="text"
                name="contactPhone"
                className="input"
                value={form.contactPhone}
                onChange={handleChange}
                required
            />
        </div>

    </div>
</div>




{/* ACTION BUTTONS */}
<div className="form-actions">

    <button
        type="button"
        className="cancel-btn"
        onClick={() => navigate("/owner-dashboard")}
    >
        Cancel
    </button>

    <button
        type="submit"
        className="submit-btn"
    >
        Update Property
    </button>

</div>
</div>
</form>

                </div>

        </div>
    );
}

export default EditProperty;