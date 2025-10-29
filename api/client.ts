import axios from 'axios'

export const API_BASE = (window as any).__ASSET_API_BASE || 'http://localhost:8080'

export const client = axios.create({
  baseURL: API_BASE,
  headers: {
    'Content-Type': 'application/json'
  },
  timeout: 10_000
})
