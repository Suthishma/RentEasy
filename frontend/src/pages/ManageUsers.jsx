import { useEffect, useState } from "react";
import { getUsers,getLocations } from "../api/adminApi";
import { Link } from "react-router-dom";
import { Navigate } from "react-router-dom";
import { useNavigate } from "react-router-dom";
function ManageUsers() {

    const [data, setData] = useState(null);
    const [status, setStatus] = useState("all");
    const [sort, setSort] = useState("");
    const [location, setLocation] = useState("");
    const [locations, setLocations] = useState([]);
    const navigate = useNavigate();


    useEffect(() => {
        loadLocations();
    }, []);

    useEffect(() => {
        loadUsers();
    }, [status, sort, location]);

    const loadUsers = async () => {

        try {

            const res = await getUsers(status,sort,location);

            console.log(res.data);

            setData(res.data);

        }

        catch (err) {

            console.log(err);

        }

    };

    const loadLocations = async () => {
    try {
        const res = await getLocations();
        setLocations(res.data);
    } catch (err) {
        console.log(err);
    }
};

    if (!data) {

        return <h3>Loading...</h3>;

    }

    return (
    <>
        <div className="page-header">
            <div className="page-header-left">
                <h1>Manage Users</h1>

                <p>
                    View, search, block, and manage registered platform users
                </p>
            </div>
        </div>

<div
    className="stats-grid"
    style={{ gridTemplateColumns: "repeat(4,1fr)" }}
>
    <div className="stat-card blue">
        <div className="stat-icon">👥</div>
        <div className="stat-value">{data.total_users}</div>
        <div className="stat-label">Total Users</div>
    </div>

    <div className="stat-card green">
        <div className="stat-icon">✅</div>
        <div className="stat-value">{data.active_users}</div>
        <div className="stat-label">Active Users</div>
    </div>

    <div className="stat-card red">
        <div className="stat-icon">🚫</div>
        <div className="stat-value">{data.blocked_users}</div>
        <div className="stat-label">Blocked Users</div>
    </div>

    <div className="stat-card amber">
        <div className="stat-icon">🆕</div>
        <div className="stat-value">{data.new_this_month}</div>
        <div className="stat-label">New This Month</div>
    </div>
</div>





<div className="card">

    <div className="card-header">

        <div className="filter-bar">

            <div className="tab-pills">

            <button
            className={status === "all" ? "tab-pill active" : "tab-pill"}
            onClick={() => setStatus("all")}
        >
            All Users
        </button>

        <button
        className={status === "active" ? "tab-pill active" : "tab-pill"}
        onClick={() => setStatus("active")}
    >
        Active
    </button>

        <button
        className={status === "blocked" ? "tab-pill active" : "tab-pill"}
        onClick={() => setStatus("blocked")}
    >
        Blocked
    </button>

</div>

    <select
        className="filter-select"
        value={sort}
        onChange={(e) => setSort(e.target.value)}
    >
        <option value="">Sort By</option>
        <option value="newest">Newest</option>
        <option value="oldest">Oldest</option>
        <option value="az">A-Z</option>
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

        <div className="card-actions">

            <span className="badge badge-gray">
                Showing {data.total_users} users
            </span>

        </div>

    </div>


    <div className="table-wrap">

    <table>

        <thead>

            <tr>

                <th>
                    <input
                        type="checkbox"
                        id="selectAll"
                        style={{ cursor: "pointer" }}
                    />
                </th>

                <th>User</th>

                <th>Location</th>

                <th>Bookings</th>

                <th>Reviews</th>

                <th>Joined</th>

                <th>Status</th>

                <th>Actions</th>

            </tr>

        </thead>

        <tbody>

    {data.users.length > 0 ? (

        data.users.map((item) => (

            <tr key={item.id}>

                <td>
                    <input type="checkbox" />
                </td>

                <td>

                    <div className="user-cell">

                        <div className="user-avatar">
                            {item.full_name?.charAt(0).toUpperCase()}
                        </div>

                        <div>

                            <div className="user-name">
                                {item.full_name}
                            </div>

                            <div className="user-email">
                                {item.email}
                            </div>

                        </div>

                    </div>

                </td>

                <td>
                    {item.location || "Not Set"}
                </td>

                <td>
                    {item.booking_count}
                </td>

                <td>
                    {item.review_count}
                </td>

                <td>
                    {item.date_joined}
                </td>

                <td>

                    {item.is_active ? (

                        <span className="badge badge-green">
                            Active
                        </span>

                    ) : (

                        <span className="badge badge-red">
                            Blocked
                        </span>

                    )}

                </td>

                <td>

                    <button
                        className="btn btn-primary"
                        onClick={() => navigate(`/admin/user-detail/${item.id}`)}
                    >
                        View
                    </button>

                </td>

            </tr>

        ))

    ) : (

        <tr>

            <td colSpan="8" style={{ textAlign: "center" }}>
                No users found
            </td>

        </tr>

    )}

</tbody>

    </table>

</div>



</div>




    </>
);

}

export default ManageUsers;