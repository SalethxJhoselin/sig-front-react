import { AlertCircle, Bus, Plus, Search } from 'lucide-react'
import { useEffect, useState } from 'react'
import LineaCard from '../components/LineaCard'
import LineaFormModal from '../components/LineaFormModal'
import { useAuth } from '../contexts/AuthContext'
import lineaService from '../services/lineaService'

const LineasPage = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedMode, setSelectedMode] = useState('all')
  const [lineas, setLineas] = useState([])
  const [loading, setLoading] = useState(true)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingLinea, setEditingLinea] = useState(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState(null)
  const [success, setSuccess] = useState(null)
  const { user } = useAuth()

  // Cargar líneas
  useEffect(() => {
    loadLineas()
  }, [])

  const loadLineas = async () => {
    try {
      setLoading(true)
      const data = await lineaService.getLineas()
      setLineas(data)
      setError(null)
    } catch (err) {
      setError('Error al cargar las líneas')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  // Filtrar líneas
  const filteredLineas = lineas.filter(linea => {
    const matchesSearch = linea.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         (linea.descripcion && linea.descripcion.toLowerCase().includes(searchTerm.toLowerCase()))
    return matchesSearch && linea.activa
  })

  // Crear/Actualizar línea
  const handleSubmit = async (formData) => {
    try {
      setIsSubmitting(true)
      setError(null)
      
      if (editingLinea) {
        await lineaService.updateLinea(editingLinea.id_linea, formData)
        setSuccess('Línea actualizada exitosamente')
      } else {
        await lineaService.createLinea(formData)
        setSuccess('Línea creada exitosamente')
      }
      
      await loadLineas()
      setIsModalOpen(false)
      setEditingLinea(null)
      
      // Limpiar mensaje de éxito después de 3 segundos
      setTimeout(() => setSuccess(null), 3000)
    } catch (err) {
      setError(err.message)
    } finally {
      setIsSubmitting(false)
    }
  }

  // Eliminar línea
  const handleDelete = async (id) => {
    if (!window.confirm('¿Estás seguro de que quieres eliminar esta línea?')) {
      return
    }
    
    try {
      await lineaService.deleteLinea(id)
      setSuccess('Línea eliminada exitosamente')
      await loadLineas()
      setTimeout(() => setSuccess(null), 3000)
    } catch (err) {
      setError(err.message)
    }
  }

  // Abrir modal para crear
  const handleCreate = () => {
    setEditingLinea(null)
    setIsModalOpen(true)
    setError(null)
  }

  // Abrir modal para editar
  const handleEdit = (linea) => {
    setEditingLinea(linea)
    setIsModalOpen(true)
    setError(null)
  }

  // Cerrar modal
  const handleCloseModal = () => {
    setIsModalOpen(false)
    setEditingLinea(null)
    setError(null)
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8 flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2 flex items-center gap-3">
            <Bus className="w-8 h-8 text-primary-600" />
            Líneas de Transporte
          </h1>
          <p className="text-gray-600">
            Explora todas las líneas de micros disponibles en Santa Cruz de la Sierra
          </p>
        </div>
        
        {user && (
          <button
            onClick={handleCreate}
            className="flex items-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
          >
            <Plus className="w-5 h-5" />
            Nueva Línea
          </button>
        )}
      </div>

      {/* Mensajes de éxito/error */}
      {success && (
        <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg flex items-center gap-2 text-green-800">
          <AlertCircle className="w-5 h-5" />
          {success}
        </div>
      )}
      
      {error && (
        <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex items-center gap-2 text-red-800">
          <AlertCircle className="w-5 h-5" />
          {error}
        </div>
      )}

      {/* Search */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-8">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Buscar línea por nombre o descripción..."
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {/* Results Count */}
      <div className="mb-4 text-gray-600">
        {loading ? 'Cargando...' : `${filteredLineas.length} ${filteredLineas.length === 1 ? 'línea encontrada' : 'líneas encontradas'}`}
      </div>

      {/* Lineas Grid */}
      {loading ? (
        <div className="text-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
        </div>
      ) : (
        <>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredLineas.map((linea) => (
              <LineaCard 
                key={linea.id_linea} 
                linea={linea}
                onEdit={user ? handleEdit : null}
                onDelete={user ? () => handleDelete(linea.id_linea) : null}
              />
            ))}
          </div>

          {filteredLineas.length === 0 && !loading && (
            <div className="text-center py-12">
              <Bus className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500 text-lg">No se encontraron líneas con esos criterios</p>
            </div>
          )}
        </>
      )}

      {/* Modal */}
      <LineaFormModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        onSubmit={handleSubmit}
        linea={editingLinea}
        isLoading={isSubmitting}
      />
    </div>
  )
}

export default LineasPage
