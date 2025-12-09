import authService from './authService'

class ApiService {
  async request(url, options = {}) {
    const headers = {
      'Content-Type': 'application/json',
      ...authService.getAuthHeader(),
      ...options.headers,
    }

    const config = {
      ...options,
      headers,
    }

    try {
      const response = await fetch(url, config)

      if (response.status === 401) {
        // Token expirado o inválido
        authService.logout()
        window.location.href = '/login'
        throw new Error('Sesión expirada. Por favor, inicia sesión nuevamente.')
      }

      if (!response.ok) {
        const error = await response.json()
        throw new Error(error.detail || 'Error en la petición')
      }

      // Si la respuesta es 204 No Content, retornar null
      if (response.status === 204) {
        return null
      }

      return await response.json()
    } catch (error) {
      throw error
    }
  }

  async get(url) {
    return this.request(url, {
      method: 'GET',
    })
  }

  async post(url, data) {
    return this.request(url, {
      method: 'POST',
      body: JSON.stringify(data),
    })
  }

  async put(url, data) {
    return this.request(url, {
      method: 'PUT',
      body: JSON.stringify(data),
    })
  }

  async delete(url) {
    return this.request(url, {
      method: 'DELETE',
    })
  }

  async patch(url, data) {
    return this.request(url, {
      method: 'PATCH',
      body: JSON.stringify(data),
    })
  }
}

export default new ApiService()
