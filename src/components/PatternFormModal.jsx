import L from 'leaflet'
import { Map as MapIcon, Trash2, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { MapContainer, Marker, Polyline, Popup, TileLayer, useMapEvents } from 'react-leaflet'
import lineaService from '../services/lineaService'
import paradaService from '../services/paradaService'

// Component to handle map clicks for drawing the route
const RouteDrawer = ({ coordinates, setCoordinates }) => {
  useMapEvents({
    click(e) {
      const { lat, lng } = e.latlng
      // Add new coordinate (in [lng, lat] format for backend)
      setCoordinates([...coordinates, [lng, lat]])
    },
  })
  
  return null
}

const PatternFormModal = ({ isOpen, onClose, onSubmit, pattern, lineas }) => {
  const [formData, setFormData] = useState({
    id: '',
    code: '',
    name: '',
    id_linea: '',
    sentido: 'ida',
    coordinates: [],
    stops: []
  })

  const [availableLineas, setAvailableLineas] = useState([])
  const [availableParadas, setAvailableParadas] = useState([])
  const [selectedStops, setSelectedStops] = useState([])

  useEffect(() => {
    if (pattern) {
      setFormData({
        id: pattern.id || '',
        code: pattern.code || '',
        name: pattern.name || '',
        id_linea: pattern.id_linea || '',
        sentido: pattern.sentido || 'ida',
        coordinates: pattern.coordinates || [],
        stops: pattern.stops || []
      })
      setSelectedStops(pattern.stops || [])
    } else {
      setFormData({
        id: '',
        code: '',
        name: '',
        id_linea: '',
        sentido: 'ida',
        coordinates: [],
        stops: []
      })
      setSelectedStops([])
    }
  }, [pattern])

  useEffect(() => {
    loadLineas()
    loadParadas()
  }, [])

  const loadLineas = async () => {
    try {
      const data = lineas || await lineaService.getLineas()
      setAvailableLineas(data)
    } catch (error) {
      console.error('Error loading lineas:', error)
    }
  }

  const loadParadas = async () => {
    try {
      const data = await paradaService.getParadas()
      setAvailableParadas(data)
    } catch (error) {
      console.error('Error loading paradas:', error)
    }
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleLineaChange = (e) => {
    const lineaId = parseInt(e.target.value)
    const linea = availableLineas.find(l => l.id_linea === lineaId)
    
    setFormData(prev => ({
      ...prev,
      id_linea: lineaId,
      code: linea?.nombre?.match(/\d+/)?.[0] || prev.code
    }))
  }

  const handleAddStop = (paradaId) => {
    if (!paradaId) return
    
    const parada = availableParadas.find(p => p.id_parada === parseInt(paradaId))
    if (!parada) return

    const newStop = {
      id_parada: parada.id_parada,
      sequence: selectedStops.length + 1
    }

    setSelectedStops([...selectedStops, newStop])
    setFormData(prev => ({
      ...prev,
      stops: [...prev.stops, newStop]
    }))
  }

  const handleRemoveStop = (index) => {
    const newStops = selectedStops.filter((_, i) => i !== index)
      .map((stop, i) => ({ ...stop, sequence: i + 1 }))
    
    setSelectedStops(newStops)
    setFormData(prev => ({
      ...prev,
      stops: newStops
    }))
  }

  const handleRemoveLastCoordinate = () => {
    setFormData(prev => ({
      ...prev,
      coordinates: prev.coordinates.slice(0, -1)
    }))
  }

  const handleClearCoordinates = () => {
    setFormData(prev => ({
      ...prev,
      coordinates: []
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    // Generate ID if creating new pattern
    const patternData = { ...formData }
    if (!pattern) {
      patternData.id = `pattern:${formData.code}:${formData.sentido}`
    }

    onSubmit(patternData)
  }

  if (!isOpen) return null

  const mapCenter = formData.coordinates.length > 0
    ? [formData.coordinates[0][1], formData.coordinates[0][0]]
    : [-17.7833, -63.1821]

  const polylinePositions = formData.coordinates.map(coord => [coord[1], coord[0]])

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg max-w-6xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b px-6 py-4 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-gray-900">
            {pattern ? 'Editar Ruta' : 'Nueva Ruta'}
          </h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Left Column - Form */}
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Línea
                </label>
                <select
                  name="id_linea"
                  value={formData.id_linea}
                  onChange={handleLineaChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                >
                  <option value="">Seleccionar línea</option>
                  {availableLineas.map(linea => (
                    <option key={linea.id_linea} value={linea.id_linea}>
                      {linea.nombre}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Código
                </label>
                <input
                  type="text"
                  name="code"
                  value={formData.code}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  placeholder="Ej: 14"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Nombre
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  placeholder="Ej: Línea 14 - Ida"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Sentido
                </label>
                <select
                  name="sentido"
                  value={formData.sentido}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                >
                  <option value="ida">Ida</option>
                  <option value="vuelta">Vuelta</option>
                </select>
              </div>

              {/* Stops Management */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Paradas ({selectedStops.length})
                </label>
                <div className="space-y-2">
                  <select
                    onChange={(e) => handleAddStop(e.target.value)}
                    value=""
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  >
                    <option value="">Agregar parada...</option>
                    {availableParadas.map(parada => (
                      <option key={parada.id_parada} value={parada.id_parada}>
                        {parada.nombre}
                      </option>
                    ))}
                  </select>

                  {selectedStops.length > 0 && (
                    <div className="border border-gray-200 rounded-lg p-3 max-h-40 overflow-y-auto">
                      {selectedStops.map((stop, index) => {
                        const parada = availableParadas.find(p => p.id_parada === stop.id_parada)
                        return (
                          <div key={index} className="flex items-center justify-between py-2 border-b last:border-b-0">
                            <span className="text-sm">
                              {index + 1}. {parada?.nombre || `Parada ${stop.id_parada}`}
                            </span>
                            <button
                              type="button"
                              onClick={() => handleRemoveStop(index)}
                              className="text-red-600 hover:text-red-800"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        )
                      })}
                    </div>
                  )}
                </div>
              </div>

              <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                <p className="text-sm text-blue-800">
                  <MapIcon className="w-4 h-4 inline mr-1" />
                  Haz clic en el mapa para dibujar la ruta. Los puntos se agregarán en orden.
                </p>
                <p className="text-xs text-blue-600 mt-1">
                  Puntos dibujados: {formData.coordinates.length}
                </p>
              </div>

              {formData.coordinates.length > 0 && (
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={handleRemoveLastCoordinate}
                    className="flex-1 px-4 py-2 bg-yellow-100 text-yellow-700 rounded-lg hover:bg-yellow-200 transition-colors text-sm"
                  >
                    Quitar último punto
                  </button>
                  <button
                    type="button"
                    onClick={handleClearCoordinates}
                    className="flex-1 px-4 py-2 bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition-colors text-sm"
                  >
                    Limpiar ruta
                  </button>
                </div>
              )}
            </div>

            {/* Right Column - Map */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Trazar Ruta en el Mapa
              </label>
              <div className="border border-gray-300 rounded-lg overflow-hidden" style={{ height: '500px' }}>
                <MapContainer
                  center={mapCenter}
                  zoom={13}
                  style={{ height: '100%', width: '100%' }}
                >
                  <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                  />
                  <RouteDrawer coordinates={formData.coordinates} setCoordinates={(coords) => setFormData(prev => ({ ...prev, coordinates: coords }))} />
                  
                  {/* Draw the polyline */}
                  {polylinePositions.length > 0 && (
                    <Polyline
                      positions={polylinePositions}
                      color="#3B82F6"
                      weight={4}
                      opacity={0.7}
                    />
                  )}

                  {/* Show markers for each coordinate */}
                  {polylinePositions.map((pos, index) => (
                    <Marker
                      key={index}
                      position={pos}
                      icon={L.divIcon({
                        className: 'custom-div-icon',
                        html: `<div style="background-color: #3B82F6; color: white; border-radius: 50%; width: 24px; height: 24px; display: flex; align-items: center; justify-content: center; font-size: 12px; font-weight: bold; border: 2px solid white;">${index + 1}</div>`,
                        iconSize: [24, 24],
                        iconAnchor: [12, 12]
                      })}
                    >
                      <Popup>Punto {index + 1}</Popup>
                    </Marker>
                  ))}

                  {/* Show selected stops */}
                  {selectedStops.map((stop) => {
                    const parada = availableParadas.find(p => p.id_parada === stop.id_parada)
                    if (!parada) return null
                    return (
                      <Marker
                        key={`stop-${stop.id_parada}`}
                        position={[parada.latitud, parada.longitud]}
                      >
                        <Popup>
                          <div>
                            <strong>{parada.nombre}</strong>
                            <div className="text-xs">Secuencia: {stop.sequence}</div>
                          </div>
                        </Popup>
                      </Marker>
                    )
                  })}
                </MapContainer>
              </div>
            </div>
          </div>

          <div className="flex gap-3 justify-end mt-6 pt-6 border-t">
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={formData.coordinates.length < 2}
              className="px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed"
            >
              {pattern ? 'Actualizar' : 'Crear'} Ruta
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default PatternFormModal
