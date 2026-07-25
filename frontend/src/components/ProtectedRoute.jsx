import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const ProtectedRoute = ({
    children,
    allowedRoles = [],
}) => {

    const { user, loading } = useAuth();

    if (loading) {
        return <h3>Loading...</h3>;
    }

    if (!user) {
        return <Navigate to="/login" replace />;
    }

    // Check role
    // If role is not allowed → show Access Denied page route handling instead of redirecting away
    if (
        allowedRoles.length > 0 &&
        !allowedRoles.includes(user.role)
    ) {
        return <Navigate to="/access-denied"  />;
    }

    return children;
};

export default ProtectedRoute;