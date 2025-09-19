import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { API } from '../App'

export default function Home(){
  const [posts, setPosts] = useState([])

  useEffect(()=>{
    API.get('posts/').then(res=>{
      setPosts(res.data)
    }).catch(err=>{
      console.error(err)
    })
  },[])

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Latest Posts</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {posts.map(p=>(
          <article key={p.id} className="bg-white p-4 rounded shadow hover:shadow-lg transition">
            <h2 className="text-lg font-semibold"><Link to={'/posts/'+p.id}>{p.title}</Link></h2>
            <p className="text-sm text-gray-500">By {p.author?.username || 'Unknown'} · {new Date(p.created_at).toLocaleString()}</p>
            <p className="mt-2 line-clamp-3">{p.body.substring(0,200)}{p.body.length>200?'...':''}</p>
            <Link to={'/posts/'+p.id} className="text-indigo-600 mt-2 inline-block">Read →</Link>
          </article>
        ))}
      </div>
    </div>
  )
}
