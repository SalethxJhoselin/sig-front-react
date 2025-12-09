/**
 * GUÍA DE USO DEL STORE DE AUTENTICACIÓN CON ZUSTAND
 * ===================================================
 * 
 * El store de autenticación maneja todo el estado relacionado con la autenticación del usuario.
 * Los datos se persisten automáticamente en localStorage.
 * 
 * ESTRUCTURA DE DATOS DEL BACKEND:
 * ================================
 * 
 * Login/Register Response:
 * {
 *   "access_token": "eyJhbGc...",
 *   "token_type": "bearer",
 *   "user": {
 *     "id_usuario": 1,
 *     "nombre": "Juan Pérez",
 *     "correo": "juan@gmail.com",
 *     "activo": true,
 *     "contraseña": "$2b$12$...",  // No se debe mostrar en el frontend
 *     "rol": "Usuario",
 *     "saldo": 0,
 *     "fecha_creacion": "2025-12-09T01:42:13.061553"
 *   },
 *   "message": "Usuario registrado exitosamente" // Solo en register
 * }
 * 
 * 
 * MÉTODOS DE USO:
 * ===============
 * 
 * 1. USANDO EL CONTEXTO (Recomendado para componentes):
 * ------------------------------------------------------
 * import { useAuth } from '../contexts/AuthContext'
 * 
 * const MyComponent = () => {
 *   const { user, isAuthenticated, login, register, logout } = useAuth()
 * 
 *   // user contiene: { id_usuario, nombre, correo, activo, rol, saldo, fecha_creacion }
 *   console.log(user?.nombre)
 *   console.log(user?.rol) // "Usuario" o "Administrador"
 *   console.log(user?.saldo)
 * }
 * 
 * 
 * 2. USANDO EL HOOK DIRECTO DEL STORE:
 * -------------------------------------
 * import useAuthStoreHook from '../hooks/useAuthStore'
 * 
 * const MyComponent = () => {
 *   const { user, token, isAuthenticated, updateUser } = useAuthStoreHook()
 * 
 *   // Acceso directo al token
 *   console.log(token) // "eyJhbGc..."
 * }
 * 
 * 
 * 3. ACCESO DIRECTO AL STORE (Para funciones fuera de componentes):
 * ------------------------------------------------------------------
 * import useAuthStore from '../store/authStore'
 * 
 * // Obtener el estado actual
 * const user = useAuthStore.getState().getUser()
 * const token = useAuthStore.getState().getToken()
 * 
 * // Actualizar el estado
 * useAuthStore.getState().setAuth({ access_token: "...", user: {...} })
 * useAuthStore.getState().logout()
 * 
 * 
 * EJEMPLOS PRÁCTICOS:
 * ===================
 * 
 * // Mostrar nombre del usuario en el navbar
 * const Navbar = () => {
 *   const { user, logout } = useAuth()
 *   return <div>Hola, {user?.nombre}</div>
 * }
 * 
 * // Verificar rol de administrador
 * const AdminPanel = () => {
 *   const { user } = useAuth()
 *   if (user?.rol !== 'Administrador') return <div>Acceso denegado</div>
 *   return <div>Panel de administrador</div>
 * }
 * 
 * // Mostrar saldo del usuario
 * const WalletComponent = () => {
 *   const { user } = useAuth()
 *   return <div>Saldo: ${user?.saldo}</div>
 * }
 * 
 * // Verificar si el usuario está activo
 * const Profile = () => {
 *   const { user } = useAuth()
 *   if (!user?.activo) return <div>Cuenta desactivada</div>
 *   return <div>Perfil activo</div>
 * }
 */

export const AUTH_STORE_GUIDE = 'Ver comentarios en este archivo para la guía de uso'
