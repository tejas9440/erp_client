import axios from "axios";

const BASE_URL = "http://localhost:5000/api/";
// const BASE_URL = "https://server-lxmi.onrender.com/api/";


// Create instance
const axiosInstance = axios.create({
	baseURL: BASE_URL,
	headers: {
		"Content-Type": "application/json",
	},
});

// Add auth token if exists
axiosInstance.interceptors.request.use(
	(config) => {
		const token = localStorage.getItem("token");
		if (token) {
			config.headers["Authorization"] = `Bearer ${token}`;
		}
		return config;
	},
	(error) => Promise.reject(error)
);

// Add response interceptor to handle 401 errors
axiosInstance.interceptors.response.use(
	(response) => response, // just return successful responses
	(error) => {
		if (error.response && error.response.status === 401) {
			// Clear token and logout
			localStorage.removeItem("token");

			// Optional: clear other user-related info if stored
			localStorage.removeItem("user");
			
			// Redirect to login page (or trigger logout logic)
			window.location.href = "/login"; // change to your actual login route
		}
		return Promise.reject(error);
	}
);

export default axiosInstance;
