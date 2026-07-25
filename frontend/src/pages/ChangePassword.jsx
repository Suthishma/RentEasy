import React from 'react'
import { useState } from 'react';
import axios from 'axios';
import { useNavigate } from "react-router-dom";

function ChangePassword() {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
    old_password: "",
    new_password: "",
    confirm_password: "",
});

const [message, setMessage] = useState("");
const [messageType, setMessageType] = useState("");


const handleChange = (e) => {
    setFormData({
        ...formData,
        [e.target.name]: e.target.value,
    });
};


const getCSRF = async () => {
    const res = await axios.get(
        "http://127.0.0.1:8001/api/csrf/",
        {
            withCredentials: true,
        }
    );

    return res.data.csrfToken;
};


const updatePassword = async () => {

    if (
    !formData.old_password ||
    !formData.new_password ||
    !formData.confirm_password
    ) {
        setMessage("Please fill in all fields.");
        setMessageType("danger");
        return;
    }

    const csrf = await getCSRF();

    try {

        const res = await axios.post(
            "http://127.0.0.1:8001/api/tenant/change-password/",
            formData,
            {
                withCredentials: true,
                headers: {
                    "X-CSRFToken": csrf,
                },
            }
        );

        setMessage(res.data.message);
        setMessageType("success");
        setFormData({
            old_password: "",
            new_password: "",
            confirm_password: "",
        });

        setTimeout(() => {
            navigate("/tenant-dashboard");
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
    <div>


        {message && (
    <div
        className={`alert alert-${messageType} alert-dismissible fade show shadow-sm mb-4`}
    >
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
      


<div className="container mt-5">

    <div className="card shadow-sm p-4 mx-auto"
         style={{ maxWidth: "500px" }}>

        <h3 className="mb-4">
            Change Password
        </h3>

        <div>
            

    <div className="mb-3">
        <label>Current Password</label>
                <input
            type="password"
            name="old_password"
            className="form-control"
            value={formData.old_password}
            onChange={handleChange}
        />
    </div>

    <div className="mb-3">
        <label>New Password</label>
            <input
        type="password"
        name="new_password"
        className="form-control"
        value={formData.new_password}
        onChange={handleChange}
    />
    </div>

    <div className="mb-3">
        <label>Confirm New Password</label>
            <input
        type="password"
        name="confirm_password"
        className="form-control"
        value={formData.confirm_password}
        onChange={handleChange}
    />
    </div>

    <button
    className="btn btn-primary w-100"
    onClick={updatePassword}
>
        Update Password
    </button>
</div>
</div>
</div>



    </div>
  )
}

export default ChangePassword
