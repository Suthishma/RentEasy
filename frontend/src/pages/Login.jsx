import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth  } from "../context/AuthContext";
import { login } from "../api/authApi";

const Login = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const { fetchUser  } = useAuth();
  const [errors, setErrors] = useState({});



const handleLogin = async (e) => {
    e.preventDefault();

    const validationErrors = {};

    // Email validation
    if (!email.trim()) {
        validationErrors.email = "Email is required.";
    } else if (
        !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(email)
    ) {
        validationErrors.email = "Enter a valid email address.";
    }

    // Password validation
    if (!password.trim()) {
        validationErrors.password = "Password is required.";
    }

    if (Object.keys(validationErrors).length > 0) {
        setErrors(validationErrors);
        return;
    }

    setErrors({});
    setError("");

    try {

        const res = await login({
            email,
            password,
        });

        const data = res.data;

        if (data.success) {

            await fetchUser();

            const params = new URLSearchParams(window.location.search);
            const nextUrl = params.get("next");

            if (nextUrl) {
                navigate(nextUrl, { replace: true });
                return;
            }

            if (data.role === "tenant") {
                navigate("/tenant-dashboard", { replace: true });
            }
            else if (data.role === "owner") {
                navigate("/owner-dashboard", { replace: true });
            }
            else if (data.role === "admin") {
                navigate("/admin/dashboard", { replace: true });
            }
            else {
                navigate("/", { replace: true });
            }

        } else {
            setError(data.message);
        }

    } catch (err) {
        setError("Unable to login. Please try again.");
    }
};





  return (
    <section id="signin-section">
      <div className="signin-wrapper">

        <div className="signin-card-split">

          {/* Left panel (UNCHANGED) */}
          <div className="signin-brand-panel">
            <div className="signin-brand-top">
              <h2 className="signin-brand-logo">
                Rent<span>Easy</span> 🏠
              </h2>
              <p className="signin-brand-tag">Renting made simple</p>
            </div>

            <div className="signin-brand-mid">
              <h1 className="signin-brand-heading">
                Welcome back to a smarter way to rent.
              </h1>

              <p className="signin-brand-sub">
                Sign in to manage your bookings, properties, and everything in between.
              </p>

              <ul className="signin-brand-features">
                <li>✔ Browse verified rental properties</li>
                <li>✔ Manage bookings in one dashboard</li>
                <li>✔ Trusted by tenants and owners alike</li>
              </ul>
            </div>

            <div className="signin-brand-bottom">
              <p>
                New to RentEasy?{" "}
                <a href="/register">Create an account</a>
              </p>
            </div>
          </div>

          {/* Right panel (ONLY LOGIC CHANGED) */}
          <div className="signin-form-panel">

            <div className="signin-header">
              <h2>Welcome Back</h2>
              <p>Login to continue to RentEasy</p>
            </div>

            {error && (
              <div className="alert alert-danger">
                {error}
              </div>
            )}

            <form onSubmit={handleLogin}>

              <div className="input-content">

                  <label>Email Address</label>

                  <input
                      type="email"
                      className={`form-control ${errors.email ? "is-invalid" : ""}`}
                      value={email}
                      onChange={(e) => {
    setEmail(e.target.value);

    setErrors((prev) => ({
        ...prev,
        email: "",
    }));
}}
                  />

                  {errors.email && (
                      <small className="text-danger">
                          {errors.email}
                      </small>
                  )}

              </div>

              <div className="input-content">

                  <label>Password</label>

                  <input
                      type="password"
                      className={`form-control ${errors.password ? "is-invalid" : ""}`}
                      value={password}
                      onChange={(e) => {
    setPassword(e.target.value);

    setErrors((prev) => ({
        ...prev,
        password: "",
    }));
}}
                  />

                  {errors.password && (
                      <small className="text-danger">
                          {errors.password}
                      </small>
                  )}

              </div>

              <button type="submit" className="btn search-btn">
                Login
              </button>

            </form>

            <div className="auth-switch">
              <p>
                Don’t have an account?{" "}
                <Link to="/register">Sign up</Link>
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

export default Login;