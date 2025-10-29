import React from 'react'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import { api } from '../api'
import type { Asset } from '../types/openapi'
import AssetForm from './AssetForm'

export default function AssetList({ onAssign }:{ onAssign?: (assetId:string)=>void }) {
  const qc = useQueryClient()
  const { data: items = [], isLoading } = useQuery({ queryKey: ['assets'], queryFn: () => api.listAssets() })
  const [q, setQ] = React.useState('')
  const [creating, setCreating] = React.useState(false)
  const [editing, setEditing] = React.useState<Asset | null>(null)

  async function reload(){ qc.invalidateQueries({ queryKey: ['assets'] }) }

  const filtered = items.filter(a => a.number?.toLowerCase().includes(q.toLowerCase()) || a.brand?.toLowerCase().includes(q.toLowerCase()))

  return (
    <div>
      <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:12}}>
        <h2 style={{margin:0}}>Assets</h2>
        <div style={{display:'flex', gap:8, alignItems:'center'}}>
          <input placeholder="Search" value={q} onChange={e=>setQ(e.target.value)} />
          <button onClick={()=>setCreating(true)}>New</button>
        </div>
      </div>

      {creating && <div className="card" style={{marginBottom:8}}><AssetForm onSubmit={async (v)=>{ await api.createAsset(v); setCreating(false); await reload() }} onCancel={()=>setCreating(false)} /></div>}
      {editing && <div className="card" style={{marginBottom:8}}><AssetForm initial={editing} onSubmit={async (v)=>{ if(editing?.id) await api.updateAsset(editing.id, v); setEditing(null); await reload() }} onCancel={()=>setEditing(null)} /></div>}

      {isLoading ? <div>Loading...</div> : (
        <table>
          <thead><tr><th>Number</th><th>Brand</th><th>Model</th><th>Status</th><th></th></tr></thead>
          <tbody>
            {filtered.map(a => (
              <tr key={a.id}>
                <td>{a.number}</td>
                <td>{a.brand}</td>
                <td>{a.model}</td>
                <td>{a.status}</td>
                <td style={{textAlign:'right'}}>
                  <button className="small-btn" onClick={()=>{ onAssign && onAssign(String(a.id)); alert('Use the Assign panel to complete assignment') }}>Assign</button>{' '}
                  <button className="small-btn" onClick={()=>setEditing(a)}>Edit</button>{' '}
                  <button className="small-btn" onClick={async ()=>{ if(a.id && confirm('Delete asset?')) { await api.deleteAsset(a.id); await reload() }}}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  )
}
