import React from 'react'
import { useEffect, useState } from "react";
import { getOwners,getLocations } from "../api/adminApi";
import { Link } from "react-router-dom";
import { Navigate } from "react-router-dom";
import { useNavigate } from "react-router-dom";


function ManageOwners() {

    const [data, setData] = useState(null);
    const navigate = useNavigate();
    const [status, setStatus] = useState("all");
    const [location, setLocation] = useState("");
    const [locations, setLocations] = useState([]);

    useEffect(() => {
        loadLocations();
    }, []);

    useEffect(() => {
        loadOwners();
    }, [status,location]);


    const loadOwners = async () => {
        
        try {
            const res = await getOwners(status,location);
            setData(res.data);
        } catch (err) {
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

    if (!data) return <h3>Loading...</h3>;

  return (
    <div>

         <div className="page-header">
      <div className="page-header-left">
        <h1>Manage Owners</h1>
        <p>View, suspend, and manage property owners on the platform</p>
      </div>
    </div>

   
    <div className="stats-grid" style={{ gridTemplateColumns: "repeat(5,1fr)" }}>
      <div className="stat-card green">
        <div className="stat-icon">🏠</div>
        <div className="stat-value" id="totalOwners">{data.total_owners}</div>
        <div className="stat-label">Total Owners</div>
      </div>
     
      <div className="stat-card blue">
        <div className="stat-icon">✅</div>
        <div className="stat-value" id="verifiedOwners">{data.verified_owners}</div>
        <div className="stat-label">Verified Owners</div>
      </div>
      <div className="stat-card red">
        <div className="stat-icon">🚫</div>
        <div className="stat-value" id="suspendedOwners">{data.suspended_owners}</div>
        <div className="stat-label">Suspended</div>
      </div>
      <div className="stat-card purple">
        <div className="stat-icon">🏢</div>
        <div className="stat-value" id="totalProperties">{data.total_properties}</div>
        <div className="stat-label">Total Properties</div>
      </div>
    </div>

    <div className="card">
      <div className="card-header">
        <div className="filter-bar">
          <div className="tab-pills" id="ownerTabs">
            <button
                className={status === "all" ? "tab-pill active" : "tab-pill"}
                onClick={() => setStatus("all")}
            >
                All Owners
            </button>

            <button
                className={status === "verified" ? "tab-pill active" : "tab-pill"}
                onClick={() => setStatus("verified")}
            >
                Verified
            </button>

            <button
                className={status === "suspended" ? "tab-pill active" : "tab-pill"}
                onClick={() => setStatus("suspended")}
            >
                Suspended
            </button>
    
          </div>
            <select
                className="filter-select"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
            >
                <option value="">All Places</option>

                {locations.map((loc) => (
                    <option key={loc} value={loc}>
                        {loc}
                    </option>
                ))}
            </select>
        </div>
      </div>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Owner</th>
              <th>Properties</th>
              <th>Total Bookings</th>
              <th>Location</th>
              <th>Revenue</th>
              <th>Joined</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
                <tbody>

    {data.owners.length > 0 ? (
        data.owners.map((owner) => (

        <tr key={owner.id}>

            <td>
                <div className="user-cell">
                    <div className="user-avatar">
                        {owner.full_name?.charAt(0).toUpperCase()}
                    </div>

                    <div>
                        <div className="user-name">
                            {owner.full_name}
                        </div>

                        <div className="user-email">
                            {owner.email}
                        </div>
                    </div>
                </div>
            </td>

            <td>
                { owner.property_count }
            </td>

            <td>
                {owner.booking_count}
            </td>
            <td>{owner.location || "Not Set"}</td>

            <td>
            
                ₹{owner.revenue}
            </td>
            <td>
                { owner.date_joined}
            </td>

            <td>
                {owner.is_active ? (
                <span className="badge badge-green">
                    Active
                </span>
            ) : (
                <span className="badge badge-red">
                    Suspended
                </span>
            )}
            </td>

            <td>
                <button  onClick={() => navigate(`/admin/owner-detail/${owner.id}`)}
                className="btn btn-ghost btn-sm">
                    View
                </button>
            </td>

        </tr>
        ))

        ) : (

        <tr>
            <td colSpan="7">
                No owners found
            </td>
        </tr>
)}
        


   


        </tbody>
        </table>
      </div>
    </div>
      
    </div>
  
);
}

export default ManageOwners
