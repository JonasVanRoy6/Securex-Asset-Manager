import React from 'react'
import { useForm } from 'react-hook-form'
import type { Asset } from '../types/openapi'
import { Status } from '../types/openapi'

export default function AssetForm({ initial, onSubmit, onCancel }: { initial?: Partial<Asset>, onSubmit: (v: Asset) => void, onCancel?: ()=>void }) {
  const { register, handleSubmit } = useForm<Asset>({ defaultValues: initial as any })

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <input {...register('number', { required: true })} placeholder="Number" />
      <input {...register('brand', { required: true })} placeholder="Brand" />
      <input {...register('model', { required: true })} placeholder="Model" />
      <input {...register('serialNumber', { required: true })} placeholder="Serial number" />
      <label>Purchase date</label>
      <input {...register('purchaseDate' as any)} type="date" />
      <label>Warranty date</label>
      <input {...register('warantDate' as any)} type="date" />
      <label>Status</label>
      <select {...register('status' as any)}>
        <option value={Status.NEW}>NEW</option>
        <option value={Status.IN_USE}>IN_USE</option>
        <option value={Status.NOT_WORKING}>NOT_WORKING</option>
        <option value={Status.SOLD}>SOLD</option>
      </select>
      <textarea {...register('comments' as any)} placeholder="Comments" />
      <div style={{display:'flex', gap:8}}>
        <button type="submit">Save</button>
        {onCancel && <button type="button" className="small-btn" onClick={onCancel}>Cancel</button>}
      </div>
    </form>
  )
}
