import { API_ENDPOINTS } from '../config/api'
import apiService from './apiService'

class LineaService {
  // Obtener todas las líneas activas
  async getLineas() {
    try {
      const data = await apiService.get(API_ENDPOINTS.LINES + '/')
      return data
    } catch (error) {
      console.error('Error al obtener líneas:', error)
      throw error
    }
  }

  // Obtener una línea por ID
  async getLineaById(id) {
    try {
      const data = await apiService.get(`${API_ENDPOINTS.LINES}/${id}`)
      return data
    } catch (error) {
      console.error('Error al obtener línea:', error)
      throw error
    }
  }

  // Crear nueva línea
  async createLinea(lineaData) {
    try {
      const payload = {
        nombre: lineaData.nombre,
        color: lineaData.color,
        descripcion: lineaData.descripcion || ''
      }

      const data = await apiService.post(API_ENDPOINTS.LINES + '/', payload)
      return data
    } catch (error) {
      console.error('Error al crear línea:', error)
      throw error
    }
  }

  // Actualizar línea
  async updateLinea(id, lineaData) {
    try {
      const payload = {
        nombre: lineaData.nombre,
        color: lineaData.color,
        descripcion: lineaData.descripcion || '',
        activa: lineaData.activa !== undefined ? lineaData.activa : true
      }

      const data = await apiService.put(`${API_ENDPOINTS.LINES}/${id}`, payload)
      return data
    } catch (error) {
      console.error('Error al actualizar línea:', error)
      throw error
    }
  }

  // Eliminar línea
  async deleteLinea(id) {
    try {
      await apiService.delete(`${API_ENDPOINTS.LINES}/${id}`)
      return { success: true, message: 'Línea eliminada exitosamente' }
    } catch (error) {
      console.error('Error al eliminar línea:', error)
      throw error
    }
  }
}

export default new LineaService()
