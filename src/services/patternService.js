import { API_ENDPOINTS } from '../config/api'
import apiService from './apiService'

class PatternService {
  // Get all patterns with pagination
  async getPatterns(skip = 0, limit = 100) {
    try {
      const url = `${API_ENDPOINTS.PATTERNS}/?skip=${skip}&limit=${limit}`
      const response = await apiService.get(url)
      // Normalize response: if backend returns geometry_geojson, expose `coordinates` for the frontend
      if (Array.isArray(response)) {
        return response.map(r => ({
          ...r,
          coordinates: r.coordinates || (r.geometry_geojson ? r.geometry_geojson.coordinates : r.coordinates),
        }))
      }
      return {
        ...response,
        coordinates: response.coordinates || (response.geometry_geojson ? response.geometry_geojson.coordinates : response.coordinates),
      }
    } catch (error) {
      console.error('Error fetching patterns:', error)
      throw error
    }
  }

  // Get all patterns (fetch all by using high limit)
  async getAllPatterns() {
    try {
      const response = await apiService.get(`${API_ENDPOINTS.PATTERNS}/?skip=0&limit=1000`)
      // Ensure each pattern has a `coordinates` field (frontend expects it)
      if (Array.isArray(response)) {
        return response.map(r => ({
          ...r,
          coordinates: r.coordinates || (r.geometry_geojson ? r.geometry_geojson.coordinates : r.coordinates),
        }))
      }
      return response
    } catch (error) {
      console.error('Error fetching all patterns:', error)
      throw error
    }
  }

  // Get pattern by ID
  async getPatternById(id) {
    try {
      const response = await apiService.get(`${API_ENDPOINTS.PATTERNS}/${encodeURIComponent(id)}`)
      // Normalize single pattern
      return {
        ...response,
        coordinates: response.coordinates || (response.geometry_geojson ? response.geometry_geojson.coordinates : response.coordinates),
      }
    } catch (error) {
      console.error('Error fetching pattern:', error)
      throw error
    }
  }

  // Create new pattern
  async createPattern(patternData) {
    try {
      // If frontend provides `coordinates` (array of [lng, lat]), convert to `geometry_geojson` for backend
      const payload = { ...patternData }
      if (payload.coordinates && !payload.geometry_geojson) {
        payload.geometry_geojson = {
          type: 'LineString',
          coordinates: payload.coordinates,
        }
        // remove frontend-only coordinates to avoid duplicates
        delete payload.coordinates
      }

      const response = await apiService.post(API_ENDPOINTS.PATTERNS, payload)
      return response
    } catch (error) {
      console.error('Error creating pattern:', error)
      throw error
    }
  }

  // Update pattern
  async updatePattern(id, patternData) {
    try {
      const payload = { ...patternData }
      if (payload.coordinates && !payload.geometry_geojson) {
        payload.geometry_geojson = {
          type: 'LineString',
          coordinates: payload.coordinates,
        }
        delete payload.coordinates
      }

      const response = await apiService.put(
        `${API_ENDPOINTS.PATTERNS}/${encodeURIComponent(id)}`,
        payload
      )
      return response
    } catch (error) {
      console.error('Error updating pattern:', error)
      throw error
    }
  }

  // Delete pattern
  async deletePattern(id) {
    try {
      const response = await apiService.delete(`${API_ENDPOINTS.PATTERNS}/${encodeURIComponent(id)}`)
      return response
    } catch (error) {
      console.error('Error deleting pattern:', error)
      throw error
    }
  }

  // Get patterns by line ID
  async getPatternsByLineId(lineId) {
    try {
      const patterns = await this.getAllPatterns()
      return patterns.filter(p => p.id_linea === lineId)
    } catch (error) {
      console.error('Error fetching patterns by line:', error)
      throw error
    }
  }

  // Helper to convert GeoJSON coordinates to Leaflet format
  convertGeoJSONToLeaflet(geometry) {
    if (!geometry || !geometry.coordinates) return []
    // GeoJSON is [lng, lat], Leaflet needs [lat, lng]
    return geometry.coordinates.map(coord => [coord[1], coord[0]])
  }

  // Helper to convert Leaflet coordinates to GeoJSON format
  convertLeafletToGeoJSON(coordinates) {
    if (!coordinates || coordinates.length === 0) return null
    // Leaflet is [lat, lng], GeoJSON needs [lng, lat]
    return {
      type: 'LineString',
      coordinates: coordinates.map(coord => [coord[1], coord[0]])
    }
  }
}

export default new PatternService()
