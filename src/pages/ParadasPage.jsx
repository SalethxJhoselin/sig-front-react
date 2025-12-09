import { AlertCircle, MapPin, Plus, Search } from 'lucide-react'
import { useEffect, useState } from 'react'
import ParadaCard from '../components/ParadaCard'
import ParadaFormModal from '../components/ParadaFormModal'
import { useAuth } from '../contexts/AuthContext'
import paradaService from '../services/paradaService'

const ParadasPage = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [paradas, setParadas] = useState([])
  const [loading, setLoading] = useState(true)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingParada, setEditingParada] = useState(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState(null)
  const [success, setSuccess] = useState(null)
  const { user } = useAuth()

  // Cargar paradas
  useEffect(() => {
    loadParadas()
  }, [])

  const loadParadas = async () => {
    try {
      setLoading(true)
      const data = await paradaService.getParadas()
      setParadas(data)
      setError(null)
    } catch (err) {
      setError('Error al cargar las paradas')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  // Filtrar paradas
  const filteredParadas = paradas.filter(parada => {
    const matchesSearch = parada.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         (parada.descripcion && parada.descripcion.toLowerCase().includes(searchTerm.toLowerCase()))
    return matchesSearch && parada.activa
  })

  // Crear/Actualizar parada
  const handleSubmit = async (formData) => {
    try {
      setIsSubmitting(true)
      setError(null)
      
      if (editingParada) {
        await paradaService.updateParada(editingParada.id_parada, formData)
        setSuccess('Parada actualizada exitosamente')
      } else {
        await paradaService.createParada(formData)
        setSuccess('Parada creada exitosamente')
      }
      
      await loadParadas()
      setIsModalOpen(false)
      setEditingParada(null)
      
      // Limpiar mensaje de éxito después de 3 segundos
      setTimeout(() => setSuccess(null), 3000)
    } catch (err) {
      setError(err.message)
    } finally {
      setIsSubmitting(false)
    }
  }

  // Eliminar parada
  const handleDelete = async (id) => {
    if (!window.confirm('¿Estás seguro de que quieres eliminar esta parada?')) {
      return
    }
    
    try {
      await paradaService.deleteParada(id)
      setSuccess('Parada eliminada exitosamente')
      await loadParadas()
      setTimeout(() => setSuccess(null), 3000)
    } catch (err) {
      setError(err.message)
    }
  }

  // Abrir modal para crear
  const handleCreate = () => {
    setEditingParada(null)
    setIsModalOpen(true)
    setError(null)
  }

  // Abrir modal para editar
  const handleEdit = (parada) => {
    setEditingParada(parada)
    setIsModalOpen(true)
    setError(null)
  }

  // Cerrar modal
  const handleCloseModal = () => {
    setIsModalOpen(false)
    setEditingParada(null)
    setError(null)
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8 flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2 flex items-center gap-3">
            <MapPin className="w-8 h-8 text-primary-600" />
            Paradas de Transporte
          </h1>
          <p className="text-gray-600">
            Encuentra todas las paradas del sistema de transporte público
          </p>
        </div>
        
        {user && (
          <button
            onClick={handleCreate}
            className="flex items-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
          >
            <Plus className="w-5 h-5" />
            Nueva Parada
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
            placeholder="Buscar parada por nombre o descripción..."
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {/* Results Count */}
      <div className="mb-4 text-gray-600">
        {loading ? 'Cargando...' : `${filteredParadas.length} ${filteredParadas.length === 1 ? 'parada encontrada' : 'paradas encontradas'}`}
      </div>

      {/* Paradas Grid */}
      {loading ? (
        <div className="text-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
        </div>
      ) : (
        <>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredParadas.map((parada) => (
              <ParadaCard 
                key={parada.id_parada} 
                parada={parada}
                onEdit={user ? handleEdit : null}
                onDelete={user ? () => handleDelete(parada.id_parada) : null}
              />
            ))}
          </div>

          {filteredParadas.length === 0 && !loading && (
            <div className="text-center py-12">
              <MapPin className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500 text-lg">No se encontraron paradas con esos criterios</p>
            </div>
          )}
        </>
      )}

      {/* Modal */}
      <ParadaFormModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        onSubmit={handleSubmit}
        parada={editingParada}
        isLoading={isSubmitting}
      />
    </div>
  )
}

export default ParadasPage
