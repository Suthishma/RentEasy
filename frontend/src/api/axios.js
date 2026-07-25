import axios from "axios";

function getCookie(name) {
    let cookieValue = null;

    if (document.cookie && document.cookie !== "") {
        const cookies = document.cookie.split(";");

        for (let cookie of cookies) {
            cookie = cookie.trim();

            if (cookie.startsWith(name + "=")) {
                cookieValue = decodeURIComponent(cookie.substring(name.length + 1));
                break;
            }
        }
    }

    return cookieValue;
}

const API = axios.create({
    baseURL: "http://127.0.0.1:8001",
    withCredentials: true,
});

API.interceptors.request.use((config) => {
    const csrfToken = getCookie("csrftoken");

    if (csrfToken) {
        config.headers["X-CSRFToken"] = csrfToken;
    }

    return config;
});


API.interceptors.response.use(

    (response) => response,

    (error) => {

        if (error.response?.status === 403) {

            window.location.href = "/admin/access-denied";

        }

        return Promise.reject(error);

    }

);

export default API;