import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { API } from '../App'

export default function PostDetail({ user }) {
  const { id } = useParams()
  const [post, setPost] = useState(null)
  const [comment, setComment] = useState('')

  // fetch post + comments
  const fetchPost = async () => {
    try {
      const res = await API.get(`posts/${id}/`)
      setPost(res.data)
    } catch (err) {
      console.error("Failed to fetch post:", err)
    }
  }

  useEffect(() => {
    fetchPost()
  }, [id])

  const submitComment = async () => {
    if (!user) {
      alert('Please login to comment')
      return
    }
    if (!comment.trim()) return

    try {
      // ✅ must send { body: comment }
      const res = await API.post(`posts/${id}/comments/`, {  body: comment, 
  post: id  })

      // refresh comments from backend OR append new comment
      setPost(prev => ({ ...prev, comments: [...prev.comments, res.data] }))
      setComment('')
    } catch (err) {
      console.error("Error adding comment:", err.response?.data || err.message)
      alert('Failed to add comment')
    }
  }

  if (!post) return <div>Loading...</div>

  return (
    <div>
      <h1 className="text-2xl font-bold">{post.title}</h1>
      <p className="text-sm text-gray-500">
        By {post.author?.username} · {new Date(post.created_at).toLocaleString()}
      </p>
      <div className="mt-4 bg-white p-6 rounded shadow">{post.body}</div>

      <section className="mt-8">
        <h3 className="font-semibold">Comments ({post.comments.length})</h3>
        <div className="mt-2 space-y-3">
          {post.comments.map(c => (
            <div key={c.id} className="p-3 bg-white rounded shadow">
              <p className="text-sm text-gray-600">
                {c.author?.username || 'Anonymous'} · {new Date(c.created_at).toLocaleString()}
              </p>
              <p className="mt-1">{c.body}</p>
            </div>
          ))}
        </div>

        <div className="mt-4">
          <textarea
            value={comment}
            onChange={e => setComment(e.target.value)}
            placeholder="Write a comment..."
            className="w-full p-2 border rounded"
          />
          <button
            onClick={submitComment}
            className="mt-2 px-4 py-2 bg-indigo-600 text-white rounded"
          >
            Add Comment
          </button>
        </div>
      </section>
    </div>
  )
}
