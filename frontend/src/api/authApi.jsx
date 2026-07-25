// import axios from "axios";

// const API = axios.create({
//     baseURL: "http://127.0.0.1:8001",
//     withCredentials: true,
// });

// export const login = (data) => {
//     return API.post("/login/", data);
// };

// export const logout = () => {
//     return API.post("/logout/");
// };

// export const getCurrentUser = () => {
//     return API.get("/api/me/");
// };

// export default API;

import API from "./axios";

export const login = (data) => API.post("/login/", data);

export const logout = () => API.post("/logout/");

export const getCurrentUser = () => API.get("/api/me/");