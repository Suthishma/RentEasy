import { useState } from "react";
import axios from "axios";
import "../assets/style/change_password.css";
import { useNavigate } from "react-router-dom";


import React from 'react'

function OwnerChangePassword() {

    const [form, setForm] = useState({
        old_password: "",
        new_password1: "",
        new_password2: "",
    });

    const [message, setMessage] = useState("");

    const [messageType, setMessageType] = useState("");

    const [errors, setErrors] = useState({});

    const navigate = useNavigate();

    const fetchCSRF = async () => {

    const res = await axios.get(
        "http://127.0.0.1:8001/api/csrf/",
        {
            withCredentials: true,
        }
    );

    axios.defaults.headers.common["X-CSRFToken"] =
        res.data.csrfToken;
};




const handleChange = (e) => {

    setForm({

        ...form,

        [e.target.name]: e.target.value,

    });

};



const changePassword = async () => {

    await fetchCSRF();

    try {

        const res = await axios.post(

            "http://127.0.0.1:8001/api/owner/owner-change-password/",

            form,

            {
                withCredentials: true,
            }

        );

        setMessage(res.data.message);

        setMessageType("success");

        setErrors({});

        setForm({
            old_password: "",
            new_password1: "",
            new_password2: "",
        });

        setTimeout(() => {
            navigate("/owner/owner-profile");
        }, 1500);

    }

    catch(err){

        if(err.response?.data?.errors){

            setErrors(err.response.data.errors);
            setMessage("");

        }

        else{

            setMessage("Failed to change password.");

        }

        setMessageType("danger");

    }

};




  return (
    <div>

        <div className="password-wrapper">
            
            <div className="password-card">
                <div className="password-title">
                    <h2>Change Password</h2>
                    <p>Update your account password securely to protect your listings.</p>
                </div>

                {message && (

                    <div
                        className={`alert alert-${messageType}`}
                    >
                        {message}
                    </div>

                )}

                <form onSubmit={(e) =>{
                    e.preventDefault();
                    changePassword();
                }}>
                    
                    
                    <div className="mb-3">

                        <label>Current Password</label>

                        <input
                            type="password"
                            name="old_password"
                            className="form-control"
                            value={form.old_password}
                            onChange={handleChange}
                        />
                        {errors.old_password && (
                            <small className="text-danger">
                                {errors.old_password[0]}
                            </small>
                        )}

                    </div>

                    <div className="mb-3">

                        <label>New Password</label>

                        <input
                            type="password"
                            name="new_password1"
                            className="form-control"
                            value={form.new_password1}
                            onChange={handleChange}
                        />

                        {errors.new_password1 && (
                            <small className="text-danger">
                                {errors.new_password1[0]}
                            </small>
                        )}

                    </div>

                    <div className="mb-3">

                        <label>Confirm New Password</label>

                        <input
                            type="password"
                            name="new_password2"
                            className="form-control"
                            value={form.new_password2}
                            onChange={handleChange}
                        />

                        {errors.new_password2 && (
                            <small className="text-danger">
                                {errors.new_password2[0]}
                            </small>
                        )}

                    </div>





                    <div className="form-actions">
                        <button type="submit" className="password-btn">
                            <i className="fa-solid fa-floppy-disk"></i> Update Password
                        </button>
                                                    
                            <button
                                type="button"
                                className="cancel-btn"
                                onClick={() => navigate("/owner/owner-profile")}
                            >                           
                            <i className="fa-solid fa-xmark"></i> Cancel
                        </button>
                    </div>
                </form>
            </div>

            <div className="security-meta-wrapper">
                <div className="tips-card">
                    <h4><i className="fa-solid fa-shield-halved"></i> Strong Passwords</h4>
                    <ul className="tips-list">
                        <li><i className="fa-solid fa-circle-check"></i> Use at least 8 total characters.</li>
                        <li><i className="fa-solid fa-circle-check"></i> Mix uppercase & lowercase variants.</li>
                        <li><i className="fa-solid fa-circle-check"></i> Include symbols (e.g., !, @, #, $).</li>
                        <li><i className="fa-solid fa-circle-check"></i> Avoid recycling old passwords.</li>
                    </ul>
                </div>

                <div className="support-box">
                    <i className="fa-solid fa-circle-info"></i>
                    <h5>Locked Out?</h5>
                    <p>Contact security administrators if you encounter recurring issues modifying credential files.</p>
                </div>
            </div>

        </div>
      
    </div>
  )
}

export default OwnerChangePassword
