import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { API } from '../App'

export default function Login({onAuth}){
  const [username,setUsername] = useState('')
  const [password,setPassword] = useState('')
  const nav = useNavigate()

  const submit = async ()=>{
    try{
      // axios to DRF token auth endpoint
      const res = await API.post('auth/login/', { username, password })
      const token = res.data.token
      // retrieve basic user info quickly by decoding token isn't built-in; we save username
      onAuth(token, { username })
      nav('/')
    }catch(err){
      alert('Login failed'); console.error(err)
    }
  }

  return (
    <div className="max-w-md">
      <h1 className="text-xl font-bold mb-4">Login</h1>
      <input value={username} onChange={e=>setUsername(e.target.value)} placeholder="Username" className="w-full p-2 border rounded" />
      <input value={password} onChange={e=>setPassword(e.target.value)} type="password" placeholder="Password" className="w-full p-2 border rounded mt-2" />
      <button onClick={submit} className="mt-3 px-4 py-2 bg-indigo-600 text-white rounded">Login</button>
    </div>
  )
}
