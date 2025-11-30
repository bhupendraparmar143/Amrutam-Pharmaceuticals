import axios from 'axios';

// Update this URL to match your backend server
const API_BASE_URL = 'http://localhost:3000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Auth API
export const authAPI = {
  login: async (email, password, userType) => {
    const response = await api.post('/auth/login', {
      email,
      password,
      userType,
    });
    return response.data;
  },
};

// Doctor API
export const doctorAPI = {
  getAppointments: async (doctorId) => {
    const response = await api.get(`/doctor/appointments?doctorId=${doctorId}`);
    return response.data;
  },
  getPendingCalls: async () => {
    const response = await api.get('/doctor/pending-calls');
    return response.data;
  },
  startCall: async (callId, doctorId) => {
    const response = await api.post('/doctor/start-call', {
      callId,
      doctorId,
    });
    return response.data;
  },
};

// Consumer API
export const consumerAPI = {
  getDoctors: async () => {
    const response = await api.get('/consumer/doctors');
    return response.data;
  },
  requestCall: async (doctorId, consumerId) => {
    const response = await api.post('/consumer/request-call', {
      doctorId,
      consumerId,
    });
    return response.data;
  },
};

// Zego API
export const zegoAPI = {
  getToken: async (userId, roomId) => {
    const response = await api.post('/zego/token', {
      userId,
      roomId,
    });
    return response.data;
  },
};

// Call API
export const callAPI = {
  getHistory: async (userId, userType) => {
    const response = await api.get(
      `/calls/history?userId=${userId}&userType=${userType}`
    );
    return response.data;
  },
  endCall: async (callId) => {
    const response = await api.post('/calls/end', { callId });
    return response.data;
  },
};

export default api;

