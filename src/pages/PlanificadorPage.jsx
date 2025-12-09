import { ArrowRight, Bus, Clock, MapPin, Route, Search } from 'lucide-react'
import { useState } from 'react'
import { mockRutasPlanificadas } from '../data/mockData'

const PlanificadorPage = () => {
  const [origen, setOrigen] = useState('')
  const [destino, setDestino] = useState('')
  const [showResults, setShowResults] = useState(false)

  const handlePlanificar = (e) => {
    e.preventDefault()
    if (origen && destino) {
      setShowResults(true)
    }
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2 flex items-center gap-3">
          <Route className="w-8 h-8 text-primary-600" />
          Planificador de Rutas
        </h1>
        <p className="text-gray-600">
          Encuentra la mejor ruta para tu viaje en transporte público
        </p>
      </div>

      {/* Search Form */}
      <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
        <form onSubmit={handlePlanificar}>
          <div className="grid md:grid-cols-2 gap-6 mb-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <MapPin className="w-4 h-4 inline mr-1" />
                Origen
              </label>
              <input
                type="text"
                placeholder="Ingresa tu punto de partida"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                value={origen}
                onChange={(e) => setOrigen(e.target.value)}
                required
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <MapPin className="w-4 h-4 inline mr-1" />
                Destino
              </label>
              <input
                type="text"
                placeholder="Ingresa tu destino"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                value={destino}
                onChange={(e) => setDestino(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-4 mb-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Hora de salida
              </label>
              <input
                type="time"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Fecha
              </label>
              <input
                type="date"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Preferencia
              </label>
              <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent">
                <option>Más rápida</option>
                <option>Menos transbordos</option>
                <option>Más económica</option>
              </select>
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-primary-600 text-white py-3 rounded-lg font-semibold hover:bg-primary-700 transition-colors flex items-center justify-center gap-2"
          >
            <Search className="w-5 h-5" />
            Buscar Rutas
          </button>
        </form>
      </div>

      {/* Results */}
      {showResults && (
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Rutas Disponibles
          </h2>
          <div className="space-y-4">
            {mockRutasPlanificadas.map((ruta) => (
              <div key={ruta.id} className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                  <div className="flex items-center gap-4 mb-4 md:mb-0">
                    <div className="text-center">
                      <div className="text-sm text-gray-500">Origen</div>
                      <div className="font-semibold">{ruta.origen}</div>
                    </div>
                    <ArrowRight className="w-6 h-6 text-primary-600" />
                    <div className="text-center">
                      <div className="text-sm text-gray-500">Destino</div>
                      <div className="font-semibold">{ruta.destino}</div>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-6">
                    <div className="text-center">
                      <Clock className="w-5 h-5 text-gray-400 mx-auto mb-1" />
                      <div className="text-sm font-semibold">{ruta.duracion}</div>
                    </div>
                    <div className="text-center">
                      <MapPin className="w-5 h-5 text-gray-400 mx-auto mb-1" />
                      <div className="text-sm font-semibold">{ruta.distancia}</div>
                    </div>
                  </div>
                </div>

                <div className="border-t pt-4">
                  <div className="flex flex-wrap gap-4 items-center">
                    <div className="flex items-center gap-2">
                      <Bus className="w-5 h-5 text-primary-600" />
                      <span className="text-sm font-medium">Líneas:</span>
                      {ruta.lineas.map((linea, idx) => (
                        <span key={idx} className="bg-primary-100 text-primary-800 px-3 py-1 rounded-full text-sm font-semibold">
                          {linea}
                        </span>
                      ))}
                    </div>
                    
                    <div className="text-sm text-gray-600">
                      {ruta.paradas} paradas
                    </div>
                    
                    {ruta.transbordos && (
                      <div className="text-sm text-orange-600 font-medium">
                        {ruta.transbordos} transbordo{ruta.transbordos > 1 ? 's' : ''}
                      </div>
                    )}
                    
                    <div className="ml-auto">
                      <span className="text-lg font-bold text-green-600">{ruta.precio}</span>
                    </div>
                  </div>
                </div>

                <button className="mt-4 w-full md:w-auto bg-secondary-500 text-white px-6 py-2 rounded-lg hover:bg-secondary-600 transition-colors">
                  Ver detalles
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Empty State */}
      {!showResults && (
        <div className="text-center py-12 bg-white rounded-lg shadow-md">
          <Route className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <p className="text-gray-500 text-lg">
            Ingresa tu origen y destino para planificar tu ruta
          </p>
        </div>
      )}
    </div>
  )
}

export default PlanificadorPage
