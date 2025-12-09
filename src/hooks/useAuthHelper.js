import { useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'

/**
 * Hook personalizado para manejo de autenticación
 * Incluye métodos y utilidades adicionales
 */
export const useAuthHelper = () => {
  const auth = useAuth()
  const navigate = useNavigate()

  const loginAndRedirect = async (correo, contraseña, redirectTo = '/') => {
    try {
      await auth.login(correo, contraseña)
      navigate(redirectTo)
      return { success: true }
    } catch (error) {
      return { success: false, error: error.message }
    }
  }

  const registerAndRedirect = async (userData, redirectTo = '/login') => {
    try {
      await auth.register(userData)
      navigate(redirectTo)
      return { success: true }
    } catch (error) {
      return { success: false, error: error.message }
    }
  }

  const logoutAndRedirect = (redirectTo = '/') => {
    auth.logout()
    navigate(redirectTo)
  }

  const requireAuth = (callback) => {
    if (!auth.isAuthenticated) {
      navigate('/login')
      return false
    }
    callback?.()
    return true
  }

  const isAdmin = () => {
    return auth.user?.rol === 'Administrador'
  }

  const hasRole = (role) => {
    return auth.user?.rol === role
  }

  return {
    ...auth,
    loginAndRedirect,
    registerAndRedirect,
    logoutAndRedirect,
    requireAuth,
    isAdmin,
    hasRole,
  }
}
