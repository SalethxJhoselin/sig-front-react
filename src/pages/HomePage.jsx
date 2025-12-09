import { Bus, Map, MapPin, Route, TrendingUp, Users } from 'lucide-react'
import { Link } from 'react-router-dom'
import { mockEstadisticas } from '../data/mockData'

const HomePage = () => {
  const features = [
    {
      icon: Bus,
      title: 'Líneas de Transporte',
      description: 'Consulta todas las líneas de micros disponibles en Santa Cruz',
      link: '/lineas',
      color: 'bg-blue-500',
    },
    {
      icon: MapPin,
      title: 'Paradas',
      description: 'Encuentra todas las paradas cercanas a tu ubicación',
      link: '/paradas',
      color: 'bg-green-500',
    },
    {
      icon: Route,
      title: 'Planificador',
      description: 'Planifica tu ruta óptima de un punto a otro',
      link: '/planificador',
      color: 'bg-purple-500',
    },
    {
      icon: Map,
      title: 'Mapa Interactivo',
      description: 'Visualiza todas las rutas en un mapa interactivo',
      link: '/mapa',
      color: 'bg-orange-500',
    },
  ]

  const stats = [
    { icon: Bus, label: 'Líneas Activas', value: mockEstadisticas.totalLineas, color: 'text-blue-600' },
    { icon: MapPin, label: 'Paradas', value: mockEstadisticas.totalParadas, color: 'text-green-600' },
    { icon: TrendingUp, label: 'Km de Rutas', value: mockEstadisticas.totalKilometros, color: 'text-purple-600' },
    { icon: Users, label: 'Usuarios/Día', value: mockEstadisticas.usuariosDiarios.toLocaleString(), color: 'text-orange-600' },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-b from-primary-50 to-white">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
              Planificador de Rutas
              <span className="block text-primary-600">Santa Cruz de la Sierra</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto">
              Sistema inteligente de información geográfica para el transporte público
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/planificador"
                className="bg-primary-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-primary-700 transition-colors flex items-center justify-center gap-2"
              >
                <Route className="w-5 h-5" />
                Planificar Ruta
              </Link>
              <Link
                to="/mapa"
                className="bg-white text-primary-600 border-2 border-primary-600 px-8 py-3 rounded-lg font-semibold hover:bg-primary-50 transition-colors flex items-center justify-center gap-2"
              >
                <Map className="w-5 h-5" />
                Ver Mapa
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="bg-white py-12 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, index) => {
              const Icon = stat.icon
              return (
                <div key={index} className="text-center">
                  <Icon className={`w-10 h-10 mx-auto mb-3 ${stat.color}`} />
                  <div className="text-3xl font-bold text-gray-900 mb-1">{stat.value}</div>
                  <div className="text-sm text-gray-600">{stat.label}</div>
                </div>
              )
            })}
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
          Funcionalidades
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <Link
                key={index}
                to={feature.link}
                className="bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-shadow border border-gray-100 hover:border-primary-300"
              >
                <div className={`${feature.color} w-12 h-12 rounded-lg flex items-center justify-center mb-4`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </Link>
            )
          })}
        </div>
      </div>

      {/* Info Section */}
      <div className="bg-primary-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">¿Cómo funciona?</h2>
          <p className="text-xl text-primary-100 mb-8 max-w-3xl mx-auto">
            Utiliza nuestro planificador para encontrar la mejor ruta entre dos puntos,
            consulta horarios, paradas cercanas y toda la información del transporte público
            en tiempo real.
          </p>
          <div className="grid md:grid-cols-3 gap-8 mt-12">
            <div className="bg-primary-700 rounded-lg p-6">
              <div className="text-4xl font-bold mb-2">1</div>
              <h3 className="font-semibold text-lg mb-2">Selecciona tu origen y destino</h3>
              <p className="text-primary-100 text-sm">Elige los puntos de partida y llegada</p>
            </div>
            <div className="bg-primary-700 rounded-lg p-6">
              <div className="text-4xl font-bold mb-2">2</div>
              <h3 className="font-semibold text-lg mb-2">Consulta las opciones</h3>
              <p className="text-primary-100 text-sm">Revisa las rutas disponibles y tiempos</p>
            </div>
            <div className="bg-primary-700 rounded-lg p-6">
              <div className="text-4xl font-bold mb-2">3</div>
              <h3 className="font-semibold text-lg mb-2">Viaja con confianza</h3>
              <p className="text-primary-100 text-sm">Sigue las indicaciones del planificador</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default HomePage
