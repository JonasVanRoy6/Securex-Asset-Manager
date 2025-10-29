import React from 'react'

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="container">
      <header className="header">
        <div>
          <h1 style={{margin:0}}>Securex — Asset Manager</h1>
          <div className="hint">Connected to API: http://localhost:8080</div>
        </div>
      </header>

      <div className="card">{children}</div>
    </div>
  )
}
