import React from 'react'
import Layout from './components/Layout'
import AssetList from './components/AssetList'
import EmployeeList from './components/EmployeeList'
import AssignmentPanel from './components/AssignmentPanel'

export default function App(){
  const [selectedAsset, setSelectedAsset] = React.useState<string | ''>('')
  return (
    <Layout>
      <div className="app-grid">
        <div className="main-col">
          <AssetList onAssign={(id:string)=>setSelectedAsset(id)} />
        </div>

        <aside className="side-col">
          <EmployeeList />
          <div style={{height:12}} />
          <AssignmentPanel selectedAsset={selectedAsset} setSelectedAsset={setSelectedAsset} />
        </aside>
      </div>
    </Layout>
  )
}
