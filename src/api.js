import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_FITNESS_APP_API,
  headers: {
    'Content-Type': 'application/json'
  }
})

// Automatically add token to headers
api.interceptors.request.use(config => {
  const token = localStorage.getItem('token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

// Handle unauthorized responses
api.interceptors.response.use(
  response => response,
  error => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token')
      window.location.href = '/login'
    }
    return Promise.reject(error)
  }
)

console.log(
  'BASE URL >>>',
  import.meta.env.VITE_FITNESS_APP_API
)

export default api
