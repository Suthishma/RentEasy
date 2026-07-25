import { useNavigate } from "react-router-dom";

function AccessDenied() {

    const navigate = useNavigate();

    return (

        <div
            style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                minHeight: "70vh",
                padding: "20px",
            }}
        >

            <div
                className="card"
                style={{
                    maxWidth: "500px",
                    width: "100%",
                    textAlign: "center",
                    padding: "40px 32px",
                }}
            >

                <div
                    style={{
                        width: "72px",
                        height: "72px",
                        background: "rgba(239,68,68,.1)",
                        color: "#ef4444",
                        borderRadius: "50%",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: "2rem",
                        margin: "0 auto 24px",
                    }}
                >
                    🚫
                </div>

                <h1>
                    403 — Restricted Access
                </h1>

                <p
                    style={{
                        color: "#6b7280",
                        marginTop: "12px",
                        marginBottom: "30px",
                    }}
                >
                    Sorry, you don't have the necessary administrative
                    credentials to view this page.
                </p>

                <div
                    style={{
                        display: "flex",
                        flexDirection: "column",
                        gap: "10px",
                    }}
                >

                     <button className="btn btn-primary"  onClick={() => navigate("/")}>
                        Go to Home
                    </button>

                    <button
                        className="btn btn-primary"
                        onClick={() => navigate(-1)}
                    >
                        ↩️ Go Back
                    </button>

                    <button
                        className="btn btn-ghost"
                        onClick={() => window.location.reload()}
                    >
                        🔄 Retry
                    </button>

                </div>

            </div>

        </div>

    );

}

export default AccessDenied;