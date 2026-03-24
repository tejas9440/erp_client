import axiosInstance from "../../utils/axiosInstance";

// export const createuserAPI = async (payload) => {
//     const response = await axiosInstance.post(`users`, payload);
//     return response.data;
// };

export const createuserAPI = async (formData) => {
    const response = await axiosInstance.post("users", formData, {
        headers: { "Content-Type": "multipart/form-data" },
    });

    return response.data;
};


export const getsingleuserAPI = async (id) => {
    const response = await axiosInstance.get(`users/${id}`);
    return response.data;
};


export const updateuserAPI = async (payload) => {
    const response = await axiosInstance.put(`users/${payload?.id}`, payload?.formData, {
        headers: { "Content-Type": "multipart/form-data" },
    });

    return response.data;
};


export const addadressAPI = async (payload) => {
    const response = await axiosInstance.post(`users/address`, payload,);
    return response.data;
};

export const createsalaryAPI = async (payload) => {
    const response = await axiosInstance.post(`users/salary`, payload);
    return response.data;
};

export const getsalaryAPI = async (payload) => {
    const response = await axiosInstance.get(`users/salary/${payload}`);
    return response.data;
};

export const updatesalaryAPI = async (payload) => {
    const response = await axiosInstance.put(`users/updatesalary`, payload);
    return response.data;
};

export const adddocumentAPI = async (payload) => {
    const response = await axiosInstance.post(`users/documents`, payload, {
        headers: { "Content-Type": "multipart/form-data" },
    });
    return response.data;
};

export const getdocumentsAPI = async (payload) => {
    const response = await axiosInstance.put(`users/documents`, { userId: payload });
    return response.data;
};


export const getprofileAPI = async (payload) => {
    const response = await axiosInstance.put(`users/profile`, { userId: payload });
    return response.data;
};

export const deletedocumentsAPI = async (id) => {
    console.log(id);
    const response = await axiosInstance.delete(`users/documents/${id}`);
    return response.data;
};


export const getusersloadAPI = async (id, month, year) => {
    if (!id) throw new Error("Faculty ID is required");

    // Build query params
    const query = new URLSearchParams({ id });
    if (month) query.append("month", month);
    if (year) query.append("year", year);

    const url = `admin/user/load?${query.toString()}`; // use query string, not path param

    const response = await axiosInstance.get(url);
    return response.data;
};
