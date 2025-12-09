import axios from 'axios'

const baseURL = import.meta.env.VITE_API_BASE || 'https://743fb5234900e3d7.mokky.dev'

const api = axios.create({
  baseURL,
  headers: { 'Content-Type': 'application/json' }
})

export default api
