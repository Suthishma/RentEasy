import { useEffect, useState } from "react";
import { getAdminProfile } from "../api/adminApi";

function AdminProfile() {

    const [profile, setProfile] = useState(null);

    useEffect(() => {
        loadProfile();
    }, []);

    const loadProfile = async () => {

        try {

            const res = await getAdminProfile();

            setProfile(res.data);

        } catch (err) {

            console.log(err);

        }

    };

    if (!profile) return <h3>Loading...</h3>;

   return (

<div
    className="card"
    style={{
        padding: "24px",
        maxWidth: "700px",
    }}
>

    <h2>
        Admin Information
    </h2>

    <div
        style={{
            marginTop: "20px",
        }}
    >

        <p>

            <strong>
                Username:
            </strong>

            {" "}
            {profile.username}

        </p>

        <p>

            <strong>
                Email:
            </strong>

            {" "}
            {profile.email}

        </p>

        <p>

            <strong>
                Role:
            </strong>

            {" "}
            {profile.role}

        </p>

        <p>

            <strong>
                Date Joined:
            </strong>

            {" "}
            {profile.date_joined}

        </p>

        <p>

            <strong>
                Last Login:
            </strong>

            {" "}
            {profile.last_login || "Never"}

        </p>

    </div>

</div>

);

}

export default AdminProfile;