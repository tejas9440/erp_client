import axiosInstance from "../../utils/axiosInstance";

export const loginApi = async (credentials) => {
	const response = await axiosInstance.post("auth/login", credentials);
	return response.data;
};

export const getprofileApi = async () => {
	const response = await axiosInstance.get("auth/profile");
	return response.data;
};
