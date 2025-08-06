import axios from 'axios';
import type { AxiosResponse } from 'axios';
import type { CreateNoteData, UpdateNoteData, ApiResponse, User, Note } from '../types';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

// Create axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true,
});

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor to handle auth errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Auth API
export const authAPI = {
  getCurrentUser: (): Promise<AxiosResponse<ApiResponse<User>>> =>
    api.get('/auth/me'),

  logout: (): Promise<AxiosResponse<ApiResponse>> =>
    api.post('/auth/logout'),

  updatePreferences: (preferences: Partial<User['preferences']>): Promise<AxiosResponse<ApiResponse<User>>> =>
    api.put('/auth/preferences', preferences),
};

// Notes API
export const notesAPI = {
  getNotes: (params?: {
    page?: number;
    limit?: number;
    category?: string;
    search?: string;
    sortBy?: string;
    sortOrder?: string;
  }): Promise<AxiosResponse<ApiResponse<Note[]>>> =>
    api.get('/notes', { params }),

  getArchivedNotes: (): Promise<AxiosResponse<ApiResponse<Note[]>>> =>
    api.get('/notes/archived'),

  getNote: (id: string): Promise<AxiosResponse<ApiResponse<Note>>> =>
    api.get(`/notes/${id}`),

  createNote: (noteData: CreateNoteData): Promise<AxiosResponse<ApiResponse<Note>>> =>
    api.post('/notes', noteData),

  updateNote: (id: string, noteData: UpdateNoteData): Promise<AxiosResponse<ApiResponse<Note>>> =>
    api.put(`/notes/${id}`, noteData),

  deleteNote: (id: string): Promise<AxiosResponse<ApiResponse>> =>
    api.delete(`/notes/${id}`),

  togglePin: (id: string): Promise<AxiosResponse<ApiResponse<Note>>> =>
    api.patch(`/notes/${id}/pin`),

  toggleArchive: (id: string): Promise<AxiosResponse<ApiResponse<Note>>> =>
    api.patch(`/notes/${id}/archive`),

  getStats: (): Promise<AxiosResponse<ApiResponse>> =>
    api.get('/notes/stats/overview'),
};

export default api;
