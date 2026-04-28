import { create } from 'zustand';
import api from '../lib/axios';

const useAuthStore = create((set) => ({
  user: null,
  token: localStorage.getItem('auth_token') || null,
  isLoading: !!localStorage.getItem('auth_token'),
  error: null,
  message: null, // Added for general messages, including verification success

  fetchUser: async () => {
    const token = localStorage.getItem('auth_token');
    if (!token) {
      set({ user: null, token: null, isLoading: false, error: null });
      return;
    }

    try {
      set({ isLoading: true, error: null });
      const response = await api.get('/me');
      set({ user: response.data, isLoading: false });
    } catch (error) {
      const errorMsg =
        error.response?.data?.message ||
        (!error.response
          ? 'Cannot reach the server (API). Start the backend on http://127.0.0.1:8000.'
          : 'Session expired. Please sign in again.');
      set({ user: null, token: null, isLoading: false });
      localStorage.removeItem('auth_token');
      set({ error: errorMsg });
    }
  },

  login: async (credentials) => {
    try {
      set({ isLoading: true, error: null });
      const response = await api.post('/login', credentials);
      const { user, token } = response.data;
      localStorage.setItem('auth_token', token);
      set({ user, token, isLoading: false });
      return { success: true };
    } catch (error) {
      const errorMsg =
        error.response?.data?.message ||
        (!error.response
          ? 'Cannot reach the server (API). Start the backend on http://127.0.0.1:8000 and try again.'
          : 'Login failed');
      set({ error: errorMsg, isLoading: false });
      return { success: false, message: errorMsg };
    }
  },

  register: async (data) => {
    try {
      set({ isLoading: true, error: null });
      await api.post('/register', data);
      set({ isLoading: false });
      return { success: true };
    } catch (error) {
      const errorMsg = error.response?.data?.message || 'Registration failed';
      const validationErrors = error.response?.data?.errors || null;
      set({ error: errorMsg, isLoading: false });
      return { success: false, message: errorMsg, errors: validationErrors };
    }
  },

  logout: async () => {
    try {
      await api.post('/logout');
    } finally {
      localStorage.removeItem('auth_token');
      set({ user: null, token: null });
      window.location.href = '/login';
    }
  },

  clearError: () => set({ error: null }),

  submitVerification: async (formData) => {
    set({ isLoading: true, error: null });
    try {
      const response = await api.post('/verification/submit', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      set({ user: response.data.user, isLoading: false, message: response.data.message });
      return response.data;
    } catch (error) {
      set({
        error: error.response?.data?.message || 'Error submitting verification',
        isLoading: false,
      });
      throw error;
    }
  },
}));

export default useAuthStore;
