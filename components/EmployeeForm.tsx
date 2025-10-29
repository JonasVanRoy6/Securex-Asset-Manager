import React from 'react'
import { useForm } from 'react-hook-form'
import type { Employee } from '../types/openapi'
import { Language } from '../types/openapi'

export default function EmployeeForm({ initial, onSubmit, onCancel }: { initial?: Partial<Employee>, onSubmit: (v: Employee) => void, onCancel?: ()=>void }) {
  const { register, handleSubmit } = useForm<Employee>({ defaultValues: initial as any })

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <input {...register('name', { required: true })} placeholder="Name" />
      <input {...register('email', { required: true })} placeholder="Email" />
      <input {...register('employeeNumber', { required: true })} placeholder="Employee number" />
      <input {...register('phoneNumber', { required: true })} placeholder="Phone number" />
      <label>Language</label>
      <select {...register('language' as any)}>
        <option value="">-</option>
        <option value={Language.ENGLISH}>ENGLISH</option>
        <option value={Language.FRENCH}>FRENCH</option>
        <option value={Language.SPANISH}>SPANISH</option>
      </select>
      <div style={{display:'flex', gap:8}}>
        <button type="submit">Save</button>
        {onCancel && <button type="button" className="small-btn" onClick={onCancel}>Cancel</button>}
      </div>
    </form>
  )
}
