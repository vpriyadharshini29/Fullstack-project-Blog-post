import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { API } from '../App'

export default function PostForm({user}){
  const [title, setTitle] = useState('')
  const [body, setBody] = useState('')
  const nav = useNavigate()

  const submit = async ()=>{
    if(!user){
      alert('Login to create a post'); return
    }
    try{
      const res = await API.post('posts/', { title, body })
      nav('/')
    }catch(err){
      alert('Failed to create post'); console.error(err)
    }
  }

  return (
    <div className="max-w-2xl">
      <h1 className="text-xl font-bold mb-4">Create a Post</h1>
      <input value={title} onChange={e=>setTitle(e.target.value)} placeholder="Title" className="w-full p-2 border rounded" />
      <textarea value={body} onChange={e=>setBody(e.target.value)} placeholder="Body" className="w-full p-2 border rounded mt-2 h-48" />
      <button onClick={submit} className="mt-3 px-4 py-2 bg-green-600 text-white rounded">Publish</button>
    </div>
  )
}
