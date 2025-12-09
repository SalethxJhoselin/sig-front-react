import { Plus, Route, Search } from 'lucide-react'
import { useEffect, useState } from 'react'
import PatternCard from '../components/PatternCard'
import PatternFormModal from '../components/PatternFormModal'
import ErrorMessage from '../components/common/ErrorMessage'
import Loading from '../components/common/Loading'
import lineaService from '../services/lineaService'
import patternService from '../services/patternService'

const RutasPage = () => {
  const [patterns, setPatterns] = useState([])
  const [lineas, setLineas] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [selectedPattern, setSelectedPattern] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [filterLinea, setFilterLinea] = useState('')

  useEffect(() => {
    loadData()
  }, [])

  const loadData = async () => {
    try {
      setLoading(true)
      setError(null)
      const [patternsData, lineasData] = await Promise.all([
        patternService.getAllPatterns(),
        lineaService.getLineas()
      ])
      setPatterns(patternsData)
      setLineas(lineasData)
    } catch (err) {
      console.error('Error loading data:', err)
      setError('Error al cargar las rutas')
    } finally {
      setLoading(false)
    }
  }

  const handleCreate = () => {
    setSelectedPattern(null)
    setIsModalOpen(true)
  }

  const handleEdit = (pattern) => {
    setSelectedPattern(pattern)
    setIsModalOpen(true)
  }

  const handleDelete = async (pattern) => {
    if (!window.confirm(`¿Estás seguro de eliminar la ruta "${pattern.name}"?`)) {
      return
    }

    try {
      await patternService.deletePattern(pattern.id)
      await loadData()
    } catch (err) {
      console.error('Error deleting pattern:', err)
      alert('Error al eliminar la ruta')
    }
  }

  const handleSubmit = async (patternData) => {
    try {
      if (selectedPattern) {
        await patternService.updatePattern(selectedPattern.id, patternData)
      } else {
        await patternService.createPattern(patternData)
      }
      
      setIsModalOpen(false)
      setSelectedPattern(null)
      await loadData()
    } catch (err) {
      console.error('Error saving pattern:', err)
      alert('Error al guardar la ruta')
    }
  }

  const getLineaById = (id_linea) => {
    return lineas.find(l => l.id_linea === id_linea)
  }

  const filteredPatterns = patterns.filter(pattern => {
    const matchesSearch = pattern.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         pattern.code.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesLinea = !filterLinea || pattern.id_linea === parseInt(filterLinea)
    return matchesSearch && matchesLinea
  })

  if (loading) {
    return <Loading />
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-2">
                <Route className="w-8 h-8 text-primary-600" />
                Rutas de Transporte
              </h1>
              <p className="text-gray-600 mt-1">
                Gestiona las rutas (patterns) de las líneas de transporte
              </p>
            </div>
            <button
              onClick={handleCreate}
              className="bg-primary-600 text-white px-6 py-3 rounded-lg hover:bg-primary-700 transition-colors flex items-center gap-2 shadow-md"
            >
              <Plus className="w-5 h-5" />
              Nueva Ruta
            </button>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="bg-white rounded-lg shadow-sm p-4 mb-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Buscar por nombre o código..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
            </div>
            <div>
              <select
                value={filterLinea}
                onChange={(e) => setFilterLinea(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              >
                <option value="">Todas las líneas</option>
                {lineas.map(linea => (
                  <option key={linea.id_linea} value={linea.id_linea}>
                    {linea.nombre}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Error Message */}
        {error && (
          <div className="mb-6">
            <ErrorMessage message={error} />
          </div>
        )}

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Total Rutas</p>
                <p className="text-3xl font-bold text-gray-900 mt-1">{patterns.length}</p>
              </div>
              <Route className="w-12 h-12 text-primary-600 opacity-20" />
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Rutas de Ida</p>
                <p className="text-3xl font-bold text-green-600 mt-1">
                  {patterns.filter(p => p.sentido === 'ida').length}
                </p>
              </div>
              <Route className="w-12 h-12 text-green-600 opacity-20" />
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Rutas de Vuelta</p>
                <p className="text-3xl font-bold text-orange-600 mt-1">
                  {patterns.filter(p => p.sentido === 'vuelta').length}
                </p>
              </div>
              <Route className="w-12 h-12 text-orange-600 opacity-20" />
            </div>
          </div>
        </div>

        {/* Patterns Grid */}
        {filteredPatterns.length === 0 ? (
          <div className="bg-white rounded-lg shadow-sm p-12 text-center">
            <Route className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              No hay rutas
            </h3>
            <p className="text-gray-600 mb-6">
              {searchTerm || filterLinea 
                ? 'No se encontraron rutas con los filtros aplicados'
                : 'Comienza creando tu primera ruta'}
            </p>
            {!searchTerm && !filterLinea && (
              <button
                onClick={handleCreate}
                className="bg-primary-600 text-white px-6 py-3 rounded-lg hover:bg-primary-700 transition-colors inline-flex items-center gap-2"
              >
                <Plus className="w-5 h-5" />
                Crear Primera Ruta
              </button>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPatterns.map((pattern) => (
              <PatternCard
                key={pattern.id}
                pattern={pattern}
                linea={getLineaById(pattern.id_linea)}
                onEdit={handleEdit}
                onDelete={handleDelete}
              />
            ))}
          </div>
        )}
      </div>

      {/* Modal */}
      <PatternFormModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false)
          setSelectedPattern(null)
        }}
        onSubmit={handleSubmit}
        pattern={selectedPattern}
        lineas={lineas}
      />
    </div>
  )
}

export default RutasPage
