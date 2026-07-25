

import API from "./axios";

export const createBooking = (propertyId, bookingData) => {
    return API.post(`/booking/${propertyId}/`, bookingData);
};