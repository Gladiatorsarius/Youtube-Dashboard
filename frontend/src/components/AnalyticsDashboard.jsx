import React, { useState } from 'react'
import axios from 'axios'

export default function AnalyticsDashboard(){
  const [videoId, setVideoId] = useState('')
  const [data, setData] = useState(null)

  const fetch = async () => {
    try{
      const res = await axios.get(`http://localhost:4000/api/analytics/${videoId}`)
      setData(res.data)
    }catch(err){
      alert('Error fetching analytics')
    }
  }

  return (
    <section>
      <h2>Analytics</h2>
      <div>
        <label>Video ID:</label>
        <input value={videoId} onChange={e=>setVideoId(e.target.value)} />
        <button onClick={fetch}>Fetch</button>
      </div>
      {data && (
        <div style={{ marginTop: 8 }}>
          <strong>Views:</strong> {data.views}<br />
          <strong>Likes:</strong> {data.likes}
        </div>
      )}
    </section>
  )
}
