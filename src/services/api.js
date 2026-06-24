import { API_BASE_URL } from '../utils/constants';

/**
 * Centralized API utility
 * All network requests go through this layer for consistent
 * error handling, auth headers, and security.
 */

class ApiClient {
  constructor(baseURL) {
    this.baseURL = baseURL;
  }

  async request(endpoint, options = {}) {
    const url = `${this.baseURL}${endpoint}`;

    const config = {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    };

    // Attach auth token if available (from secure storage)
    const token = this.getAuthToken();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    try {
      const response = await fetch(url, config);

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new ApiError(
          errorData.message || `Request failed with status ${response.status}`,
          response.status,
          errorData
        );
      }

      // Handle 204 No Content
      if (response.status === 204) return null;

      return await response.json();
    } catch (error) {
      if (error instanceof ApiError) throw error;
      throw new ApiError('Network error. Please check your connection.', 0);
    }
  }

  get(endpoint, options) {
    return this.request(endpoint, { ...options, method: 'GET' });
  }

  post(endpoint, data, options) {
    return this.request(endpoint, {
      ...options,
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  put(endpoint, data, options) {
    return this.request(endpoint, {
      ...options,
      method: 'PUT',
      body: JSON.stringify(data),
    });
  }

  delete(endpoint, options) {
    return this.request(endpoint, { ...options, method: 'DELETE' });
  }

  getAuthToken() {
    // In production, retrieve from httpOnly cookie or secure storage
    // For now, check sessionStorage (never localStorage for tokens)
    try {
      return sessionStorage.getItem('auth_token');
    } catch {
      return null;
    }
  }

  setAuthToken(token) {
    try {
      sessionStorage.setItem('auth_token', token);
    } catch {
      // silently fail
    }
  }

  clearAuthToken() {
    try {
      sessionStorage.removeItem('auth_token');
    } catch {
      // silently fail
    }
  }
}

class ApiError extends Error {
  constructor(message, status, data = {}) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.data = data;
  }
}

export const api = new ApiClient(API_BASE_URL);
export { ApiError };
