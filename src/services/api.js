import axios from 'axios';

// Your deployed backend URL
const API_BASE_URL = 'https://flipr-backend-fjq7.onrender.com/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Projects API
export const getProjects = async () => {
  try {
    const response = await api.get('/projects');
    // Extract data from response (backend sends {success, data})
    return Array.isArray(response.data.data) ? response.data.data : [];
  } catch (error) {
    console.error('Error fetching projects:', error);
    return [];
  }
};

// Clients API
export const getClients = async () => {
  try {
    const response = await api.get('/clients');
    // Extract data from response (backend sends {success, data})
    return Array.isArray(response.data.data) ? response.data.data : [];
  } catch (error) {
    console.error('Error fetching clients:', error);
    return [];
  }
};

// Contact Form API
export const submitContactForm = async (formData) => {
  try {
    const response = await api.post('/contact', formData);
    return response.data;
  } catch (error) {
    console.error('Error submitting contact form:', error);
    throw error;
  }
};

// Newsletter API
export const subscribeNewsletter = async (email) => {
  try {
    const response = await api.post('/newsletter', { email });
    return response.data;
  } catch (error) {
    console.error('Error subscribing to newsletter:', error);
    throw error;
  }
};

export default api;