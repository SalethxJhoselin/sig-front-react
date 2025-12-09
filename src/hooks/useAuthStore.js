import useAuthStore from '../store/authStore'

/**
 * Hook para acceder al store de autenticación de Zustand
 * Proporciona acceso directo al estado y acciones de autenticación
 */
export const useAuthStoreHook = () => {
  const user = useAuthStore((state) => state.user)
  const token = useAuthStore((state) => state.token)
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated)
  const setAuth = useAuthStore((state) => state.setAuth)
  const updateUser = useAuthStore((state) => state.updateUser)
  const logout = useAuthStore((state) => state.logout)
  const getToken = useAuthStore((state) => state.getToken)
  const getUser = useAuthStore((state) => state.getUser)

  return {
    user,
    token,
    isAuthenticated,
    setAuth,
    updateUser,
    logout,
    getToken,
    getUser,
  }
}

export default useAuthStoreHook
