// src/api/notes.js
import axiosInstance from "../../utils/axiosInstance";

// Create a new note
export const createNote = async (data) => {
  const response = await axiosInstance.post("notes", data);
  return response.data;
};

// Get all notes
export const getAllNotes = async () => {
  const response = await axiosInstance.get("notes");
  return response.data.data;
};

// Get a note by ID
export const getNoteById = async (id) => {
  const response = await axiosInstance.get(`notes/${id}`);
  return response.data;
};

// Update a note by ID
export const updateNote = async (id, data) => {
  const response = await axiosInstance.put(`notes/${id}`, data);
  return response.data;
};

// Delete a note by ID
export const deleteNote = async (id) => {
  const response = await axiosInstance.delete(`notes/${id}`);
  return response.data;
};
