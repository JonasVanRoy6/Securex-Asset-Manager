import { client } from './client'
import type { Asset, Employee, AssetHistory } from '../types/openapi'

export const api = {
  // Employees
  async listEmployees(): Promise<Employee[]> {
  const r = await client.get('/employees')
    return r.data
  },
  async createEmployee(payload: Employee): Promise<Employee> {
  const r = await client.post('/employees', payload)
    return r.data
  },
  async updateEmployee(id: number | string, payload: Employee): Promise<Employee> {
  const r = await client.put(`/employees/${id}`, payload)
    return r.data
  },
  async deleteEmployee(id: number | string): Promise<void> {
  await client.delete(`/employees/${id}`)
  },

  // Assets
  async listAssets(): Promise<Asset[]> {
  const r = await client.get('/assets')
    return r.data
  },
  async createAsset(payload: Asset): Promise<Asset> {
  const r = await client.post('/assets', payload)
    return r.data
  },
  async updateAsset(id: number | string, payload: Asset): Promise<Asset> {
  const r = await client.put(`/assets/${id}`, payload)
    return r.data
  },
  async deleteAsset(id: number | string): Promise<void> {
  await client.delete(`/assets/${id}`)
  },

  // AssetHistories
  async listHistories(): Promise<AssetHistory[]> {
  const r = await client.get('/asset-histories')
    return r.data
  },
  // Assumption: backend accepts { assetId, employeeId, startDate }
  async createAssetHistory(payload: { assetId: number | string; employeeId: number | string; startDate: string; endDate?: string | null }): Promise<AssetHistory> {
  const r = await client.post('/asset-histories', payload)
    return r.data
  },
  async updateAssetHistory(id: number | string, payload: Partial<AssetHistory>): Promise<AssetHistory> {
  // Use PATCH so partial updates (like setting endDate) don't overwrite other fields
  const r = await client.patch(`/asset-histories/${id}`, payload)
    return r.data
  },
  async deleteAssetHistory(id: number | string): Promise<void> {
  await client.delete(`/asset-histories/${id}`)
  }
}
