import React from 'react'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import { api } from '../api'
import type { Asset, Employee, AssetHistory } from '../types/openapi'
import { Status } from '../types/openapi'

export default function AssignmentPanel({ selectedAsset: propSelectedAsset, setSelectedAsset: propSetSelectedAsset }:{ selectedAsset?: string | ''; setSelectedAsset?: React.Dispatch<React.SetStateAction<string | ''>> }){
  const qc = useQueryClient()
  const { data: histories = [] } = useQuery({ queryKey: ['histories'], queryFn: () => api.listHistories() })
  const { data: employees = [] } = useQuery({ queryKey: ['employees'], queryFn: () => api.listEmployees() })
  const { data: assets = [] } = useQuery({ queryKey: ['assets'], queryFn: () => api.listAssets() })

  const [localSelectedAsset, setLocalSelectedAsset] = React.useState<string | ''>('')
  const selectedAsset = propSelectedAsset !== undefined ? propSelectedAsset : localSelectedAsset
  const setSelectedAsset = propSetSelectedAsset !== undefined ? propSetSelectedAsset : setLocalSelectedAsset
  const [selectedEmployee, setSelectedEmployee] = React.useState<string | ''>('')
  const [startDate, setStartDate] = React.useState('')
 

  async function reloadAll(){
  qc.invalidateQueries({ queryKey: ['histories'] })
  qc.invalidateQueries({ queryKey: ['assets'] })
  qc.invalidateQueries({ queryKey: ['employees'] })
  }

  async function assign(){
  // ensure selections are explicitly present (empty string means not selected)
  if(selectedAsset === '' || selectedEmployee === '' || !startDate) return alert('select asset, employee and date')
  const assetId = selectedAsset
  const employeeId = selectedEmployee
    // create history
    await api.createAssetHistory({ assetId, employeeId, startDate })
    // mark asset as in use
  // find asset by id (string/number tolerant)
  const asset = assets.find(a => String(a.id) === String(assetId))
    if(asset){
      await api.updateAsset(asset.id!, { ...asset, status: Status.IN_USE })
    }
    await reloadAll()
    setSelectedAsset(''); setSelectedEmployee(''); setStartDate('')
  }

  async function unassign(historyId?: number | string){
    if(historyId === undefined || historyId === null) return
    const end = new Date().toISOString()
    // set end date for history
    await api.updateAssetHistory(historyId, { endDate: end })
    // also mark related asset as available (NEW)
    const h = histories.find(x => String(x.id) === String(historyId))
    if(h && h.assetId){
      const asset = assets.find(a => String(a.id) === String(h.assetId))
      if(asset){
        await api.updateAsset(asset.id!, { ...asset, status: Status.NEW })
      }
    }
    await reloadAll()
  }

  return (
    <div className="card">
      <h3 style={{marginTop:0}}>Assignments</h3>
      <div style={{display:'grid', gap:8}}>
        <select value={selectedAsset} onChange={e=>{
          const v = e.target.value
          setSelectedAsset(v)
        }}>
                <option value="">Select asset</option>
                {assets.filter(a=>a.id!=null).map(a => <option key={a.id} value={String(a.id)}>{a.number} — {a.brand}</option>)}
              </select>

        <select value={selectedEmployee} onChange={e=>{
          const v = e.target.value
          setSelectedEmployee(v)
        }}>
          <option value="">Select employee</option>
          {employees.filter(emp=>emp.id!=null).map(emp => <option key={emp.id} value={String(emp.id)}>{emp.name}</option>)}
        </select>

        <input type="date" value={startDate} onChange={e=>setStartDate(e.target.value)} />
        <div style={{display:'flex', gap:8}}>
          <button onClick={assign}>Assign asset</button>
        </div>
      </div>

      

      <hr style={{margin:'12px 0'}} />
      <h4>Assignments</h4>
      <ul className="assignments-list">
        {histories.map(h => (
          <li key={h.id} style={{padding:'6px 0', borderBottom:'1px solid #f2f2f2'}}>
            {(() => {
              // IDs in mock DB may be strings or numbers — compare using string form to be resilient.
              const assetLabel = h.assetId != null
                ? (assets.find(a => String(a.id) === String(h.assetId))?.number ?? `#${h.assetId}`)
                : '—'
              const empLabel = h.employeeId != null
                ? (employees.find(e => String(e.id) === String(h.employeeId))?.name ?? `#${h.employeeId}`)
                : '—'
              return <><strong>{assetLabel}</strong>{' → '}{empLabel}</>
            })()}
            <br />
            <small className="hint">from {h.startDate?.slice(0,10)} to {h.endDate ? h.endDate.slice(0,10) : 'present'}</small>
            {!h.endDate && <div style={{marginTop:6}}><button className="small-btn" onClick={()=>unassign(h.id)}>Unassign</button></div>}
          </li>
        ))}
      </ul>
    </div>
  )
}
