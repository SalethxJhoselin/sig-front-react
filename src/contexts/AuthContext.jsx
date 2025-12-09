import { createContext, useContext } from 'react'
import authService from '../services/authService'
import useAuthStore from '../store/authStore'

const AuthContext = createContext(null)

export const AuthProvider = ({ children }) => {
  // Usar el store de Zustand
  const { user, isAuthenticated } = useAuthStore()

  const login = async (correo, contraseña) => {
    try {
      const data = await authService.login(correo, contraseña)
      return data
    } catch (error) {
      throw error
    }
  }

  const register = async (userData) => {
    try {
      const data = await authService.register(userData)
      return data
    } catch (error) {
      throw error
    }
  }

  const logout = () => {
    authService.logout()
  }

  const value = {
    user,
    login,
    register,
    logout,
    isAuthenticated,
    loading: false, // Ya no necesitamos loading porque Zustand maneja la persistencia
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth debe ser usado dentro de un AuthProvider')
  }
  return context
}

export default AuthContext
