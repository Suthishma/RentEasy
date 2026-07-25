import API from "./axios";


export const addToWishlist = (id) =>
    API.post(`/api/accounts/wishlist/add/${id}/`);

export const removeFromWishlist = (id) =>
    API.delete(`/api/accounts/wishlist/remove/${id}/`);