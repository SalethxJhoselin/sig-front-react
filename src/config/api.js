const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api/v1'

export const API_ENDPOINTS = {
  // Auth
  LOGIN: `${API_BASE_URL}/auth/login`,
  REGISTER: `${API_BASE_URL}/auth/register`,
  
  // Lines
  LINES: `${API_BASE_URL}/lines`,
  
  // Stops
  STOPS: `${API_BASE_URL}/stops`,
  
  // Patterns (Routes)
  PATTERNS: `${API_BASE_URL}/patterns`,
  
  // Planning
  PLAN_ROUTE: `${API_BASE_URL}/plan`,
  
  // POIs
  POIS: `${API_BASE_URL}/pois`,
  
  // Users
  USERS: `${API_BASE_URL}/usuarios`,
  
  // Favorites
  FAVORITES: `${API_BASE_URL}/favoritos`,
  
  // Reports
  REPORTS: `${API_BASE_URL}/reportes`,
}

export default API_BASE_URL
