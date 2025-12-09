import { Calendar, MapPin } from 'lucide-react'

const ParadaCard = ({ parada, onEdit, onDelete }) => {
  return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow p-6 border border-gray-100">
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <h3 className="font-bold text-lg mb-2 flex items-center gap-2">
            <MapPin className="w-5 h-5 text-primary-600" />
            {parada.nombre}
          </h3>
          {parada.descripcion && (
            <p className="text-gray-600 text-sm">{parada.descripcion}</p>
          )}
        </div>
        
        <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold ${
          parada.activa 
            ? 'bg-green-100 text-green-800' 
            : 'bg-red-100 text-red-800'
        }`}>
          {parada.activa ? 'Activa' : 'Inactiva'}
        </span>
      </div>

      {/* Coordinates */}
      <div className="bg-gray-50 rounded-lg p-3 mb-4">
        <div className="grid grid-cols-2 gap-2 text-sm">
          <div>
            <span className="text-gray-500">Latitud:</span>
            <div className="font-mono font-medium">{parada.latitud}</div>
          </div>
          <div>
            <span className="text-gray-500">Longitud:</span>
            <div className="font-mono font-medium">{parada.longitud}</div>
          </div>
        </div>
      </div>

      {/* Fecha creación */}
      {parada.fecha_creacion && (
        <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
          <Calendar className="w-4 h-4" />
          <span>Creada: {new Date(parada.fecha_creacion).toLocaleDateString()}</span>
        </div>
      )}

      {/* Botones de acción */}
      {(onEdit || onDelete) && (
        <div className="flex gap-2 pt-4 border-t">
          {onEdit && (
            <button
              onClick={() => onEdit(parada)}
              className="flex-1 px-3 py-2 bg-primary-600 text-white rounded hover:bg-primary-700 transition-colors text-sm font-medium"
            >
              Editar
            </button>
          )}
          {onDelete && (
            <button
              onClick={() => onDelete(parada)}
              className="flex-1 px-3 py-2 bg-red-600 text-white rounded hover:bg-red-700 transition-colors text-sm font-medium"
            >
              Eliminar
            </button>
          )}
        </div>
      )}
    </div>
  )
}

export default ParadaCard
