

import API from "./axios";

export const getPropertyDetails = (id) =>
    API.get(`/api/properties/${id}/`);