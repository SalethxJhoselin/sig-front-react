import { API_ENDPOINTS } from '../config/api'
import apiService from './apiService'

class ParadaService {
  // Obtener todas las paradas
  async getParadas() {
    try {
      const data = await apiService.get(API_ENDPOINTS.STOPS + '/')
      return data
    } catch (error) {
      console.error('Error al obtener paradas:', error)
      throw error
    }
  }

  // Obtener una parada por ID
  async getParadaById(id) {
    try {
      const data = await apiService.get(`${API_ENDPOINTS.STOPS}/${id}`)
      return data
    } catch (error) {
      console.error('Error al obtener parada:', error)
      throw error
    }
  }

  // Crear nueva parada
  async createParada(paradaData) {
    try {
      const payload = {
        nombre: paradaData.nombre,
        latitud: parseFloat(paradaData.latitud),
        longitud: parseFloat(paradaData.longitud),
        descripcion: paradaData.descripcion || ''
      }

      const data = await apiService.post(API_ENDPOINTS.STOPS + '/', payload)
      return data
    } catch (error) {
      console.error('Error al crear parada:', error)
      throw error
    }
  }

  // Actualizar parada
  async updateParada(id, paradaData) {
    try {
      const payload = {
        nombre: paradaData.nombre,
        latitud: parseFloat(paradaData.latitud),
        longitud: parseFloat(paradaData.longitud),
        descripcion: paradaData.descripcion || '',
        activa: paradaData.activa !== undefined ? paradaData.activa : true
      }

      const data = await apiService.put(`${API_ENDPOINTS.STOPS}/${id}`, payload)
      return data
    } catch (error) {
      console.error('Error al actualizar parada:', error)
      throw error
    }
  }

  // Eliminar parada
  async deleteParada(id) {
    try {
      await apiService.delete(`${API_ENDPOINTS.STOPS}/${id}`)
      return { success: true, message: 'Parada eliminada exitosamente' }
    } catch (error) {
      console.error('Error al eliminar parada:', error)
      throw error
    }
  }
}

export default new ParadaService()
