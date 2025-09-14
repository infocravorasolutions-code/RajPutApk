import { API_CONFIG, getEndpointUrl, LoginResponse } from '@/constants/api';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import React, { createContext, ReactNode, useContext, useEffect, useState } from 'react';

// ============================================================================
// TYPES AND INTERFACES
// ============================================================================

export interface Employee {
  _id: string;
  name: string;
  email: string;
  empCode: string;
  designation: string;
  category: string;
  shift: string;
  mobile: string;
  address: string;
  isActive: boolean;
  managerId: string;
  uan?: string;
  isWorking?: boolean;
  esic?: string;
  accountNo?: string;
  ifsc?: string;
  image?: string;
  isCreatedByAdmin?: boolean;
  createdBy?: string;
  bankName?: string;
  bankBranch?: string;
  userType?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface AttendanceRecord {
  _id: string;
  employeeId: string;
  stepIn: string;
  stepOut?: string;
  stepInTime?: string;
  stepOutTime?: string;
  stepInImage?: string;
  stepOutImage?: string;
  shift: string;
  status: string;
  address: string;
  latitude: number;
  longitude: number;
  note?: string;
  totalTime?: number;
  createdAt?: string;
  updatedAt?: string;
}

export interface DashboardData {
  employee: Employee;
  attendance: {
    today?: AttendanceRecord;
    statistics: {
      totalDays: number;
      presentDays: number;
      absentDays: number;
      monthPresentDays: number;
    };
    recentRecords: AttendanceRecord[];
  };
}

export interface AuthContextType {
  user: Employee | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => Promise<void>;
}

// ============================================================================
// API CONFIGURATION
// ============================================================================

// Create axios instance using centralized config
export const api = axios.create({
  baseURL: API_CONFIG.BASE_URL,
  timeout: API_CONFIG.TIMEOUT,
  headers: API_CONFIG.HEADERS,
});

// Request interceptor to add auth token
api.interceptors.request.use(
  async (config) => {
    const token = await AsyncStorage.getItem('authToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor to handle errors
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (error.response?.status === 401) {
      await AsyncStorage.removeItem('authToken');
      await AsyncStorage.removeItem('userData');
    }
    return Promise.reject(error);
  }
);

// ============================================================================
// AUTH CONTEXT
// ============================================================================

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<Employee | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    checkAuthStatus();
  }, []);

  const checkAuthStatus = async () => {
    try {
      // Use Promise.all to check both token and userData simultaneously
      const [token, userData] = await Promise.all([
        AsyncStorage.getItem('authToken'),
        AsyncStorage.getItem('userData')
      ]);
      
      if (token && userData) {
        setUser(JSON.parse(userData));
      }
    } catch (error) {
      // Auth check failed, user will need to login
    } finally {
      setIsLoading(false);
    }
  };

  const login = async (email: string, password: string): Promise<boolean> => {
    try {
      const response = await api.post<LoginResponse>(getEndpointUrl('LOGIN'), { email, password });
      
      if (response.data.token && response.data.employee) {
        await AsyncStorage.setItem('authToken', response.data.token);
        await AsyncStorage.setItem('userData', JSON.stringify(response.data.employee));
        setUser(response.data.employee);
        
        return true;
      } else {
        return false;
      }
    } catch (error) {
      return false;
    }
  };

  const logout = async () => {
    await AsyncStorage.removeItem('authToken');
    await AsyncStorage.removeItem('userData');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{
      user,
      isLoading,
      isAuthenticated: !!user,
      login,
      logout
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
