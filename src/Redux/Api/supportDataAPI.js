import axiosInstance from "../../utils/axiosInstance";

export const getfacultiesApi = async () => {
	const response = await axiosInstance.get("users");
	return response.data;
};

export const getdepartmentsApi = async () => {
	const response = await axiosInstance.get("admin/department");
	return response.data;
};

export const getdesignationsApi = async () => {
	const response = await axiosInstance.get("admin/designation");
	return response.data;
};

export const getstafftypesApi = async () => {
	const response = await axiosInstance.get("admin/stafftype");
	return response.data;
};

export const getshiftsApi = async () => {
	const response = await axiosInstance.get("admin/shift");
	return response.data;
};

export const getcategoryApi = async () => {
	const response = await axiosInstance.get("category");
	return response.data;
};



export const createstafftypeAPI = async ({ values, type }) => {
	const endpoint = type === "category" ? `${type}` : `admin/${type}`;

	const response = await axiosInstance.post(endpoint, values)
	return response.data
}

export const updatestafftypeAPI = async ({ id, values, type }) => {
	const endpoint = type === "category" ? `${type}` : `admin/${type}`;

	const response = await axiosInstance.put(`${endpoint}/${id}`, values)
	return response.data
}

export const deletestafftypeAPI = async ({ id, type }) => {
	const endpoint = type === "category" ? `${type}` : `admin/${type}`;

	const response = await axiosInstance.delete(`${endpoint}/${id}`)
	return response
}