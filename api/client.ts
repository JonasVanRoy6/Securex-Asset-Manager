import axios from 'axios'

// Prefer Vite environment variable VITE_API_BASE when building for production.
// Fallback to a window global (settable at runtime) or localhost for local dev.
const viteBase = (import.meta as any).env?.VITE_API_BASE
const runtimeBase = (window as any).__ASSET_API_BASE
// If no env/runtime override is provided, default to the public mock hosted on Render.
export const API_BASE = viteBase || runtimeBase || 'https://securex-asset-manager.onrender.com'

export const client = axios.create({
  baseURL: API_BASE,
  headers: {
    'Content-Type': 'application/json'
  },
  timeout: 10_000
})
