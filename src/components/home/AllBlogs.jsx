import React from 'react'
import { useEffect, useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { getAllUserBlogs } from '../../redux/blogSlice';
import { BlogCard } from '../index'

function AllBlogs() {
    const dispatch = useDispatch();
    const { isLoading, blogs } = useSelector((state) => state.blog);
    useEffect(() => {
        dispatch(getAllUserBlogs());
    }, [dispatch])

    if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-gray-800 to-purple-900">
        <div className="flex flex-col items-center gap-4">
          <span className="animate-spin border-4 border-purple-500 border-t-transparent rounded-full w-12 h-12"></span>
          <p className="text-lg font-semibold text-white">Loading blogs...</p>
        </div>
      </div>
    )
  }
  return (
    <div className="min-h-screen bg-gray-50 px-6 py-12">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 max-w-7xl mx-auto">
        {blogs.map((blog) => (
          <BlogCard key={blog.$id} {...blog} />
        ))}
      </div>
    </div>
  )
}

export default AllBlogs
