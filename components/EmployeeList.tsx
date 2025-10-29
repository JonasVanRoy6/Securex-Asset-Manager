import React from 'react'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import { api } from '../api'
import type { Employee } from '../types/openapi'
import EmployeeForm from './EmployeeForm'

export default function EmployeeList({ onSelect }:{ onSelect?: (id:number)=>void }) {
  const qc = useQueryClient()
  const { data: items = [], isLoading } = useQuery({ queryKey: ['employees'], queryFn: () => api.listEmployees() })
  const [creating, setCreating] = React.useState(false)
  const [editing, setEditing] = React.useState<Employee | null>(null)

  async function reload(){ qc.invalidateQueries({ queryKey: ['employees'] }) }

  return (
    <div style={{marginBottom:12}}>
      <div style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
        <h2 style={{margin:0}}>Employees</h2>
        <div><button onClick={()=>setCreating(true)}>New</button></div>
      </div>

      {creating && (
        <div className="card" style={{margin:'8px 0'}}>
          <EmployeeForm onSubmit={async (v)=>{ await api.createEmployee(v); setCreating(false); await reload() }} onCancel={()=>setCreating(false)} />
        </div>
      )}

      {editing && (
        <div className="card" style={{margin:'8px 0'}}>
          <EmployeeForm initial={editing as any} onSubmit={async (v)=>{ if(editing?.id) await api.updateEmployee(editing.id, v); setEditing(null); await reload() }} onCancel={()=>setEditing(null)} />
        </div>
      )}

      {isLoading ? <div>Loading...</div> : (
        <ul>
          {items.map(e => (
            <li key={e.id} style={{padding:'8px 0', borderBottom:'1px solid #f0f0f0', display:'flex', justifyContent:'space-between', alignItems:'center'}}>
              <div>
                <strong>{e.name}</strong><br />
                <small className="hint">{e.email} · {e.employeeNumber}</small>
              </div>
              <div style={{display:'flex', gap:8}}>
                {onSelect && <button className="small-btn" onClick={()=>onSelect(e.id!)}>Select</button>}
                <button className="small-btn" onClick={()=>setEditing(e)}>Edit</button>
                <button className="small-btn" onClick={async ()=>{ if(e.id && confirm('Delete employee?')) { await api.deleteEmployee(e.id); await reload() }}}>Delete</button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
