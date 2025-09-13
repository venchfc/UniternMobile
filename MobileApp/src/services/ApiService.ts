// API configuration
export const API_BASE_URL = 'https://localhost:7030/api'; // Update this with your ASP.NET API URL

// API service functions
export class ApiService {
  static async get(endpoint: string) {
    try {
      const response = await fetch(`${API_BASE_URL}${endpoint}`);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      return await response.json();
    } catch (error) {
      console.error('API GET error:', error);
      throw error;
    }
  }

  static async post(endpoint: string, data: any) {
    try {
      const response = await fetch(`${API_BASE_URL}${endpoint}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      return await response.json();
    } catch (error) {
      console.error('API POST error:', error);
      throw error;
    }
  }

  static async put(endpoint: string, data: any) {
    try {
      const response = await fetch(`${API_BASE_URL}${endpoint}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      return await response.json();
    } catch (error) {
      console.error('API PUT error:', error);
      throw error;
    }
  }

  static async delete(endpoint: string) {
    try {
      const response = await fetch(`${API_BASE_URL}${endpoint}`, {
        method: 'DELETE',
      });
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      return response.status === 204 ? null : await response.json();
    } catch (error) {
      console.error('API DELETE error:', error);
      throw error;
    }
  }
}

// API endpoints
export const TasksAPI = {
  getTasks: () => ApiService.get('/tasks'),
  getTask: (id: number) => ApiService.get(`/tasks/${id}`),
  createTask: (task: any) => ApiService.post('/tasks', task),
  updateTask: (id: number, task: any) => ApiService.put(`/tasks/${id}`, task),
  deleteTask: (id: number) => ApiService.delete(`/tasks/${id}`),
};

export const ProfileAPI = {
  getProfile: () => ApiService.get('/profile'),
  updateProfile: (profile: any) => ApiService.put('/profile', profile),
};

export const ResumeAPI = {
  getResume: () => ApiService.get('/resume'),
  updateResume: (resume: any) => ApiService.put('/resume', resume),
  analyzeResume: (resume: any) => ApiService.post('/resume/analyze', resume),
  getJobSuggestions: (resume: any) => ApiService.post('/resume/suggestions', resume),
};