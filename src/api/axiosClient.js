/**
 * HTTP Client Abstraction Layer
 * Simulates a real backend API with headers, tokens, and interceptors
 * Easy to switch to real backend later - just change the interceptors
 */

// Simulate network delay
function delay(ms = 300) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Get auth token from localStorage
 */
function getAuthToken() {
  // Support both canonical key and legacy key
  return (
    localStorage.getItem("authToken") || localStorage.getItem("auth_token") || null
  );
}

/**
 * Build standard HTTP headers like a real API
 */
function buildHeaders(includeAuth = true) {
  const headers = {
    "Content-Type": "application/json",
    "X-Requested-With": "XMLHttpRequest",
  };

  if (includeAuth) {
    const token = getAuthToken();
    if (token) {
      headers["Authorization"] = `Bearer ${token}`;
    }
  }

  return headers;
}

/**
 * Mock HTTP Client
 * Provides methods like a real HTTP client (GET, POST, PUT, DELETE)
 * This can be easily swapped with real Axios later
 */
class MockHttpClient {
  /**
   * Simulate GET request
   * @param {string} url - endpoint
   * @param {object} config - axios-like config
   * @returns {Promise<{status, data, headers}>}
   */
  async get(url, config = {}) {
    await delay(config.delay || 300);

    const headers = buildHeaders(config.withAuth !== false);

    // Check auth if required
    if (config.requireAuth !== false) {
      if (!getAuthToken()) {
        return this._errorResponse(401, "UNAUTHORIZED", "Token manquant");
      }
    }

    return {
      status: 200,
      data: null, // Will be filled by API functions
      headers,
      config: { ...config, headers },
    };
  }

  /**
   * Simulate POST request
   * @param {string} url - endpoint
   * @param {object} data - request body
   * @param {object} config - axios-like config
   * @returns {Promise<{status, data, headers}>}
   */
  async post(url, data = {}, config = {}) {
    await delay(config.delay || 400);

    const headers = buildHeaders(config.withAuth !== false);

    // Check auth if required
    if (config.requireAuth !== false) {
      if (!getAuthToken()) {
        return this._errorResponse(401, "UNAUTHORIZED", "Token manquant");
      }
    }

    return {
      status: 201,
      data: null, // Will be filled by API functions
      headers,
      config: { ...config, headers },
    };
  }

  /**
   * Simulate PUT request
   * @param {string} url - endpoint
   * @param {object} data - request body
   * @param {object} config - axios-like config
   * @returns {Promise<{status, data, headers}>}
   */
  async put(url, data = {}, config = {}) {
    await delay(config.delay || 400);

    const headers = buildHeaders(config.withAuth !== false);

    // Check auth if required
    if (config.requireAuth !== false) {
      if (!getAuthToken()) {
        return this._errorResponse(401, "UNAUTHORIZED", "Token manquant");
      }
    }

    return {
      status: 200,
      data: null, // Will be filled by API functions
      headers,
      config: { ...config, headers },
    };
  }

  /**
   * Simulate DELETE request
   * @param {string} url - endpoint
   * @param {object} config - axios-like config
   * @returns {Promise<{status, data, headers}>}
   */
  async delete(url, config = {}) {
    await delay(config.delay || 300);

    const headers = buildHeaders(config.withAuth !== false);

    // Check auth if required
    if (config.requireAuth !== false) {
      if (!getAuthToken()) {
        return this._errorResponse(401, "UNAUTHORIZED", "Token manquant");
      }
    }

    return {
      status: 200,
      data: null, // Will be filled by API functions
      headers,
      config: { ...config, headers },
    };
  }

  /**
   * Error response helper
   */
  _errorResponse(status, code, message) {
    const error = new Error(message);
    error.response = {
      status,
      data: { code, message },
    };
    throw error;
  }
}

// Export singleton instance
const httpClient = new MockHttpClient();

export default httpClient;
