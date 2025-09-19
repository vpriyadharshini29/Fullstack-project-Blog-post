/* App.jsx - main router + layout
   Beginner comments: this file sets up routes for Home, Post detail, Create, Login, Register.
   We use axios to talk to the Django API.
*/
import React, { useState, useEffect } from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import Home from './pages/Home'
import PostDetail from './pages/PostDetail'
import PostForm from './pages/PostForm'
import Login from './pages/Login'
import Register from './pages/Register'
import axios from 'axios'

export const API = axios.create({
  baseURL: 'http://127.0.0.1:8000/api/', // backend default local URL
  // withCredentials: true // not using cookies here; we're using token auth
})

export default function App(){
  const [token, setToken] = useState(localStorage.getItem('token') || null)
  const [user, setUser] = useState(JSON.parse(localStorage.getItem('user') || 'null'))

  useEffect(()=>{
    // attach token to axios for authenticated requests
    if(token){
      API.defaults.headers.common['Authorization'] = 'Token ' + token
    } else {
      delete API.defaults.headers.common['Authorization']
    }
  },[token])

  const logout = ()=>{
    setToken(null); setUser(null)
    localStorage.removeItem('token'); localStorage.removeItem('user')
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow">
        <div className="max-w-5xl mx-auto px-4 py-4 flex justify-between items-center">
          <Link to="/" className="font-bold text-xl">MyBlog</Link>
          <div className="space-x-4">
            <Link to="/" className="hover:underline">Home</Link>
            {token ? (
              <>
                <Link to="/create" className="hover:underline">Create</Link>
                <button onClick={logout} className="ml-2 px-3 py-1 border rounded">Logout</button>
              </>
            ):(
              <>
                <Link to="/login" className="hover:underline">Login</Link>
                <Link to="/register" className="hover:underline">Register</Link>
              </>
            )}
          </div>
        </div>
      </nav>

      <main className="max-w-5xl mx-auto px-4 py-8">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/posts/:id" element={<PostDetail user={user} />} />
          <Route path="/create" element={<PostForm user={user} />} />
          <Route path="/login" element={<Login onAuth={(token,user)=>{ setToken(token); setUser(user); localStorage.setItem('token', token); localStorage.setItem('user', JSON.stringify(user)); }} />} />
          <Route path="/register" element={<Register onAuth={(token,user)=>{ setToken(token); setUser(user); localStorage.setItem('token', token); localStorage.setItem('user', JSON.stringify(user)); }} />} />
        </Routes>
      </main>
    </div>
  )
}
