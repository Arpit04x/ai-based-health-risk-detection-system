import axios from 'axios';

// Base URL for the backend API
const API_BASE_URL = 'http://localhost:8000';

/**
 * API service for health risk prediction
 */
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

/**
 * Submit health data for risk prediction
 * @param {Object} healthData - Health data object
 * @returns {Promise} API response with prediction results
 */
export const predictHealthRisk = async (healthData) => {
  try {
    const response = await api.post('/predict', healthData);
    return response.data;
  } catch (error) {
    // Handle error and throw with meaningful message
    if (error.response) {
      // Server responded with error status
      throw new Error(error.response.data?.message || 'Failed to get prediction');
    } else if (error.request) {
      // Request made but no response received
      throw new Error('Unable to connect to the server. Please check if the backend is running.');
    } else {
      // Error in request setup
      throw new Error(error.message || 'An unexpected error occurred');
    }
  }
};

export default api;

