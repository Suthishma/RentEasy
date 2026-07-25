import { createContext, useContext, useEffect, useState } from "react";
import { getCurrentUser } from "../api/authApi";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {

    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    const fetchUser = async () => {

        try {

            const res = await getCurrentUser();

            if (res.data.authenticated) {
                setUser(res.data);
            } else {
                setUser(null);
            }

        } catch (err) {
            setUser(null);
        }

        setLoading(false);
    };





    

    useEffect(() => {

    fetchUser();

    const handlePageShow = () => {
        fetchUser();
    };

    window.addEventListener("pageshow", handlePageShow);

    return () => {
        window.removeEventListener("pageshow", handlePageShow);
    };

}, []);







    const loginUser = (userData) => {
        setUser(userData);
    };

    const logoutUser = () => {
        setUser(null);
    };

    return (
        <AuthContext.Provider
            value={{
                user,
                loading,
                loginUser,
                logoutUser,
                fetchUser,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);