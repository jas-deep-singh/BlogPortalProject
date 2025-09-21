import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import blogServices from '../../appwrite/blogServices'

function BlogCard({ $id, title, coverImageId, $createdAt }) {
  const [imageUrl, setImageUrl] = useState("")

  useEffect(() => {
    const url = blogServices.previewBlog(coverImageId)
    setImageUrl(url)
  }, [coverImageId])

  return (
    <div className="max-w-sm">
      <Link to={`/blog/${$id}`}>
        <div className="bg-[#1e293b] border border-purple-500 rounded-3xl overflow-hidden shadow-lg hover:shadow-xl transform hover:-translate-y-2 transition duration-300">
          <div className="h-48 w-full overflow-hidden">
            <img
              src={imageUrl}
              alt={title}
              className="w-full h-full object-cover hover:scale-105 transition duration-500"
            />
          </div>

          <div className="p-5">
            <h2 className="text-lg font-semibold text-white tracking-tight">
              Title - {title} <br></br>
              Contributed on - {new Date($createdAt).toLocaleDateString()}
            </h2>
          </div>
        </div>
      </Link>
    </div>
  )
}

export default BlogCard
