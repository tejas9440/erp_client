import axiosInstance from "../../utils/axiosInstance";

export const createprojectAPI = async (payload) => {
    const response = await axiosInstance.post("project", payload, {
        headers: { "Content-Type": "multipart/form-data" }
    });
    return response.data;
};

export const getprojectbyid = async (id) => {
    const response = await axiosInstance.get(`project/${id}`);
    return response.data;
};

export const getallprojects = async () => {
    const response = await axiosInstance.get(`project`);
    return response.data;
};



export const updateproject = async (id, updatedData) => {
    const response = await axiosInstance.put(`project/${id}`, updatedData, {
        headers: { "Content-Type": "multipart/form-data" }
    });
    return response.data;
};


export const filterProject = async (query) => {
    const response = await axiosInstance.get(`project/filter/${query}`);
    return response.data;
};


export const createeventtAPI = async (payload) => {
    const response = await axiosInstance.post("event", payload, {
        headers: { "Content-Type": "multipart/form-data" }
    });
    return response.data;
};

export const updateeventtAPI = async (id, updatedData) => {
    const response = await axiosInstance.put(`event/${id}`, updatedData, {
        headers: { "Content-Type": "multipart/form-data" }
    });
    return response.data;
};

export const getallevents = async () => {
    const response = await axiosInstance.get(`event`);
    return response.data;
};


export const getboth = async () => {
    const response = await axiosInstance.get(`event/eventsandprojects`);
    return response.data;
};


export const geteventbyid = async (id) => {
    const response = await axiosInstance.get(`event/${id}`);
    return response.data;
};