import { api } from './client';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const login = async (email, password) => {
  const res = await api.post('/api/auth/login', { email, password });
  await AsyncStorage.setItem('token', res.data.token);
  return res.data;
};

export const register = async (email, password, role) => {
  const res = await api.post('/api/auth/register', { email, password, role });
  return res.data;
};
