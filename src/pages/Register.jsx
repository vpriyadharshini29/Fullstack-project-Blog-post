import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { API } from '../App'

export default function Register({onAuth}){
  const [username,setUsername] = useState('')
  const [password,setPassword] = useState('')
  const nav = useNavigate()

  const submit = async ()=>{
    try{
      const res = await API.post('auth/register/', { username, password })
      onAuth(res.data.token, res.data.user)
      nav('/')
    }catch(err){
      alert('Registration failed'); console.error(err)
    }
  }

  return (
    <div className="max-w-md">
      <h1 className="text-xl font-bold mb-4">Register</h1>
      <input value={username} onChange={e=>setUsername(e.target.value)} placeholder="Username" className="w-full p-2 border rounded" />
      <input value={password} onChange={e=>setPassword(e.target.value)} type="password" placeholder="Password" className="w-full p-2 border rounded mt-2" />
      <button onClick={submit} className="mt-3 px-4 py-2 bg-green-600 text-white rounded">Register</button>
    </div>
  )
}
