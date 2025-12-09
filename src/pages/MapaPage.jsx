import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import { Layers, Map as MapIcon } from 'lucide-react'
import { useEffect, useState } from 'react'
import { MapContainer, Marker, Polyline, Popup, TileLayer } from 'react-leaflet'
import ErrorMessage from '../components/common/ErrorMessage'
import Loading from '../components/common/Loading'
import lineaService from '../services/lineaService'
import paradaService from '../services/paradaService'
import patternService from '../services/patternService'

// Fix for default marker icons in react-leaflet
delete L.Icon.Default.prototype._getIconUrl
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
})

const MapaPage = () => {
  const [paradas, setParadas] = useState([])
  const [lineas, setLineas] = useState([])
  const [patterns, setPatterns] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  // Centro de Santa Cruz de la Sierra
  const center = [-17.7833, -63.1821]

  useEffect(() => {
    loadMapData()
  }, [])

  const loadMapData = async () => {
    try {
      setLoading(true)
      setError(null)
      
      const [paradasData, lineasData, patternsData] = await Promise.all([
        paradaService.getParadas(),
        lineaService.getLineas(),
        patternService.getAllPatterns()
      ])
      
      setParadas(paradasData)
      setLineas(lineasData)
      setPatterns(patternsData)
    } catch (err) {
      console.error('Error loading map data:', err)
      setError('Error al cargar los datos del mapa')
    } finally {
      setLoading(false)
    }
  }

  const getLineColor = (color) => {
    // If color already has #, return as is, otherwise add #
    return color?.startsWith('#') ? color : `#${color || '0088FF'}`
  }

  const getLineById = (id_linea) => {
    return lineas.find(l => l.id_linea === id_linea)
  }

  if (loading) {
    return <Loading />
  }

  if (error) {
    return (
      <div className="p-8">
        <ErrorMessage message={error} />
      </div>
    )
  }

  return (
    <div className="h-[calc(100vh-64px)]">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                <MapIcon className="w-6 h-6 text-primary-600" />
                Mapa Interactivo
              </h1>
              <p className="text-sm text-gray-600">Visualiza todas las rutas y paradas en el mapa</p>
            </div>
            
            <div className="flex gap-2">
              <button className="bg-white border border-gray-300 px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors flex items-center gap-2">
                <Layers className="w-4 h-4" />
                Capas
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Map */}
      <div className="h-full">
        <MapContainer
          center={center}
          zoom={13}
          style={{ height: '100%', width: '100%' }}
          className="z-0"
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          
          {/* Markers para paradas */}
          {paradas.map((parada) => (
            <Marker
              key={parada.id_parada}
              position={[parada.latitud, parada.longitud]}
            >
              <Popup>
                <div className="p-2">
                  <h3 className="font-bold text-sm mb-1">{parada.nombre}</h3>
                  <p className="text-xs text-gray-600">{parada.descripcion}</p>
                  <div className="mt-2 text-xs text-gray-500">
                    <div>Lat: {parada.latitud}</div>
                    <div>Lng: {parada.longitud}</div>
                  </div>
                </div>
              </Popup>
            </Marker>
          ))}

          {/* Polylines para patterns (rutas) */}
          {patterns.map((pattern) => {
            const linea = getLineById(pattern.id_linea)
            // Las coordenadas vienen en geometry_geojson.coordinates como [[lng, lat], ...] 
            // Leaflet necesita [lat, lng]
            const positions = pattern.geometry_geojson?.coordinates 
              ? pattern.geometry_geojson.coordinates.map(coord => [coord[1], coord[0]])
              : []
            
            if (positions.length === 0) return null
            
            return (
              <Polyline
                key={pattern.id}
                positions={positions}
                color={getLineColor(linea?.color)}
                weight={4}
                opacity={0.7}
              >
                <Popup>
                  <div className="p-2">
                    <h3 className="font-bold text-sm">{pattern.name}</h3>
                    <p className="text-xs text-gray-600">Código: {pattern.code}</p>
                    <p className="text-xs text-gray-600">Sentido: {pattern.sentido}</p>
                    {linea && (
                      <div className="mt-2">
                        <span className="text-xs font-medium" style={{ color: getLineColor(linea.color) }}>
                          {linea.nombre || pattern.nombre_linea}
                        </span>
                      </div>
                    )}
                    <p className="text-xs text-gray-500 mt-1">
                      Paradas: {pattern.stops?.length || 0}
                    </p>
                  </div>
                </Popup>
              </Polyline>
            )
          })}
        </MapContainer>
      </div>

      {/* Legend */}
      <div className="absolute bottom-8 right-8 bg-white rounded-lg shadow-lg p-4 z-[1000] max-w-xs">
        <h3 className="font-bold text-sm mb-3 flex items-center gap-2">
          <Layers className="w-4 h-4" />
          Leyenda
        </h3>
        <div className="space-y-2 text-xs">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-blue-500 rounded-full"></div>
            <span>Paradas de buses</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-8 h-1 bg-red-500"></div>
            <span>Líneas de transporte</span>
          </div>
        </div>
        <div className="mt-3 pt-3 border-t text-xs text-gray-600">
          Total: {paradas.length} paradas, {patterns.length} rutas
        </div>
      </div>
    </div>
  )
}

export default MapaPage
