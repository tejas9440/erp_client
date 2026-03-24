import axiosInstance from "../../utils/axiosInstance";

export const createtaskAPI = async (payload) => {
    const response = await axiosInstance.post("tasks", payload);
    return response.data;
};

export const updatetaskAPI = async (payload) => {
    const response = await axiosInstance.put(`tasks/${payload?.id}`, payload?.data);
    return response.data;
};


export const gettaskAPI = async (id) => {
    const response = await axiosInstance.get(`tasks/single/${id}`);
    return response.data;
};

export const getmytasksAPI = async () => {
    const response = await axiosInstance.get("tasks");
    return response.data;
};

export const starttaskAPI = async (id) => {
    const response = await axiosInstance.put(`tasks/start/${id}`);
    return response.data;
};

export const holdtaskAPI = async (payload) => {

    const response = await axiosInstance.put(`tasks/hold/${payload?.userTaskId}`, {
        reason: payload?.holdReason
    });
    return response.data;
};

export const resumetaskAPI = async (id) => {
    const response = await axiosInstance.put(`tasks/resume/${id}`);
    return response.data;
};

export const completetaskAPI = async (id) => {
    const response = await axiosInstance.put(`tasks/complete/${id}`);
    return response.data;
};

export const reassigntaskAPI = async (userTaskId, newUsers) => {
    const response = await axiosInstance.put(`tasks/reassign/${userTaskId}`, { newUsers });
    return response.data;
};

export const getmygiventaskAPI = async () => {
    const response = await axiosInstance.get(`tasks/me`);
    return response.data;
};

export const gethistoryAPI = async (id, userid) => {
    const response = await axiosInstance.post(`tasks/history/${id}`, { userid });
    return response.data;
};

export const getalltaskforadminAPI = async () => {
    const response = await axiosInstance.get(`admin/tasks`);
    return response.data;
};

export const addcomment = async (payload) => {
    const response = await axiosInstance.post(`tasks/comment`, payload);
    return response.data;
};

export const getcomment = async (id) => {
    const response = await axiosInstance.get(`tasks/comment/${id}`);
    return response.data;
};


export const getadminfilter = async (queryString = '') => {
    const response = await axiosInstance.get(`tasks/adminfilter${queryString}`);
    return response.data;
};

export const myfilter = async (queryString = '') => {
    const response = await axiosInstance.get(`tasks/myfilter${queryString}`);
    return response.data;
};

export const mygivenfilter = async (queryString = '') => {
    const response = await axiosInstance.get(`tasks/mygivenfilter${queryString}`);
    return response.data;
};


export const reopentask = async (id) => {
    console.log(id,"in apiii");
    const response = await axiosInstance.put(`tasks/reopen`,{id});
    return response.data;
};  


export const reopentaskfromoverdue = async (payload) => {
    // console.log(id,"in apiii");
    const response = await axiosInstance.put(`tasks/reopenfromoverdue`,payload);
    return response.data;
};  