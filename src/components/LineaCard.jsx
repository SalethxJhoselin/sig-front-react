import { Bus, Calendar } from 'lucide-react'

const LineaCard = ({ linea, onEdit, onDelete }) => {
  return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow overflow-hidden border border-gray-100">
      {/* Header */}
      <div className="bg-primary-600 text-white p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Bus className="w-6 h-6" />
            <div>
              <div className="text-2xl font-bold">{linea.nombre}</div>
            </div>
          </div>
          
          {/* Badge del color */}
          <div className="bg-white bg-opacity-20 px-3 py-1 rounded text-sm font-semibold">
            {linea.color}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        {/* Descripción */}
        {linea.descripcion && (
          <p className="text-gray-600 text-sm mb-3">
            {linea.descripcion}
          </p>
        )}

        {/* Estado y fecha */}
        <div className="flex items-center justify-between mb-3">
          <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-semibold ${
            linea.activa 
              ? 'bg-green-100 text-green-800' 
              : 'bg-red-100 text-red-800'
          }`}>
            {linea.activa ? 'Activa' : 'Inactiva'}
          </span>
          
          {linea.fecha_creacion && (
            <div className="flex items-center gap-1 text-xs text-gray-500">
              <Calendar className="w-3 h-3" />
              {new Date(linea.fecha_creacion).toLocaleDateString()}
            </div>
          )}
        </div>

        {/* Botones de acción */}
        {(onEdit || onDelete) && (
          <div className="flex gap-2 pt-3 border-t">
            {onEdit && (
              <button
                onClick={() => onEdit(linea)}
                className="flex-1 px-3 py-2 bg-primary-600 text-white rounded hover:bg-primary-700 transition-colors text-sm font-medium"
              >
                Editar
              </button>
            )}
            {onDelete && (
              <button
                onClick={() => onDelete(linea)}
                className="flex-1 px-3 py-2 bg-red-600 text-white rounded hover:bg-red-700 transition-colors text-sm font-medium"
              >
                Eliminar
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

export default LineaCard
