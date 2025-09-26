import axios from 'axios';
import { DogRecord, ClassificationResult, DashboardStats, ApiResponse, UploadFormData, CorrectionData } from '@/types';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30000,
});

// Request interceptor
api.interceptors.request.use(
  (config) => {
    console.log(`Making ${config.method?.toUpperCase()} request to ${config.url}`);
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor
api.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    console.error('API Error:', error.response?.data || error.message);
    return Promise.reject(error);
  }
);

export const apiClient = {
  // Upload and classify image
  async uploadImage(formData: FormData): Promise<ApiResponse<ClassificationResult>> {
    const response = await api.post('/upload', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },

  // Get dashboard statistics
  async getStats(): Promise<DashboardStats> {
    const response = await api.get('/api/stats');
    return response.data;
  },

  // Get paginated records
  async getRecords(page = 1, perPage = 20): Promise<{
    records: DogRecord[];
    total: number;
    pages: number;
    current_page: number;
  }> {
    const response = await api.get('/api/records', {
      params: { page, per_page: perPage },
    });
    return response.data;
  },

  // Generate report
  async generateReport(type: 'pdf' | 'csv'): Promise<Blob> {
    const response = await api.get(`/generate_report?type=${type}`, {
      responseType: 'blob',
    });
    return response.data;
  },

  // Download report
  downloadReport(blob: Blob, filename: string) {
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);
  },
};

export default apiClient;
