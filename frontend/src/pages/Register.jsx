import React from 'react'
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { Link } from "react-router-dom";


function Register() {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
    fullname: "",
    phone: "",
    email: "",
    password: "",
    location: "",
    role: "tenant",
});


const [errors, setErrors] = useState({
    fullname: "",
    phone: "",
    email: "",
    password: "",
    location: "",
});


const [message, setMessage] = useState("");
const [messageType, setMessageType] = useState("");


const handleChange = (e) => {

    setFormData({
        ...formData,
        [e.target.name]: e.target.value,
    });

    setErrors({
        ...errors,
        [e.target.name]: "",
    });

};


const setRole = (role) => {

    setFormData({
        ...formData,
        role,
    });

};



const registerUser = async () => {
 const newErrors = {};

if (!formData.fullname.trim()) {
    newErrors.fullname = "Full name is required.";
}

if (!formData.phone.trim()) {
    newErrors.phone = "Phone number is required.";
}
else if (!/^\d{10}$/.test(formData.phone)) {
    newErrors.phone = "Phone number must contain exactly 10 digits.";
}

if (!formData.email.trim()) {
    newErrors.email = "Email address is required.";
}
else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
    newErrors.email = "Please enter a valid email address.";
}

if (!formData.password) {
    newErrors.password = "Password is required.";
}
else if (formData.password.length < 8) {
    newErrors.password = "Password must be at least 8 characters.";
}

if (!formData.location.trim()) {
    newErrors.location = "Location is required.";
}

if (Object.keys(newErrors).length > 0) {
    setErrors(newErrors);
    return;
}



    try {

        const res = await axios.post(
            "http://127.0.0.1:8001/api/register/",
            formData
        );

        setMessage(res.data.message);
        setMessageType("success");

        setTimeout(() => {
            navigate("/login");
        }, 2000);

    } catch (err) {

        setMessage(
            err.response?.data?.message ||
            "Something went wrong"
        );

        setMessageType("danger");

    }

};







 return (
    <>
        {message && (
            <div className={`alert alert-${messageType} register-alert shadow-sm`}>
                <strong>
                    {messageType === "success" ? "✅ Success! " : "❌ Error! "}
                </strong>
                {message}
                <button
                    type="button"
                    className="btn-close"
                    onClick={() => setMessage("")}
                ></button>
            </div>
        )}

        <div className="register-page-wrapper">

            <div className="register-card-container">

                {/* LEFT PANEL */}
                <div className="register-left-panel">

                    <div className="register-logo">
                        <i className="fa-solid fa-house"></i>
                        <h2>RentEasy</h2>
                    </div>

                    <h1>Find. Rent. Relax.</h1>

                    <p>
                        Join RentEasy and connect with trusted property owners
                        and verified tenants across Kerala.
                    </p>

                    <div className="register-features">

                        <div className="register-feature-item">
                            <i className="fa-solid fa-circle-check"></i>
                            <span>Verified Listings</span>
                        </div>

                        <div className="register-feature-item">
                            <i className="fa-solid fa-circle-check"></i>
                            <span>Secure Booking Process</span>
                        </div>

                        <div className="register-feature-item">
                            <i className="fa-solid fa-circle-check"></i>
                            <span>Easy Property Management</span>
                        </div>

                    </div>

                </div>

                {/* RIGHT PANEL */}

                <div className="register-right-panel">

                    <div className="register-header">

                        <h2>Create Your Account</h2>

                        <p>
                            Sign up and start exploring properties today.
                        </p>

                    </div>

                    {/* ROLE */}

                    <div className="register-role-section">

                        <button
                            type="button"
                            className={`register-role-card ${
                                formData.role === "tenant" ? "selected-role" : ""
                            }`}
                            onClick={() => setRole("tenant")}
                        >
                            <i className="fa-solid fa-user"></i>

                            <span>🏠 Tenant</span>
                        </button>

                        <button
                            type="button"
                            className={`register-role-card ${
                                formData.role === "owner" ? "selected-role" : ""
                            }`}
                            onClick={() => setRole("owner")}
                        >
                            <i className="fa-solid fa-building"></i>

                            <span>🏗  Property Owner</span>
                        </button>

                    </div>

                    <input
                        type="hidden"
                        name="role"
                        value={formData.role}
                    />

                    {/* FORM */}

                    <div className="register-form-grid">

                        <div className="register-field">

                            <label>Full Name</label>

                            <div className="register-input-box">

                                <i className="fa-solid fa-user"></i>

                                <input
                                    type="text"
                                    name="fullname"
                                    placeholder="Enter your full name"
                                    value={formData.fullname}
                                    onChange={handleChange}
                                />

                            </div>

                            {errors.fullname && (
                                <small className="text-danger">
                                    {errors.fullname}
                                </small>
                            )}

                        </div>

                        <div className="register-field">

                            <label>Phone Number</label>

                            <div className="register-input-box">

                                <i className="fa-solid fa-phone"></i>

                                <input
                                    type="text"
                                    name="phone"
                                    placeholder="Enter phone number"
                                    value={formData.phone}
                                    onChange={handleChange}
                                />

                            </div>

                            {errors.phone && (
                                <small className="text-danger">
                                    {errors.phone}
                                </small>
                            )}

                        </div>

                        <div className="register-field full-width">

                            <label>Email Address</label>

                            <div className="register-input-box">

                                <i className="fa-solid fa-envelope"></i>

                                <input
                                    type="email"
                                    name="email"
                                    placeholder="Enter email address"
                                    value={formData.email}
                                    onChange={handleChange}
                                />

                            </div>

                            {errors.email && (
                                <small className="text-danger">
                                    {errors.email}
                                </small>
                            )}

                        </div>

                        <div className="register-field">

                            <label>Password</label>

                            <div className="register-input-box">

                                <i className="fa-solid fa-lock"></i>

                                <input
                                    type="password"
                                    name="password"
                                    placeholder="Create password"
                                    value={formData.password}
                                    onChange={handleChange}
                                />

                            </div>

                            {errors.password && (
                                <small className="text-danger">
                                    {errors.password}
                                </small>
                            )}

                        </div>

                        <div className="register-field">

                            <label>Location</label>

                            <div className="register-input-box">

                                <i className="fa-solid fa-location-dot"></i>

                                <input
                                    type="text"
                                    name="location"
                                    placeholder="Kollam, Kerala"
                                    value={formData.location}
                                    onChange={handleChange}
                                />

                            </div>

                            {errors.location && (
                                <small className="text-danger">
                                    {errors.location}
                                </small>
                            )}

                        </div>

                    </div>

                    <button
                        className="register-submit-button"
                        onClick={registerUser}
                    >
                        Create Account
                    </button>

                    <div className="register-login-link">

                        Already have an account?

                        <Link to="/login">
                            Sign In
                        </Link>

                    </div>

                </div>

            </div>

        </div>
    </>
);
}

export default Register
