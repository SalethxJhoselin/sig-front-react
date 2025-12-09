import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import { MapPin, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { MapContainer, Marker, TileLayer, useMapEvents } from 'react-leaflet'

// Fix para los iconos de Leaflet
delete L.Icon.Default.prototype._getIconUrl
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
})

// Componente para capturar clics en el mapa
function MapClickHandler({ onClick }) {
  useMapEvents({
    click(e) {
      onClick(e.latlng)
    },
  })
  return null
}

const ParadaFormModal = ({ isOpen, onClose, onSubmit, parada = null, isLoading = false }) => {
  // Centro de Santa Cruz de la Sierra por defecto
  const [formData, setFormData] = useState({
    nombre: parada?.nombre || '',
    latitud: parada?.latitud || -17.7833,
    longitud: parada?.longitud || -63.1821,
    descripcion: parada?.descripcion || '',
  })

  const [errors, setErrors] = useState({})
  const mapRef = useRef(null)

  // Actualizar posición cuando se edita una parada existente
  useEffect(() => {
    if (parada) {
      setFormData({
        nombre: parada.nombre || '',
        latitud: parada.latitud || -17.7833,
        longitud: parada.longitud || -63.1821,
        descripcion: parada.descripcion || '',
      })
    }
  }, [parada])

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
    // Limpiar error del campo
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }))
    }
  }

  const handleMapClick = (latlng) => {
    setFormData(prev => ({
      ...prev,
      latitud: latlng.lat.toFixed(6),
      longitud: latlng.lng.toFixed(6)
    }))
    // Limpiar errores de coordenadas
    setErrors(prev => {
      const newErrors = { ...prev }
      delete newErrors.latitud
      delete newErrors.longitud
      return newErrors
    })
  }

  const validate = () => {
    const newErrors = {}
    
    if (!formData.nombre.trim()) {
      newErrors.nombre = 'El nombre es requerido'
    }
    
    if (!formData.latitud) {
      newErrors.latitud = 'La latitud es requerida'
    } else if (isNaN(formData.latitud) || formData.latitud < -90 || formData.latitud > 90) {
      newErrors.latitud = 'Latitud inválida (debe estar entre -90 y 90)'
    }
    
    if (!formData.longitud) {
      newErrors.longitud = 'La longitud es requerida'
    } else if (isNaN(formData.longitud) || formData.longitud < -180 || formData.longitud > 180) {
      newErrors.longitud = 'Longitud inválida (debe estar entre -180 y 180)'
    }
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (validate()) {
      onSubmit(formData)
    }
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b">
          <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
            <MapPin className="w-6 h-6 text-primary-600" />
            {parada ? 'Editar Parada' : 'Nueva Parada'}
          </h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600"
            disabled={isLoading}
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {/* Nombre */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Nombre de la Parada *
            </label>
            <input
              type="text"
              name="nombre"
              value={formData.nombre}
              onChange={handleChange}
              className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent ${
                errors.nombre ? 'border-red-500' : 'border-gray-300'
              }`}
              placeholder="Ej: Plaza 24 de Septiembre"
              disabled={isLoading}
            />
            {errors.nombre && (
              <p className="mt-1 text-sm text-red-600">{errors.nombre}</p>
            )}
          </div>

          {/* Mapa para seleccionar ubicación */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Ubicación de la Parada *
            </label>
            <p className="text-sm text-gray-500 mb-2">
              Haz clic en el mapa para seleccionar la ubicación de la parada
            </p>
            <div className="border border-gray-300 rounded-lg overflow-hidden" style={{ height: '300px' }}>
              <MapContainer
                center={[formData.latitud, formData.longitud]}
                zoom={13}
                style={{ height: '100%', width: '100%' }}
                ref={mapRef}
              >
                <TileLayer
                  attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                  url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />
                <MapClickHandler onClick={handleMapClick} />
                {formData.latitud && formData.longitud && (
                  <Marker position={[formData.latitud, formData.longitud]} />
                )}
              </MapContainer>
            </div>
          </div>

          {/* Coordenadas (solo lectura, se actualizan desde el mapa) */}
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Latitud
              </label>
              <input
                type="text"
                value={formData.latitud}
                readOnly
                className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-gray-50 text-gray-700"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Longitud
              </label>
              <input
                type="text"
                value={formData.longitud}
                readOnly
                className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-gray-50 text-gray-700"
              />
            </div>
          </div>

          {/* Descripción */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Descripción
            </label>
            <textarea
              name="descripcion"
              value={formData.descripcion}
              onChange={handleChange}
              rows={3}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              placeholder="Descripción de la parada..."
              disabled={isLoading}
            />
          </div>

          {/* Botones */}
          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
              disabled={isLoading}
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="flex-1 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors disabled:bg-gray-400"
              disabled={isLoading}
            >
              {isLoading ? 'Guardando...' : (parada ? 'Actualizar' : 'Crear Parada')}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default ParadaFormModal
