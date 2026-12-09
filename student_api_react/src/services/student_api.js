import axios from 'axios';

const API_URL = 'https://api-project-server-2.onrender.com/api/students';

// Get all students
export const get_students = () => {
    return axios.get(API_URL);
};

// Get one student using ID
export const get_student = (id) => {
    return axios.get(`${API_URL}/${id}`);
};

// Add a new student
export const add_student = (student_data) => {
    return axios.post(API_URL, student_data);
};

// Update student details
export const update_student = (id, student_data) => {
    return axios.put(`${API_URL}/${id}`, student_data);
};

// Partially update student details
export const patch_student = (id, student_data) => {
    return axios.patch(`${API_URL}/${id}`, student_data);
};

// Delete a student
export const delete_student = (id) => {
    return axios.delete(`${API_URL}/${id}`);
};