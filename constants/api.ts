// ============================================================================
// API CONFIGURATION
// ============================================================================

export const API_CONFIG = {
  // Base URL for all API endpoints
  BASE_URL: 'https://api.rajputsecurityservices.in/api',
  
  // API timeout settingsat
  TIMEOUT: 10000, // 10 seconds
  
  // API endpoints
  ENDPOINTS: {
    // Authentication
    LOGIN: '/employee/login',
    LOGOUT: '/employee/logout',
    
    // Dashboard
    DASHBOARD: '/employee/dashboard',
    
    // Attendance
    STEP_IN: '/attendence/step-in',
    STEP_OUT: '/attendence/step-out',
    
    // Profile
    PROFILE: '/employee/profile',
    UPDATE_PROFILE: '/employee/update-profile',
  },
  
  // Request headers
  HEADERS: {
    'Content-Type': 'application/json',
  },
  
  // File upload headers
  UPLOAD_HEADERS: {
    'Content-Type': 'multipart/form-data',
  },
} as const;

// ============================================================================
// API URL HELPER FUNCTIONS
// ============================================================================

/**
 * Get full API URL for an endpoint
 * @param endpoint - The API endpoint (e.g., '/employee/login')
 * @returns Full URL (e.g., 'https://api.rajputsecurityservices.in/api/employee/login')
 */
export const getApiUrl = (endpoint: string): string => {
  return `${API_CONFIG.BASE_URL}${endpoint}`;
};

/**
 * Get API URL for predefined endpoints
 * @param endpointKey - Key from API_CONFIG.ENDPOINTS
 * @returns Full URL
 */
export const getEndpointUrl = (endpointKey: keyof typeof API_CONFIG.ENDPOINTS): string => {
  return getApiUrl(API_CONFIG.ENDPOINTS[endpointKey]);
};

// ============================================================================
// API RESPONSE TYPES
// ============================================================================

export interface ApiResponse<T = any> {
  success: boolean;
  message?: string;
  data?: T;
  token?: string;
  employee?: any;
}

export interface LoginResponse {
  success: boolean;
  token: string;
  employee: {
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
  };
}

export interface DashboardResponse {
  success: boolean;
  data: {
    attendance: {
      today: {
        _id: string;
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
        totalTime?: string;
        createdAt: string;
        updatedAt: string;
      };
    };
  };
}

// ============================================================================
// API ERROR TYPES
// ============================================================================

export interface ApiError {
  message: string;
  status?: number;
  code?: string;
}

export const API_ERRORS = {
  NETWORK_ERROR: 'Network error. Please check your internet connection.',
  TIMEOUT_ERROR: 'Request timed out. Please try again.',
  UNAUTHORIZED: 'Authentication failed. Please login again.',
  FORBIDDEN: 'You are not authorized to perform this action.',
  NOT_FOUND: 'API endpoint not found. Please contact support.',
  SERVER_ERROR: 'Server error. Please try again later.',
  VALIDATION_ERROR: 'Please check your input and try again.',
} as const;

