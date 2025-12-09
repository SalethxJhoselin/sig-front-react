import { useAuth } from '../contexts/AuthContext'
import useAuthStoreHook from '../hooks/useAuthStore'

/**
 * COMPONENTE DE EJEMPLO: Cómo usar los datos del usuario del backend
 * 
 * Este componente muestra todas las formas de acceder a los datos del usuario
 * que vienen del backend después de login/register
 */
const UserDataExample = () => {
  // Método 1: Usando el contexto (Recomendado)
  const { user, isAuthenticated } = useAuth()
  
  // Método 2: Usando el hook del store directamente
  const { user: storeUser, token } = useAuthStoreHook()

  if (!isAuthenticated) {
    return <div>No hay usuario autenticado</div>
  }

  return (
    <div className="p-6 bg-white rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-4">Datos del Usuario del Backend</h2>
      
      <div className="space-y-4">
        {/* ID del Usuario */}
        <div className="border-b pb-2">
          <span className="font-semibold">ID Usuario:</span>
          <span className="ml-2 text-gray-700">{user?.id_usuario}</span>
        </div>

        {/* Nombre */}
        <div className="border-b pb-2">
          <span className="font-semibold">Nombre:</span>
          <span className="ml-2 text-gray-700">{user?.nombre}</span>
        </div>

        {/* Correo */}
        <div className="border-b pb-2">
          <span className="font-semibold">Correo:</span>
          <span className="ml-2 text-gray-700">{user?.correo}</span>
        </div>

        {/* Rol */}
        <div className="border-b pb-2">
          <span className="font-semibold">Rol:</span>
          <span className="ml-2">
            <span className={`px-2 py-1 rounded ${
              user?.rol === 'Administrador' 
                ? 'bg-purple-100 text-purple-800' 
                : 'bg-blue-100 text-blue-800'
            }`}>
              {user?.rol}
            </span>
          </span>
        </div>

        {/* Estado Activo */}
        <div className="border-b pb-2">
          <span className="font-semibold">Estado:</span>
          <span className="ml-2">
            <span className={`px-2 py-1 rounded ${
              user?.activo 
                ? 'bg-green-100 text-green-800' 
                : 'bg-red-100 text-red-800'
            }`}>
              {user?.activo ? 'Activo' : 'Inactivo'}
            </span>
          </span>
        </div>

        {/* Saldo */}
        <div className="border-b pb-2">
          <span className="font-semibold">Saldo:</span>
          <span className="ml-2 text-green-600 font-bold">
            Bs. {Number(user?.saldo || 0).toFixed(2)}
          </span>
        </div>

        {/* Fecha de Creación */}
        <div className="border-b pb-2">
          <span className="font-semibold">Fecha de Registro:</span>
          <span className="ml-2 text-gray-700">
            {user?.fecha_creacion && new Date(user.fecha_creacion).toLocaleString('es-ES')}
          </span>
        </div>

        {/* Token (solo para debug, no mostrar en producción) */}
        <div className="border-b pb-2">
          <span className="font-semibold">Token:</span>
          <span className="ml-2 text-xs text-gray-500 break-all">
            {token?.substring(0, 50)}...
          </span>
        </div>
      </div>

      {/* Ejemplos de uso condicional basado en rol */}
      <div className="mt-6 p-4 bg-gray-50 rounded">
        <h3 className="font-semibold mb-2">Acceso basado en rol:</h3>
        {user?.rol === 'Administrador' ? (
          <div className="text-purple-700">
            ✓ Tienes acceso al panel de administrador
          </div>
        ) : (
          <div className="text-blue-700">
            ℹ Eres un usuario regular
          </div>
        )}
      </div>

      {/* Ejemplo de acceso basado en estado activo */}
      <div className="mt-4 p-4 bg-gray-50 rounded">
        <h3 className="font-semibold mb-2">Estado de la cuenta:</h3>
        {user?.activo ? (
          <div className="text-green-700">
            ✓ Tu cuenta está activa y puedes usar todos los servicios
          </div>
        ) : (
          <div className="text-red-700">
            ✗ Tu cuenta está inactiva. Contacta al soporte.
          </div>
        )}
      </div>

      {/* Ejemplo de verificación de saldo */}
      <div className="mt-4 p-4 bg-gray-50 rounded">
        <h3 className="font-semibold mb-2">Verificación de saldo:</h3>
        {user?.saldo > 0 ? (
          <div className="text-green-700">
            ✓ Tienes saldo disponible: Bs. {Number(user?.saldo).toFixed(2)}
          </div>
        ) : (
          <div className="text-orange-700">
            ⚠ No tienes saldo. Recarga tu cuenta para usar los servicios.
          </div>
        )}
      </div>
    </div>
  )
}

export default UserDataExample
