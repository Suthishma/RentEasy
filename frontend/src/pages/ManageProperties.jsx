import { useEffect, useState } from "react";
import { getProperties,getPropertyLocations,getPropertyTypes } from "../api/adminApi";
import { useNavigate } from "react-router-dom";
import '../assets/style/admin_manage_properties.css'


function ManageProperties() {

    const navigate = useNavigate();

    const [data, setData] = useState(null);

    const [status, setStatus] = useState("all");

    const [type, setType] = useState("");

    const [location, setLocation] = useState("");

    const [locations, setLocations] = useState([]);

    const [types, setTypes] = useState([]);

    const [search, setSearch] = useState("");

    useEffect(() => {
        loadLocations();
        loadTypes();

    }, []);

    useEffect(() => {
        loadProperties();
        
        
    }, [status, type, location, search]);

    const loadProperties = async () => {

        try {

            const res = await getProperties(
                status,
                type,
                location,
                search
            );

            setData(res.data);

        } catch (err) {

            console.log(err);

        }

    };


    const loadLocations = async () => {
    try {
        const res = await getPropertyLocations();
        setLocations(res.data);
    } catch (err) {
        console.log(err);
    }
};


const loadTypes = async () => {
    try {
        const res = await getPropertyTypes();
        setTypes(res.data);
    } catch (err) {
        console.log(err);
    }
};

    if (!data) return <h3>Loading...</h3>;

    return (

        <div className="admin-manage-properties">
    <div style={{ marginBottom: "1.5rem" }}>
        <h1
            style={{
                fontSize: "1.75rem",
                fontWeight: "700",
                color: "#0f172a",
                letterSpacing: "-0.02em",
            }}
        >
            Manage Properties
        </h1>

        <p
            style={{
                color: "#64748b",
                fontSize: "0.95rem",
                marginTop: "0.25rem",
            }}
        >
            Approve, reject, evaluate, and track real estate asset profiles across the ecosystem.
        </p>
    </div>



    <div className="stats-five-grid">

    <div className="stat-mini-card blue">
        <div className="stat-mini-icon">🏢</div>

        <div className="stat-mini-meta">
            <h3>{data.total_listings}</h3>
            <p>Total Listings</p>
        </div>
    </div>

    <div className="stat-mini-card amber">
        <div className="stat-mini-icon">⏳</div>

        <div className="stat-mini-meta">
            <h3>{data.pending_count}</h3>
            <p>Pending Review</p>
        </div>
    </div>

    <div className="stat-mini-card green">
        <div className="stat-mini-icon">✅</div>

        <div className="stat-mini-meta">
            <h3>{data.approved_count}</h3>
            <p>Approved Live</p>
        </div>
    </div>

    <div className="stat-mini-card red">
        <div className="stat-mini-icon">❌</div>

        <div className="stat-mini-meta">
            <h3>{data.rejected_count}</h3>
            <p>Rejected Profiles</p>
        </div>
    </div>

    <div className="stat-mini-card purple">
        <div className="stat-mini-icon">⭐</div>

        <div className="stat-mini-meta">
            <h3>{data.avg_rating}</h3>
            <p>Avg Score</p>
        </div>
    </div>

</div>


<div className="control-panel-card">

    <div className="directory-toolbar">

    {/* Search */}

    <div className="search-input-wrapper">

    <span className="icon">🔍</span>

    <input
        type="text"
        id="directorySearch"
        placeholder="Filter properties by name or owner..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
    />

</div>

    {/* Filters */}


    <div className="filter-controls-group">
        <div className="tab-pills">

    <button
        className={`tab-pill ${status === "all" ? "active" : ""}`}
        onClick={() => setStatus("all")}
    >
        All
    </button>

    <button
        className={`tab-pill ${status === "pending" ? "active" : ""}`}
        onClick={() => setStatus("pending")}
    >
        Pending
    </button>

    <button
        className={`tab-pill ${status === "approved" ? "active" : ""}`}
        onClick={() => setStatus("approved")}
    >
        Approved
    </button>

    <button
        className={`tab-pill ${status === "rejected" ? "active" : ""}`}
        onClick={() => setStatus("rejected")}
    >
        Rejected
    </button>

<select
    className="filter-select"
    value={type}
    onChange={(e) => setType(e.target.value)}
>
    <option value="">All Subtypes</option>

    {types.map((type) => (
        <option key={type} value={type}>
            {type}
        </option>
    ))}
</select>

<select
    className="filter-select"
    value={location}
    onChange={(e) => setLocation(e.target.value)}
>
    <option value="">All Locations</option>

    {locations.map((loc) => (
        <option key={loc} value={loc}>
            {loc}
        </option>
    ))}
</select>

</div>

</div>





<div className="table-wrapper">

    <table className="directory-table">
        <thead>
    <tr>
        <th style={{ width: "40px" }}>
            <input type="checkbox" style={{ cursor: "pointer" }} />
        </th>

        <th>Property Profiling Context</th>
        <th>Asset Type</th>
        <th>Geographic Location</th>
        <th>Account Landlord</th>
        <th>Valuation Rate</th>
        <th>Status Track</th>

        <th style={{ textAlign: "right" }}>
            Action Row Block
        </th>
    </tr>
</thead>


<tbody>

{data.properties.length > 0 ? (

    data.properties.map((property) => (

        <tr
            key={property.id}
            className="property-row"
            data-status={property.status.toLowerCase()}
            data-type={property.property_type.toLowerCase()}
            data-location={`${property.location.toLowerCase()} ${property.district.toLowerCase()}`}
        >

            <td>
                <input
                    type="checkbox"
                    style={{ cursor: "pointer" }}
                />
            </td>

            <td>

                <div
                    style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "10px",
                    }}
                >

                    {property.image ? (

                        <img
                            src={`http://127.0.0.1:8001${property.image}`}
                            style={{
                                width: "44px",
                                height: "32px",
                                objectFit: "cover",
                                borderRadius: "6px",
                                background: "#f1f5f9",
                            }}
                        />

                    ) : (

                        <div
                            style={{
                                width: "44px",
                                height: "32px",
                                background: "#f1f5f9",
                                borderRadius: "6px",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                fontSize: "0.8rem",
                            }}
                        >
                            📷
                        </div>

                    )}

                    <strong
                        className="target-title-string"
                        style={{
                            color: "#0f172a",
                            fontWeight: "600",
                        }}
                    >
                        {property.title}
                    </strong>

                </div>

            </td>


            <td style={{ textTransform: "capitalize" }}>
    {property.property_type}
</td>

<td>
    {property.location},{" "}
    <span
        style={{
            color: "#94a3b8",
            fontSize: "0.8rem",
        }}
    >
        {property.district}
    </span>
</td>

<td
    className="target-owner-string"
    style={{
        fontSize: "0.85rem",
        fontWeight: "500",
    }}
>
    {property.owner}
</td>

<td>
    <strong style={{ color: "#0f172a" }}>
        ₹{property.price}
    </strong>
    <span
        style={{
            color: "#94a3b8",
            fontSize: "0.75rem",
        }}
    >
        /month
    </span>
</td>

<td>
    <span className={`status-badge ${property.status}`}>
        {property.status_display}
    </span>
</td>

<td style={{ textAlign: "right" }}>
    <button
        className="btn-action-view"
        onClick={() => navigate(`/admin/properties/${property.id}`)}
    >
        👁️ View Details
    </button>
</td>

        </tr>

    ))

) : (

    <tr>

        <td
            colSpan="8"
            style={{
                textAlign: "center",
                padding: "3rem 0",
                color: "#94a3b8",
            }}
        >
            📭 No data records match the active database pooling filters.
        </td>


        



    </tr>

)}

</tbody>

</table>

</div>

</div>

</div>






</div>

    );
}

export default ManageProperties;