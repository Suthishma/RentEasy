import { useEffect, useState } from "react";
import {
    getChangePassword,
    updateAdminPassword,
} from "../api/adminApi";

function AdminChangePassword() {

    const [form, setForm] = useState({

        old_password: "",

        new_password1: "",

        new_password2: "",

    });

    const [errors, setErrors] = useState({});

    useEffect(() => {
        loadPage();
    }, []);

    const loadPage = async () => {

        try {

            await getChangePassword();

        } catch (err) {

            console.log(err);

        }

    };


    const handleSubmit = async (e) => {

    e.preventDefault();

    try {

        setErrors({});

        const res = await updateAdminPassword(form);

        alert(res.data.message);

        setForm({
            old_password: "",
            new_password1: "",
            new_password2: "",
        });

    } catch (err) {

        if (err.response) {

            setErrors(err.response.data);

        }

    }

};

    return (

<div className="security-page-wrapper">

    <div className="premium-card pass-change-card">

        <div className="card-title-section">

            <div className="icon-shield-box">
                <i className="fa-solid fa-shield-halved"></i>
            </div>

            <div>

                <h2>Change Password</h2>

                <p className="text-muted small m-0">
                    Ensure your RentEasy administrator account remains secure
                    by applying a strong authentication key.
                </p>

            </div>

        </div>

        <hr className="divider-line" />

        <form
            className="security-form-layout"
            onSubmit={handleSubmit}
        >

    <div className="form-group-wrapper mb-3">

        <label className="form-label font-semibold">
            Current Password
        </label>

        <div className="input-field-container">

            <input
                type="password"
                name="old_password"
                className="form-control"
                value={form.old_password}
                onChange={(e) =>
                    setForm({
                        ...form,
                        old_password: e.target.value,
                    })
                }
            />
                {errors.old_password &&
        errors.old_password.map((error, index) => (
            <span
                key={index}
                className="error-msg"
            >
                {error}
            </span>
        ))
    }

        </div>

    </div>

    <div className="form-group-wrapper mb-3">

        <label className="form-label font-semibold">
            New Password
        </label>

        <div className="input-field-container">

            <input
                type="password"
                name="new_password1"
                className="form-control"
                value={form.new_password1}
                onChange={(e) =>
                    setForm({
                        ...form,
                        new_password1: e.target.value,
                    })
                }
            />

            {errors.new_password1 &&
                errors.new_password1.map((error, index) => (
                    <span
                        key={index}
                        className="error-msg"
                    >
                        {error}
                    </span>
                ))
            }

        </div>

    </div>

    <div className="form-group-wrapper mb-3">

        <label className="form-label font-semibold">
            Confirm New Password
        </label>

        <div className="input-field-container">

            <input
                type="password"
                name="new_password2"
                className="form-control"
                value={form.new_password2}
                onChange={(e) =>
                    setForm({
                        ...form,
                        new_password2: e.target.value,
                    })
                }
            />

            {errors.new_password2 &&
                errors.new_password2.map((error, index) => (
                    <span
                        key={index}
                        className="error-msg"
                    >
                        {error}
                    </span>
                ))
            }

        </div>

    </div>

    <div className="form-actions-row pt-3 border-top mt-4 d-flex gap-2 justify-content-end">

    <button
        type="button"
        className="btn-app btn-app-secondary"
        onClick={() => window.history.back()}
    >
        Cancel
    </button>

    <button
        type="submit"
        className="btn-app btn-app-primary"
    >
        <i className="fa-solid fa-key me-2"></i>
        Update Password
    </button>

</div>

</form>

    </div>

</div>

);

}

export default AdminChangePassword;