import api from './api';
import AsyncStorage from '@react-native-async-storage/async-storage';

export interface User {
  id: number;
  name: string;
  email: string;
  phone: string;
  role: 'customer' | 'restaurant' | 'rider' | 'admin';
  profile_image?: string;
  address?: string;
  is_active: boolean;
  restaurant?: any;
  riderProfile?: any;
}

export interface LoginData {
  email: string;
  password: string;
}

export interface RegisterData {
  name: string;
  email: string;
  phone: string;
  password: string;
  password_confirmation: string;
  role: 'customer' | 'restaurant' | 'rider';
  restaurant_name?: string;
  restaurant_address?: string;
  restaurant_phone?: string;
  cuisine_type?: string;
  vehicle_type?: string;
  vehicle_number?: string;
  license_number?: string;
}

export const authService = {
  async login(data: LoginData) {
    console.log('Auth service: Sending login request');
    console.log('Auth service: Login data:', { email: data.email });
    
    const response = await api.post('/auth/login', data);
    console.log('Auth service: Login response status:', response.status);
    console.log('Auth service: Login response data:', response.data);
    
    const { token, user } = response.data;
    await AsyncStorage.setItem('auth_token', token);
    await AsyncStorage.setItem('user', JSON.stringify(user));
    return { token, user };
  },

  async register(data: RegisterData) {
    const response = await api.post('/auth/register', data);
    const { token, user } = response.data;
    await AsyncStorage.setItem('auth_token', token);
    await AsyncStorage.setItem('user', JSON.stringify(user));
    return { token, user };
  },

  async logout() {
    try {
      await api.post('/auth/logout');
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      await AsyncStorage.removeItem('auth_token');
      await AsyncStorage.removeItem('user');
    }
  },

  async getMe() {
    const response = await api.get('/auth/me');
    const user = response.data;
    await AsyncStorage.setItem('user', JSON.stringify(user));
    return user;
  },

  async getStoredUser(): Promise<User | null> {
    const userStr = await AsyncStorage.getItem('user');
    return userStr ? JSON.parse(userStr) : null;
  },

  async getStoredToken(): Promise<string | null> {
    return await AsyncStorage.getItem('auth_token');
  },

  async storeUser(user: User): Promise<void> {
    await AsyncStorage.setItem('user', JSON.stringify(user));
  },
};
