import axios from 'axios';

// Update this base URL with your backend URL
const API_BASE_URL = 'https://flipr-backend-fjq7.onrender.com/';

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
    // This handles both response formats
    const data = response.data;
    return Array.isArray(data) ? data : (data.projects || []);
  } catch (error) {
    console.error('Error fetching projects:', error);
    throw error;
  }
};

// Clients API
export const getClients = async () => {
  try {
    const response = await api.get('/clients');
    return response.data;
  } catch (error) {
    console.error('Error fetching clients:', error);
    throw error;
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