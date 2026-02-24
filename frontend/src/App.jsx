import React from 'react'
import AccountManager from './components/AccountManager'
import UploadEditor from './components/UploadEditor'
import AnalyticsDashboard from './components/AnalyticsDashboard'

export default function App(){
  return (
    <div style={{ fontFamily: 'Arial, sans-serif', padding: 20 }}>
      <h1>YouTube Dashboard (Prototype)</h1>
      <AccountManager />
      <hr />
      <UploadEditor />
      <hr />
      <AnalyticsDashboard />
    </div>
  )
}
