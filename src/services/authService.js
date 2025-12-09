import { API_ENDPOINTS } from '../config/api'
import useAuthStore from '../store/authStore'

class AuthService {
  // Login con backend real
  async login(correo, contraseña) {
    try {
      const response = await fetch(API_ENDPOINTS.LOGIN, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: new URLSearchParams({
          username: correo,
          password: contraseña,
        }),
      })

      if (!response.ok) {
        const error = await response.json()
        throw new Error(error.detail || 'Error al iniciar sesión')
      }

      const data = await response.json()
      
      // Guardar en el store de Zustand
      useAuthStore.getState().setAuth(data)
      
      return data
    } catch (error) {
      throw error
    }
  }

  // Register con backend real
  async register(userData) {
    try {
      const response = await fetch(API_ENDPOINTS.REGISTER, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          nombre: userData.nombre,
          correo: userData.correo,
          contraseña: userData.contraseña,
        }),
      })

      if (!response.ok) {
        const error = await response.json()
        throw new Error(error.detail || 'Error al registrar usuario')
      }

      const data = await response.json()
      
      // Guardar en el store de Zustand (login automático)
      useAuthStore.getState().setAuth(data)
      
      return data
    } catch (error) {
      throw error
    }
  }

  // Logout
  logout() {
    useAuthStore.getState().logout()
  }

  // Get token
  getToken() {
    return useAuthStore.getState().getToken()
  }

  // Get user
  getUser() {
    return useAuthStore.getState().getUser()
  }

  // Check if user is authenticated
  isAuthenticated() {
    return useAuthStore.getState().isAuth()
  }

  // Get current user
  getCurrentUser() {
    return this.getUser()
  }

  // Get authorization header
  getAuthHeader() {
    const token = this.getToken()
    return token ? { Authorization: `Bearer ${token}` } : {}
  }
}

export default new AuthService()
