import API from "./axios";

export const getAdminDashboard = () =>
    API.get("/api/admin/dashboard/");


export const getUsers = (status,sort,location) =>
    API.get("/api/admin/users/", {
        params: {
            status,
            sort,
            location,
            
        },
    });


export const getUserDetail = (id) =>
    API.get(`/api/admin/user-detail/${id}/`);




export const toggleUserStatus = (id) => {
    return API.put(`/api/admin/users/${id}/toggle/`);
};



export const getOwners = (status, location) =>
    API.get("/api/admin/owners/", {
        params: {
            status,
            location,
        },
    });



export const getOwnerDetail = (id) =>
    API.get(`/api/admin/owner-detail/${id}/`);


export const toggleOwnerStatus = (id) =>
    API.put(`/api/admin/owners/${id}/toggle/`);



export const getProperties = (
    status,
    type,
    location,
    search
) =>
    API.get("/api/admin/properties/", {
        params: {
            status,
            type,
            location,
            search,
        },
    });




export const getPropertyDetail = (id) =>
    API.get(`/api/admin/property-details/${id}/`);




export const updatePropertyStatus = (id, status) =>
    API.put(`/api/admin/property-status/${id}/`, {
        status,
    });



export const getLocations = () =>
    API.get("/api/admin/locations/");



export const getPropertyLocations = () =>
    API.get("/api/admin/property-locations/");


export const getPropertyTypes = () =>
    API.get("/api/admin/property-types/");



export const getBookings = (status) =>
    API.get("/api/admin/bookings/", {
        params: {
            status,
        },
    });



export const getBookingDetail = (id) =>
    API.get(`/api/admin/booking-detail/${id}/`);



export const updateBookingStatus = (id, action) =>
    API.put(`/api/admin/booking-status/${id}/`, {
        action,
    });




export const getAdminProfile = () =>
    API.get("/api/admin/profile/");



export const getChangePassword = () =>
    API.get("/api/admin/change-password/");


export const updateAdminPassword = (data) =>
    API.put("/api/admin/update-password/", data);



export const getAccessDenied = () =>
    API.get("/api/admin/access-denied/");