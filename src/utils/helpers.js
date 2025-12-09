/**
 * Formatea la distancia en kilómetros
 * @param {number} meters - Distancia en metros
 * @returns {string} Distancia formateada
 */
export const formatDistance = (meters) => {
  if (meters < 1000) {
    return `${Math.round(meters)} m`
  }
  return `${(meters / 1000).toFixed(1)} km`
}

/**
 * Formatea la duración en minutos
 * @param {number} minutes - Duración en minutos
 * @returns {string} Duración formateada
 */
export const formatDuration = (minutes) => {
  if (minutes < 60) {
    return `${minutes} min`
  }
  const hours = Math.floor(minutes / 60)
  const mins = minutes % 60
  return `${hours}h ${mins}min`
}

/**
 * Convierte código de color hex a RGB
 * @param {string} hex - Color en formato hex (sin #)
 * @returns {object} Objeto con r, g, b
 */
export const hexToRgb = (hex) => {
  const result = /^([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex)
  return result ? {
    r: parseInt(result[1], 16),
    g: parseInt(result[2], 16),
    b: parseInt(result[3], 16)
  } : null
}

/**
 * Determina si un color es claro u oscuro
 * @param {string} hex - Color en formato hex (sin #)
 * @returns {boolean} true si es claro, false si es oscuro
 */
export const isLightColor = (hex) => {
  const rgb = hexToRgb(hex)
  if (!rgb) return false
  const brightness = (rgb.r * 299 + rgb.g * 587 + rgb.b * 114) / 1000
  return brightness > 155
}

/**
 * Formatea coordenadas geográficas
 * @param {number} lat - Latitud
 * @param {number} lng - Longitud
 * @returns {string} Coordenadas formateadas
 */
export const formatCoordinates = (lat, lng) => {
  return `${lat.toFixed(6)}, ${lng.toFixed(6)}`
}

/**
 * Calcula la distancia entre dos puntos (Haversine)
 * @param {number} lat1 - Latitud punto 1
 * @param {number} lon1 - Longitud punto 1
 * @param {number} lat2 - Latitud punto 2
 * @param {number} lon2 - Longitud punto 2
 * @returns {number} Distancia en metros
 */
export const calculateDistance = (lat1, lon1, lat2, lon2) => {
  const R = 6371e3 // Radio de la Tierra en metros
  const φ1 = lat1 * Math.PI / 180
  const φ2 = lat2 * Math.PI / 180
  const Δφ = (lat2 - lat1) * Math.PI / 180
  const Δλ = (lon2 - lon1) * Math.PI / 180

  const a = Math.sin(Δφ / 2) * Math.sin(Δφ / 2) +
            Math.cos(φ1) * Math.cos(φ2) *
            Math.sin(Δλ / 2) * Math.sin(Δλ / 2)
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))

  return R * c // Distancia en metros
}

/**
 * Formatea un precio en bolivianos
 * @param {number} amount - Monto
 * @returns {string} Precio formateado
 */
export const formatPrice = (amount) => {
  return `Bs. ${amount.toFixed(2)}`
}

/**
 * Obtiene el icono del modo de transporte
 * @param {string} mode - Modo de transporte (BUS, TRAM, RAIL, etc.)
 * @returns {string} Nombre del icono
 */
export const getTransportIcon = (mode) => {
  const icons = {
    BUS: 'Bus',
    TRAM: 'Train',
    RAIL: 'Train',
    METRO: 'Train',
  }
  return icons[mode] || 'Bus'
}

/**
 * Valida coordenadas geográficas
 * @param {number} lat - Latitud
 * @param {number} lng - Longitud
 * @returns {boolean} true si son válidas
 */
export const isValidCoordinates = (lat, lng) => {
  return lat >= -90 && lat <= 90 && lng >= -180 && lng <= 180
}

/**
 * Debounce function
 * @param {Function} func - Función a ejecutar
 * @param {number} wait - Tiempo de espera en ms
 * @returns {Function} Función con debounce
 */
export const debounce = (func, wait) => {
  let timeout
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout)
      func(...args)
    }
    clearTimeout(timeout)
    timeout = setTimeout(later, wait)
  }
}
