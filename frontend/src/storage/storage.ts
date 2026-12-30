import AsyncStorage from '@react-native-async-storage/async-storage';
import { User } from '../types/user';

const TOKEN_KEY = 'auth_token';
const USER_KEY = 'user_data';

let cachedToken: string | null | undefined = undefined;
let cachedUser: User | null | undefined = undefined;

export const saveToken = async (token: string): Promise<void> => {
  cachedToken = token;
  try {
    await AsyncStorage.setItem(TOKEN_KEY, token);
  } catch (error) {
    console.error('Error saving token', error);
  }
};

export const getToken = async (): Promise<string | null> => {
  if (cachedToken !== undefined) {
    return cachedToken;
  }
  try {
    cachedToken = await AsyncStorage.getItem(TOKEN_KEY);
    return cachedToken;
  } catch (error) {
    console.error('Error getting token', error);
    return null;
  }
};

export const removeToken = async (): Promise<void> => {
  cachedToken = null;
  try {
    await AsyncStorage.removeItem(TOKEN_KEY);
  } catch (error) {
    console.error('Error removing token', error);
  }
};

export const saveUser = async (user: User): Promise<void> => {
  cachedUser = user;
  try {
    await AsyncStorage.setItem(USER_KEY, JSON.stringify(user));
  } catch (error) {
    console.error('Error saving user', error);
  }
};

export const getUser = async (): Promise<User | null> => {
  if (cachedUser !== undefined) {
    return cachedUser;
  }
  try {
    const userData = await AsyncStorage.getItem(USER_KEY);
    cachedUser = userData ? JSON.parse(userData) : null;
    return cachedUser ?? null;
  } catch (error) {
    console.error('Error getting user', error);
    return null;
  }
};

export const removeUser = async (): Promise<void> => {
  cachedUser = null;
  try {
    await AsyncStorage.removeItem(USER_KEY);
  } catch (error) {
    console.error('Error removing user', error);
  }
};

export const clearStorage = async (): Promise<void> => {
  cachedToken = null;
  cachedUser = null;
  try {
    await AsyncStorage.removeItem(TOKEN_KEY);
    await AsyncStorage.removeItem(USER_KEY);
  } catch (error) {
    console.error('Error clearing storage', error);
  }
};
