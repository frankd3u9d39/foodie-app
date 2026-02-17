import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

// For testing on physical device, use your local IP address
// Find your IP: Run 'ipconfig' in Command Prompt and look for IPv4 Address
const API_URL = 'http://10.224.157.1:8000/api';

// For Android emulator, use 10.0.2.2 instead of localhost
// const API_URL = 'http://10.0.2.2:8000/api';

// For iOS simulator, use localhost
// const API_URL = 'http://127.0.0.1:8000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
  timeout: 10000, // 10 second timeout
});

// Request interceptor to add token
api.interceptors.request.use(
  async (config) => {
    const token = await AsyncStorage.getItem('auth_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (error.response?.status === 401) {
      await AsyncStorage.removeItem('auth_token');
      await AsyncStorage.removeItem('user');
    }
    return Promise.reject(error);
  }
);

// Profile update with image upload
export const updateProfile = async (data: {
  name?: string;
  email?: string;
  phone?: string;
  address?: string;
  profile_image?: string;
}) => {
  const formData = new FormData();
  
  if (data.name) formData.append('name', data.name);
  if (data.email) formData.append('email', data.email);
  if (data.phone) formData.append('phone', data.phone);
  if (data.address) formData.append('address', data.address);
  
  // Handle image upload
  if (data.profile_image && (data.profile_image.startsWith('file://') || data.profile_image.startsWith('content://'))) {
    const uriParts = data.profile_image.split('.');
    const fileType = uriParts[uriParts.length - 1];
    
    formData.append('profile_image', {
      uri: data.profile_image,
      name: `profile.${fileType}`,
      type: `image/${fileType}`,
    } as any);
  }
  
  const token = await AsyncStorage.getItem('auth_token');
  
  return axios.post(`${API_URL}/auth/update-profile`, formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
      'Authorization': `Bearer ${token}`,
      'Accept': 'application/json',
    },
  });
};

export default api;
