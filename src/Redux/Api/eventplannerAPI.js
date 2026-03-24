import axiosInstance from "../../utils/axiosInstance";

// Create a new planner
export const createplannerAPI = async (data) => {
    const response = await axiosInstance.post("eventplanner", data);

    return response.data;
};

export const getplannerAPI = async () => {
    const response = await axiosInstance.get("eventplanner");

    return response.data;
};

export const updateplannerAPI = async ({ id, data }) => {
    const response = await axiosInstance.put(`eventplanner/${id}`, data);

    return response.data;
};