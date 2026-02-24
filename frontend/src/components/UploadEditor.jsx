import React, { useState } from 'react'
import axios from 'axios'

export default function UploadEditor(){
  const [title, setTitle] = useState('')
  const [accountId, setAccountId] = useState('acct-1')

  const submit = async () => {
    try{
      const res = await axios.post('http://localhost:4000/api/upload', { accountId, title })
      alert('Upload queued: ' + res.data.jobId)
    }catch(err){
      alert('Error: ' + (err.response?.data?.error || err.message))
    }
  }

  return (
    <section>
      <h2>Upload & Edit</h2>
      <div>
        <label>Account: </label>
        <select value={accountId} onChange={e=>setAccountId(e.target.value)}>
          <option value="acct-1">Channel A</option>
          <option value="acct-2">Channel B</option>
        </select>
      </div>
      <div>
        <label>Title:</label>
        <input value={title} onChange={e=>setTitle(e.target.value)} />
      </div>
      <div>
        <label>Thumbnail:</label>
        <input type="file" accept="image/*" />
      </div>
      <div style={{ marginTop: 8 }}>
        <button onClick={submit}>Queue Upload</button>
      </div>
    </section>
  )
}
