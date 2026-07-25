import React, { useEffect, useState } from 'react'
import axios from 'axios';
import '../assets/style/profile.css'


function OwnerProfile() {

    const [data, setData] = useState(null);

    const [profileForm, setProfileForm] = useState({
        full_name: "",
        email: "",
        phone: "",
        location: "",
    });

    const [showModal, setShowModal] = useState(false);

    const [message, setMessage] = useState("");
    const [messageType, setMessageType] = useState("");



        const fetchCSRF = async () => {
    const res = await axios.get(
        "http://127.0.0.1:8001/api/csrf/",
        {
            withCredentials: true,
        }
    );

    axios.defaults.headers.common["X-CSRFToken"] = res.data.csrfToken;
};



    const fetchProfile = async () => {

    const res = await axios.get(
        "http://127.0.0.1:8001/api/owner/profile/",
        {
            withCredentials: true,
        }
    );

    setData(res.data);

    setProfileForm(res.data.profile);
};




useEffect(() => {

    fetchCSRF();

    fetchProfile();

}, []);


const handleChange = (e) => {

    setProfileForm({

        ...profileForm,

        [e.target.name]: e.target.value,

    });

};



const saveProfile = async () => {

    await fetchCSRF();

    try {

        const res = await axios.post(
            "http://127.0.0.1:8001/api/owner/profile/update/",
            profileForm,
            {
                withCredentials: true,
            }
        );

        setMessage(res.data.message);
        setMessageType("success");

        setShowModal(false);

        fetchProfile();

    } catch (err) {

        console.log(err.response);

        setMessage(
            err.response?.data?.message ||
            "Failed to update profile."
        );

        setMessageType("danger");

    }

};




if (!data) {
    return <h3>Loading...</h3>;
}




  return (
    <div className='owner-profile'>
      

        <div className="profile-banner">
            <div className="banner-overlay">
                <div className="banner-shape s1"></div>
                <div className="banner-shape s2"></div>

                <div className="profile-header">
                    <div className="avatar">
                        <span>👤</span>
                    </div>
                    <div className="profile-header-text">
                        <span className="profile-role-tag">Property Owner</span>
                        <h2>{data.profile.full_name}</h2>
                        <p><i className="fa-regular fa-envelope"></i> { data.profile.email }</p>
                    </div>
                </div>

                <button
                className="edit-btn"
                onClick={() => setShowModal(true)}
                >
                    <i className="fa-solid fa-pen"></i> Edit Profile
                </button>
            </div>
        </div>

        <div className="stats-grid">
            <div className="stat-card">
                <div className="stat-icon"><i className="fa-solid fa-building"></i></div>
                <div className="stat-info">
                    <h4>Properties Listed</h4>
                    <p>{ data.property_count}</p>
                </div>
            </div>

            <div className="stat-card">
                <div className="stat-icon"><i className="fa-solid fa-shield-halved"></i></div>
                <div className="stat-info">
                    <h4>Account Status</h4>
                    <p>Verified <span><i className="fa-solid fa-check-circle"></i></span></p>
                </div>
            </div>

            <div className="stat-card">
                <div className="stat-icon"><i className="fa-solid fa-star"></i></div>
                <div className="stat-info">
                    <h4>Membership</h4>
                    <p>Premium</p>
                </div>
            </div>
        </div>

        <div className="profile-content">
            
            <div className="content-card">
                <div className="card-header">
                    <h3>Personal Details</h3>
                </div>
                
                <div className="detail-list">
                    <div className="detail-row">
                        <div className="detail-label"><i className="fa-regular fa-user"></i> Full Name</div>
                        <div className="detail-value">{data.profile.full_name}</div>
                    </div>

                    <div className="detail-row">
                        <div className="detail-label"><i className="fa-regular fa-envelope"></i> Email Address</div>
                        <div className="detail-value">{data.profile.email}</div>
                    </div>

                    <div className="detail-row">
                        <div className="detail-label"><i className="fa-solid fa-phone"></i> Phone Number</div>
                        <div className="detail-value">{data.profile.phone || "Not added yet"}</div>
                    </div>

                    <div className="detail-row">
                        <div className="detail-label"><i className="fa-solid fa-location-dot"></i> Primary Location</div>
                        <div className="detail-value">{data.profile.location || "Not added yet"}</div>
                    </div>
                </div>
            </div>

            <div className="side-cards-wrapper">
                
                <div className="content-card">
                    <div className="card-header">
                        <h3>Security</h3>
                    </div>
                    <p className="security-desc">Ensure your account stays secure by routinely updating your password.</p>
                    <a href="/owner/owner-change-password" className="security-btn">
                        <i className="fa-solid fa-lock"></i> Change Password
                    </a>
                </div>

                <div className="content-card support-card">
                    <div className="support-icon"><i className="fa-solid fa-headset"></i></div>
                    <h4>Need Help?</h4>
                    <p>Have an issue with a listing or tenant? Our team is here to assist you 24/7.</p>
                    <a href="#" className="contact-support-btn">Contact Support</a>
                </div>

            </div>
        </div>



        <div
        className="edit-modal-overlay"
        style={{
            display: showModal ? "flex" : "none"
        }}
        >
        <div className="edit-card">
        <button className="close-form-btn" onClick={() => setShowModal(false)}>
            <i className="fa-solid fa-xmark"></i>
        </button>

        <div className="card-header" style={{border:"none", paddingBottom: 0,}}>
            <p className="profile-role-tag" style={{color:"var(--gold)"}}>ACCOUNT SETTINGS</p>
            <h3>Edit Profile</h3>
        </div>

        <form
        onSubmit={(e)=>{

            e.preventDefault();

            saveProfile();

        }}
        >
            
            <div className="form-row">
                <div className="form-group">
                    <label>Full Name</label>
                    <input type="text" name="full_name" value={profileForm.full_name} onChange={handleChange} required />
                </div>
                <div className="form-group">
                    <label>Email (Read-only)</label>
                    <input type="email" name="email" value={profileForm.email} onChange={handleChange} readOnly  />
                </div>
            </div>

            <div className="form-row">
                <div className="form-group">
                    <label>Phone</label>
                    <input type="text" name="phone" value={profileForm.phone} onChange={handleChange}/>
                </div>
                <div className="form-group">
                    <label>Location</label>
                    <input type="text" name="location" value={profileForm.location} onChange={handleChange}/>
                </div>
            </div>

            <div className="form-actions">
                <button type="button" className="cancel-btn" onClick={() => setShowModal(false)}>Cancel</button>
                <button type="submit" className="save-btn"><i className="fa-solid fa-floppy-disk"></i> Save Changes</button>
            </div>
        </form>
    </div>
</div>
    </div>
  )
}

export default OwnerProfile
