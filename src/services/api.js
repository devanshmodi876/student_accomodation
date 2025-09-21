// API configuration
const API_BASE_URL = 'http://localhost:5000/api'

// Generic API request function
const apiRequest = async (endpoint, options = {}) => {
  const url = `${API_BASE_URL}${endpoint}`
  
  const config = {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers
    },
    ...options
  }

  try {
    const response = await fetch(url, config)
    
    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}))
      throw new Error(errorData.message || `HTTP error! status: ${response.status}`)
    }
    
    return await response.json()
  } catch (error) {
    console.error(`API request failed for ${endpoint}:`, error)
    throw error
  }
}

// Health check
export const checkHealth = () => apiRequest('/health')

// Properties API
export const propertiesAPI = {
  // Get all properties with optional filters
  getAll: (params = {}) => {
    const queryString = new URLSearchParams(params).toString()
    return apiRequest(`/properties${queryString ? `?${queryString}` : ''}`)
  },
  
  // Get single property by ID
  getById: (id) => apiRequest(`/properties/${id}`),
  
  // Search properties with advanced filters
  search: (filters) => apiRequest('/properties/search', {
    method: 'POST',
    body: JSON.stringify(filters)
  }),
  
  // Get featured properties
  getFeatured: () => apiRequest('/properties/featured')
}

// Authentication API
export const authAPI = {
  // Register new user
  register: (userData) => apiRequest('/auth/register', {
    method: 'POST',
    body: JSON.stringify(userData)
  }),
  
  // Login user
  login: (credentials) => apiRequest('/auth/login', {
    method: 'POST',
    body: JSON.stringify(credentials)
  }),
  
  // Get current user
  getCurrentUser: (token) => apiRequest('/auth/me', {
    headers: {
      'Authorization': `Bearer ${token}`
    }
  }),
  
  // Update user profile
  updateProfile: (userData, token) => apiRequest('/auth/profile', {
    method: 'PUT',
    headers: {
      'Authorization': `Bearer ${token}`
    },
    body: JSON.stringify(userData)
  })
}

// Bookings API
export const bookingsAPI = {
  // Create new booking
  create: (bookingData, token) => apiRequest('/bookings', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${token}`
    },
    body: JSON.stringify(bookingData)
  }),
  
  // Get user bookings
  getUserBookings: (token, params = {}) => {
    const queryString = new URLSearchParams(params).toString()
    return apiRequest(`/bookings${queryString ? `?${queryString}` : ''}`, {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    })
  },
  
  // Get single booking
  getById: (id, token) => apiRequest(`/bookings/${id}`, {
    headers: {
      'Authorization': `Bearer ${token}`
    }
  }),
  
  // Cancel booking
  cancel: (id, reason, token) => apiRequest(`/bookings/${id}/cancel`, {
    method: 'PUT',
    headers: {
      'Authorization': `Bearer ${token}`
    },
    body: JSON.stringify({ reason })
  })
}

// Reviews API
export const reviewsAPI = {
  // Get property reviews
  getPropertyReviews: (propertyId, params = {}) => {
    const queryString = new URLSearchParams(params).toString()
    return apiRequest(`/reviews/property/${propertyId}${queryString ? `?${queryString}` : ''}`)
  },
  
  // Create review
  create: (reviewData, token) => apiRequest('/reviews', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${token}`
    },
    body: JSON.stringify(reviewData)
  }),
  
  // Get user reviews
  getUserReviews: (token, params = {}) => {
    const queryString = new URLSearchParams(params).toString()
    return apiRequest(`/reviews/user${queryString ? `?${queryString}` : ''}`, {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    })
  }
}

// Users API
export const usersAPI = {
  // Get user profile
  getProfile: (token) => apiRequest('/users/profile', {
    headers: {
      'Authorization': `Bearer ${token}`
    }
  }),
  
  // Update user profile
  updateProfile: (userData, token) => apiRequest('/users/profile', {
    method: 'PUT',
    headers: {
      'Authorization': `Bearer ${token}`
    },
    body: JSON.stringify(userData)
  }),
  
  // Get user favorites
  getFavorites: (token) => apiRequest('/users/favorites', {
    headers: {
      'Authorization': `Bearer ${token}`
    }
  }),
  
  // Add to favorites
  addToFavorites: (propertyId, token) => apiRequest(`/users/favorites/${propertyId}`, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${token}`
    }
  }),
  
  // Remove from favorites
  removeFromFavorites: (propertyId, token) => apiRequest(`/users/favorites/${propertyId}`, {
    method: 'DELETE',
    headers: {
      'Authorization': `Bearer ${token}`
    }
  }),
  
  // Get user dashboard
  getDashboard: (token) => apiRequest('/users/dashboard', {
    headers: {
      'Authorization': `Bearer ${token}`
    }
  })
}

export default {
  checkHealth,
  propertiesAPI,
  authAPI,
  bookingsAPI,
  reviewsAPI,
  usersAPI
}
