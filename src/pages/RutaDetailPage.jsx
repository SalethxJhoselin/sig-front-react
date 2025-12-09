import L from 'leaflet'
import { ArrowLeft, Info, MapPin, Navigation, Route } from 'lucide-react'
import { useEffect, useState } from 'react'
import { MapContainer, Marker, Polyline, Popup, TileLayer } from 'react-leaflet'
import { useNavigate, useParams } from 'react-router-dom'
import ErrorMessage from '../components/common/ErrorMessage'
import Loading from '../components/common/Loading'
import lineaService from '../services/lineaService'
import paradaService from '../services/paradaService'
import patternService from '../services/patternService'

const RutaDetailPage = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [pattern, setPattern] = useState(null)
  const [linea, setLinea] = useState(null)
  const [paradas, setParadas] = useState([])
  const [allPatterns, setAllPatterns] = useState([])
  const [allLineas, setAllLineas] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    loadPatternDetail()
  }, [id])

  const loadPatternDetail = async () => {
    try {
      setLoading(true)
      setError(null)

      // Load pattern
      const patternData = await patternService.getPatternById(id)
      setPattern(patternData)

      // Load all patterns and lines for background display
      const [allPatternsData, lineaData] = await Promise.all([
        patternService.getAllPatterns(),
        lineaService.getLineas()
      ])
      
      setAllPatterns(allPatternsData)
      setAllLineas(lineaData)
      
      const associatedLinea = lineaData.find(l => l.id_linea === patternData.id_linea)
      setLinea(associatedLinea)

      // Load all stops to match with pattern stops
      if (patternData.stops && patternData.stops.length > 0) {
        const allParadas = await paradaService.getParadas()
        const patternParadas = patternData.stops
          .map(stop => {
            const parada = allParadas.find(p => p.id_parada === stop.id_parada)
            return parada ? { ...parada, sequence: stop.sequence } : null
          })
          .filter(p => p !== null)
          .sort((a, b) => a.sequence - b.sequence)
        
        setParadas(patternParadas)
      }
    } catch (err) {
      console.error('Error loading pattern detail:', err)
      setError('Error al cargar los detalles de la ruta')
    } finally {
      setLoading(false)
    }
  }

  const getLineColor = (color) => {
    return color?.startsWith('#') ? color : `#${color || '0088FF'}`
  }

  const getLineById = (id_linea) => {
    return allLineas.find(l => l.id_linea === id_linea)
  }

  if (loading) {
    return <Loading />
  }

  if (error || !pattern) {
    return (
      <div className="min-h-screen bg-gray-50 p-8">
        <ErrorMessage message={error || 'Ruta no encontrada'} />
        <button
          onClick={() => navigate('/rutas')}
          className="mt-4 px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
        >
          Volver a Rutas
        </button>
      </div>
    )
  }

  // Convert coordinates for Leaflet [lng, lat] -> [lat, lng]
  const rawCoords = pattern.coordinates || pattern.geometry_geojson?.coordinates || []
  const polylinePositions = Array.isArray(rawCoords)
    ? rawCoords.map(coord => [coord[1], coord[0]])
    : []
  // Color destacado para la ruta (azul)
  const routeColor = '#2563EB'
  const mapCenter = polylinePositions.length > 0 ? polylinePositions[0] : [-17.7833, -63.1821]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <button
            onClick={() => navigate('/rutas')}
            className="mb-4 flex items-center gap-2 text-primary-600 hover:text-primary-700 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            Volver a Rutas
          </button>

          <div className="flex items-start justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-2">
                <Route className="w-8 h-8 text-primary-600" />
                {pattern.name}
              </h1>
              <p className="text-gray-600 mt-1">Detalles completos de la ruta</p>
            </div>
            
            {linea && (
              <span
                className="px-4 py-2 rounded-full text-white font-bold text-lg"
                style={{ backgroundColor: getLineColor(linea.color) }}
              >
                {linea.nombre}
              </span>
            )}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Information */}
          <div className="lg:col-span-1 space-y-6">
            {/* Basic Info Card */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                <Info className="w-5 h-5 text-primary-600" />
                Información Básica
              </h2>
              
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-gray-600">Código</label>
                  <p className="text-lg font-bold text-gray-900">{pattern.code}</p>
                </div>

                <div>
                  <label className="text-sm font-medium text-gray-600">Nombre</label>
                  <p className="text-lg text-gray-900">{pattern.name}</p>
                </div>

                <div>
                  <label className="text-sm font-medium text-gray-600">Sentido</label>
                  <p>
                    <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${
                      pattern.sentido === 'ida' 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-orange-100 text-orange-800'
                    }`}>
                      {pattern.sentido.toUpperCase()}
                    </span>
                  </p>
                </div>

                {linea && (
                  <div>
                    <label className="text-sm font-medium text-gray-600">Línea Asociada</label>
                    <div className="mt-1">
                      <span
                        className="inline-block px-3 py-1 rounded-full text-white font-medium"
                        style={{ backgroundColor: getLineColor(linea.color) }}
                      >
                        {linea.nombre}
                      </span>
                      {linea.descripcion && (
                        <p className="text-sm text-gray-600 mt-2">{linea.descripcion}</p>
                      )}
                    </div>
                  </div>
                )}

                <div>
                  <label className="text-sm font-medium text-gray-600">ID de Ruta</label>
                  <p className="text-xs font-mono text-gray-500 bg-gray-100 p-2 rounded">
                    {pattern.id}
                  </p>
                </div>
              </div>
            </div>

            {/* Statistics Card */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                <Navigation className="w-5 h-5 text-primary-600" />
                Estadísticas
              </h2>
              
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                  <span className="text-sm font-medium text-gray-700">Puntos de Ruta</span>
                  <span className="text-2xl font-bold text-blue-600">
                    {pattern.geometry_geojson?.coordinates?.length || 0}
                  </span>
                </div>

                <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                  <span className="text-sm font-medium text-gray-700">Paradas</span>
                  <span className="text-2xl font-bold text-green-600">
                    {pattern.stops?.length || 0}
                  </span>
                </div>
              </div>
            </div>

            {/* Stops List */}
            {paradas.length > 0 && (
              <div className="bg-white rounded-lg shadow-md p-6">
                <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-primary-600" />
                  Paradas ({paradas.length})
                </h2>
                
                <div className="space-y-2 max-h-96 overflow-y-auto">
                  {paradas.map((parada, index) => (
                    <div
                      key={parada.id_parada}
                      className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                    >
                      <div className="flex-shrink-0 w-8 h-8 bg-primary-600 text-white rounded-full flex items-center justify-center font-bold text-sm">
                        {parada.sequence}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-gray-900">{parada.nombre}</p>
                        {parada.descripcion && (
                          <p className="text-xs text-gray-600 mt-1">{parada.descripcion}</p>
                        )}
                        <p className="text-xs text-gray-500 mt-1">
                          {parada.latitud.toFixed(4)}, {parada.longitud.toFixed(4)}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right Column - Map */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-md overflow-hidden">
              <div className="p-4 border-b bg-gray-50">
                <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                  <Route className="w-5 h-5 text-primary-600" />
                  Visualización de la Ruta
                </h2>
              </div>
              
              <div style={{ height: '700px' }}>
                <MapContainer
                  center={mapCenter}
                  zoom={13}
                  style={{ height: '100%', width: '100%' }}
                >
                  <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                  />

                  {/* Background: All other patterns with lower opacity */}
                  {allPatterns
                    .filter(p => p.id !== pattern.id)
                    .map((otherPattern) => {
                      const otherLinea = getLineById(otherPattern.id_linea)
                      const otherPositions = otherPattern.geometry_geojson?.coordinates 
                        ? otherPattern.geometry_geojson.coordinates.map(coord => [coord[1], coord[0]])
                        : []
                      
                      if (otherPositions.length === 0) return null
                      
                      return (
                        <Polyline
                          key={`bg-${otherPattern.id}`}
                          positions={otherPositions}
                          color={getLineColor(otherLinea?.color)}
                          weight={3}
                          opacity={0.3}
                        >
                          <Popup>
                            <div className="p-2">
                              <h3 className="font-bold text-sm">{otherPattern.name}</h3>
                              <p className="text-xs text-gray-600">Código: {otherPattern.code}</p>
                              <p className="text-xs text-gray-600">Sentido: {otherPattern.sentido}</p>
                              {otherLinea && (
                                <div className="mt-2">
                                  <span className="text-xs font-medium" style={{ color: getLineColor(otherLinea.color) }}>
                                    {otherLinea.nombre || otherPattern.nombre_linea}
                                  </span>
                                </div>
                              )}
                            </div>
                          </Popup>
                        </Polyline>
                      )
                    })}

                  {/* Current Route Polyline - emphasized (shadow + main line) */}
                  {polylinePositions.length > 1 && (
                    <>
                      {/* subtle shadow to improve visibility under markers */}
                      <Polyline
                        positions={polylinePositions}
                        color="#000"
                        weight={8}
                        opacity={0.12}
                        lineJoin="round"
                        lineCap="round"
                      />

                      {/* main solid line */}
                      <Polyline
                        positions={polylinePositions}
                        color={routeColor}
                        weight={6}
                        opacity={0.95}
                        lineJoin="round"
                        lineCap="round"
                        smoothFactor={1.0}
                      >
                        <Popup>
                          <div className="p-2">
                            <h3 className="font-bold">{pattern.name}</h3>
                            <p className="text-sm text-gray-600">Código: {pattern.code}</p>
                            <p className="text-sm text-gray-600">Sentido: {pattern.sentido}</p>
                          </div>
                        </Popup>
                      </Polyline>
                    </>
                  )}

                  {/* Route Points */}
                  {polylinePositions.map((pos, index) => (
                    <Marker
                      key={`point-${index}`}
                      position={pos}
                      icon={L.divIcon({
                        className: 'custom-div-icon',
                        html: `<div style="background-color: ${routeColor}; color: white; border-radius: 50%; width: 22px; height: 22px; display: flex; align-items: center; justify-content: center; font-size: 11px; font-weight: bold; border: 2px solid white; box-shadow: 0 2px 4px rgba(0,0,0,0.3);">${index + 1}</div>`,
                        iconSize: [22, 22],
                        iconAnchor: [11, 11]
                      })}
                    >
                      <Popup>
                        <div className="text-sm">
                          <strong>Punto {index + 1}</strong>
                          <div className="text-xs text-gray-600 mt-1">
                            Lat: {pos[0].toFixed(6)}<br />
                            Lng: {pos[1].toFixed(6)}
                          </div>
                        </div>
                      </Popup>
                    </Marker>
                  ))}

                  {/* Stop Markers */}
                  {paradas.map((parada) => (
                    <Marker
                      key={`stop-${parada.id_parada}`}
                      position={[parada.latitud, parada.longitud]}
                      icon={L.divIcon({
                        className: 'custom-stop-icon',
                        html: `<div style="background-color: white; color: ${routeColor}; border-radius: 50%; width: 32px; height: 32px; display: flex; align-items: center; justify-content: center; font-size: 14px; font-weight: bold; border: 3px solid ${routeColor}; box-shadow: 0 2px 8px rgba(0,0,0,0.4);">${parada.sequence}</div>`,
                        iconSize: [32, 32],
                        iconAnchor: [16, 16]
                      })}
                    >
                      <Popup>
                        <div className="p-2">
                          <div className="flex items-center gap-2 mb-2">
                            <div 
                              className="w-6 h-6 rounded-full flex items-center justify-center text-white text-xs font-bold"
                              style={{ backgroundColor: getLineColor(linea?.color) }}
                            >
                              {parada.sequence}
                            </div>
                            <h3 className="font-bold">{parada.nombre}</h3>
                          </div>
                          {parada.descripcion && (
                            <p className="text-sm text-gray-600 mb-2">{parada.descripcion}</p>
                          )}
                          <div className="text-xs text-gray-500">
                            <div>Lat: {parada.latitud.toFixed(6)}</div>
                            <div>Lng: {parada.longitud.toFixed(6)}</div>
                          </div>
                        </div>
                      </Popup>
                    </Marker>
                  ))}

                  {/* Start Marker */}
                  {polylinePositions.length > 0 && (
                    <Marker
                      position={polylinePositions[0]}
                      icon={L.divIcon({
                        className: 'custom-start-icon',
                        html: `<div style="background-color: ${routeColor}; color: white; border-radius: 50%; width: 36px; height: 36px; display: flex; align-items: center; justify-content: center; font-size: 12px; font-weight: bold; border: 3px solid white; box-shadow: 0 3px 10px rgba(0,0,0,0.5);">INICIO</div>`,
                        iconSize: [36, 36],
                        iconAnchor: [18, 18]
                      })}
                    >
                      <Popup>
                        <div className="text-sm font-bold text-green-600">
                          Inicio de la Ruta
                        </div>
                      </Popup>
                    </Marker>
                  )}

                  {/* End Marker */}
                  {polylinePositions.length > 1 && (
                    <Marker
                      position={polylinePositions[polylinePositions.length - 1]}
                      icon={L.divIcon({
                        className: 'custom-end-icon',
                        html: `<div style="background-color: ${routeColor}; color: white; border-radius: 50%; width: 36px; height: 36px; display: flex; align-items: center; justify-content: center; font-size: 12px; font-weight: bold; border: 3px solid white; box-shadow: 0 3px 10px rgba(0,0,0,0.5);">FIN</div>`,
                        iconSize: [36, 36],
                        iconAnchor: [18, 18]
                      })}
                    >
                      <Popup>
                        <div className="text-sm font-bold text-red-600">
                          Fin de la Ruta
                        </div>
                      </Popup>
                    </Marker>
                  )}
                </MapContainer>
              </div>
            </div>

            {/* Legend */}
            <div className="mt-4 bg-white rounded-lg shadow-md p-4">
              <h3 className="font-bold text-sm mb-3">Leyenda</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-xs">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center text-white text-[8px] font-bold">
                    INICIO
                  </div>
                  <span>Punto de Inicio</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 bg-red-500 rounded-full flex items-center justify-center text-white text-[8px] font-bold">
                    FIN
                  </div>
                  <span>Punto Final</span>
                </div>
                <div className="flex items-center gap-2">
                  <div 
                    className="w-6 h-6 rounded-full flex items-center justify-center text-white text-xs font-bold border-2 border-white"
                    style={{ backgroundColor: getLineColor(linea?.color) }}
                  >
                    1
                  </div>
                  <span>Paradas</span>
                </div>
                <div className="flex items-center gap-2">
                  <div 
                    className="w-6 h-1 rounded"
                    style={{ backgroundColor: getLineColor(linea?.color) }}
                  ></div>
                  <span>Trazado de Ruta</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default RutaDetailPage
