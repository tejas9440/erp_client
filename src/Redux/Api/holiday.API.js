import axiosInstance from "../../utils/axiosInstance"


export const createHolidayAPI = async (payload) => {

    const response = await axiosInstance.post("holiday", payload)
    return response

}


export const getHolidayAPI = async () => {

    const response = await axiosInstance.get("holiday")
    return response

}


export const updateHolidayAPI = async ({ payload, id }) => {

    const response = await axiosInstance.put(`holiday/${id}`, payload)
    return response

}


export const deleteHolidayAPI = async (id) => {

    const response = await axiosInstance.delete(`holiday/${id}`)
    return response

}