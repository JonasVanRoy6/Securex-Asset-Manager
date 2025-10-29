export type ID = number

export enum Status {
  IN_USE = 'IN_USE',
  SOLD = 'SOLD',
  NOT_WORKING = 'NOT_WORKING',
  NEW = 'NEW',
}

export enum Language {
  FRENCH = 'FRENCH',
  ENGLISH = 'ENGLISH',
  SPANISH = 'SPANISH',
}

export interface Asset {
  id?: ID
  number: string
  brand: string
  model: string
  serialNumber: string
  purchaseDate?: string
  warantDate?: string
  comments?: string
  status?: Status
}

export interface Employee {
  id?: ID
  name: string
  email: string
  employeeNumber: string
  phoneNumber: string
  hireDate?: string
  language?: Language
  assets?: Asset[]
  assetHistory?: any
}

export interface AssetHistory {
  id?: ID
  assetId?: ID
  employeeId?: ID
  startDate?: string
  endDate?: string | null
}

export type Components = {
  schemas: {
    Asset: Asset
    Employee: Employee
    AssetHistory: AssetHistory
  }
}

export default {} as Components
