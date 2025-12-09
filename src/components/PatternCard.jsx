import { Edit2, Eye, MapPin, Route, Trash2 } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

const PatternCard = ({ pattern, linea, onEdit, onDelete }) => {
  const navigate = useNavigate()
  
  const getLineColor = (color) => {
    return color?.startsWith('#') ? color : `#${color || '0088FF'}`
  }

  const handleView = () => {
    navigate(`/rutas/${encodeURIComponent(pattern.id)}`)
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <Route className="w-5 h-5 text-primary-600" />
            <h3 className="text-lg font-bold text-gray-900">{pattern.name}</h3>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium text-gray-600">Código:</span>
            <span className="text-sm font-bold text-gray-900">{pattern.code}</span>
          </div>
        </div>
        
        <div className="flex gap-2">
          <button
            onClick={handleView}
            className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors"
            title="Ver Detalles"
          >
            <Eye className="w-5 h-5" />
          </button>
          <button
            onClick={() => onEdit(pattern)}
            className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
            title="Editar"
          >
            <Edit2 className="w-5 h-5" />
          </button>
          <button
            onClick={() => onDelete(pattern)}
            className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
            title="Eliminar"
          >
            <Trash2 className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div className="space-y-3">
        {/* Línea asociada */}
        {linea && (
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-600">Línea:</span>
            <span
              className="px-3 py-1 rounded-full text-sm font-medium text-white"
              style={{ backgroundColor: getLineColor(linea.color) }}
            >
              {linea.nombre || pattern.nombre_linea}
            </span>
          </div>
        )}

        {!linea && pattern.nombre_linea && (
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-600">Línea:</span>
            <span className="px-3 py-1 rounded-full text-sm font-medium bg-gray-600 text-white">
              {pattern.nombre_linea}
            </span>
          </div>
        )}

        {/* Sentido */}
        <div className="flex items-center gap-2">
          <span className="text-sm text-gray-600">Sentido:</span>
          <span className={`px-2 py-1 rounded text-xs font-medium ${
            pattern.sentido === 'ida' 
              ? 'bg-green-100 text-green-800' 
              : 'bg-orange-100 text-orange-800'
          }`}>
            {pattern.sentido.toUpperCase()}
          </span>
        </div>

        {/* Paradas */}
        <div className="flex items-center gap-2">
          <MapPin className="w-4 h-4 text-gray-500" />
          <span className="text-sm text-gray-600">
            {pattern.stops?.length || 0} paradas en esta ruta
          </span>
        </div>

        {/* Coordenadas */}
        <div className="flex items-center gap-2">
          <Route className="w-4 h-4 text-gray-500" />
          <span className="text-sm text-gray-600">
            {pattern.geometry_geojson?.coordinates?.length || 0} puntos en el trazado
          </span>
        </div>
      </div>

      {/* ID Pattern */}
      <div className="mt-4 pt-4 border-t border-gray-100">
        <span className="text-xs text-gray-400 font-mono">{pattern.id}</span>
      </div>
    </div>
  )
}

export default PatternCard
