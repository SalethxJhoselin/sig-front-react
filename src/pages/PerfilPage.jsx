import { Calendar, CreditCard, FileText, Heart, Mail, Shield, User } from 'lucide-react'
import { Navigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'

const PerfilPage = () => {
  const { user, isAuthenticated } = useAuth()

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />
  }

  const formatDate = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('es-ES', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    })
  }

  const formatSaldo = (saldo) => {
    return `Bs. ${Number(saldo || 0).toFixed(2)}`
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2 flex items-center gap-3">
          <User className="w-8 h-8 text-primary-600" />
          Mi Perfil
        </h1>
        <p className="text-gray-600">Gestiona tu información personal y preferencias</p>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {/* Profile Card */}
        <div className="md:col-span-1">
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="text-center">
              <div className="bg-primary-100 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-4">
                <User className="w-12 h-12 text-primary-600" />
              </div>
              <h2 className="text-xl font-bold text-gray-900 mb-1">{user?.nombre}</h2>
              <p className="text-sm text-gray-500 mb-4">{user?.correo}</p>
              
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-100 text-primary-800 text-sm font-semibold">
                <Shield className="w-4 h-4" />
                {user?.rol}
              </div>
            </div>

            <div className="mt-6 pt-6 border-t">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Saldo</span>
                  <span className="text-lg font-bold text-green-600">
                    {formatSaldo(user?.saldo || 0)}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Estado</span>
                  <span className={`text-sm font-semibold ${user?.activo ? 'text-green-600' : 'text-red-600'}`}>
                    {user?.activo ? 'Activo' : 'Inactivo'}
                  </span>
                </div>
              </div>
            </div>

            <button className="mt-6 w-full bg-primary-600 text-white py-2 rounded-lg hover:bg-primary-700 transition-colors">
              Editar Perfil
            </button>
          </div>
        </div>

        {/* Info Cards */}
        <div className="md:col-span-2 space-y-6">
          {/* Personal Info */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
              <User className="w-5 h-5 text-primary-600" />
              Información Personal
            </h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-500 mb-1">
                  Nombre Completo
                </label>
                <p className="text-gray-900">{user?.nombre}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-500 mb-1 flex items-center gap-1">
                  <Mail className="w-4 h-4" />
                  Correo Electrónico
                </label>
                <p className="text-gray-900">{user?.correo}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-500 mb-1 flex items-center gap-1">
                  <Calendar className="w-4 h-4" />
                  Fecha de Registro
                </label>
                <p className="text-gray-900">{formatDate(user?.fecha_creacion)}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-500 mb-1 flex items-center gap-1">
                  <Shield className="w-4 h-4" />
                  Rol
                </label>
                <p className="text-gray-900">{user?.rol}</p>
              </div>
            </div>
          </div>

          {/* Saldo Card */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
              <CreditCard className="w-5 h-5 text-primary-600" />
              Saldo y Pagos
            </h3>
            <div className="bg-gradient-to-r from-primary-500 to-primary-600 rounded-lg p-6 text-white mb-4">
              <p className="text-sm opacity-90 mb-1">Saldo Disponible</p>
              <p className="text-3xl font-bold">{formatSaldo(user?.saldo || 0)}</p>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <button className="bg-secondary-500 text-white py-2 rounded-lg hover:bg-secondary-600 transition-colors">
                Recargar Saldo
              </button>
              <button className="bg-gray-100 text-gray-700 py-2 rounded-lg hover:bg-gray-200 transition-colors">
                Ver Historial
              </button>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Accesos Rápidos</h3>
            <div className="grid grid-cols-2 gap-4">
              <button className="flex items-center gap-3 p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                <Heart className="w-6 h-6 text-red-500" />
                <div className="text-left">
                  <div className="font-semibold text-gray-900">Favoritos</div>
                  <div className="text-sm text-gray-500">Mis rutas guardadas</div>
                </div>
              </button>
              <button className="flex items-center gap-3 p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                <FileText className="w-6 h-6 text-blue-500" />
                <div className="text-left">
                  <div className="font-semibold text-gray-900">Historial</div>
                  <div className="text-sm text-gray-500">Viajes recientes</div>
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default PerfilPage
