
import axios from "axios";

const API_URL =
  `${import.meta.env.VITE_API_URL || "http://localhost:5000/api"}/jobs`;

// Get all jobs from MongoDB
export const getJobs = async () => {
  const response = await axios.get(API_URL);
  return response.data;
};

// Add a job (Admin only)
export const addJob = async (job, token) => {
  const response = await axios.post(API_URL, job, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return response.data;
};

// Update a job (Admin only)
export const updateJob = async (id, job, token) => {
  const response = await axios.put(`${API_URL}/${id}`, job, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return response.data;
};

// Delete a job (Admin only)
export const deleteJob = async (id, token) => {
  const response = await axios.delete(`${API_URL}/${id}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return response.data;
};
