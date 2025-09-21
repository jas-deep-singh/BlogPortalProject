import React, { useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { getAllUserBlogs } from '../../redux/blogSlice';
import { BlogCard, Card } from '../index';

function HomeUser() {
  const dispatch = useDispatch();
  var length = 0;

  useEffect(() => {
    dispatch(getAllUserBlogs());
  }, [dispatch]);

  const { error, isLoading } = useSelector((state) => state.blog);
  const blogs = useSelector((state) => state.blog.blogs) || [];
  const { userData } = useSelector((state) => state.auth);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-gray-800 to-purple-900">
        {error && (
          <div className="p-3 rounded-lg bg-red-100 text-red-700 border border-red-400">
            {error}
          </div>
        )}
        <div className="flex flex-col items-center gap-4">
          <span className="animate-spin border-4 border-purple-500 border-t-transparent rounded-full w-12 h-12"></span>
          <p className="text-lg font-semibold text-white">Loading blogs...</p>
        </div>
      </div>
    )
  }

  const userBlogs = blogs.filter((blog) => blog.userId === userData.$id)

  if (userBlogs.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-purple-900 flex items-center justify-center px-6">
        {error && (
          <div className="p-3 rounded-lg bg-red-100 text-red-700 border border-red-400">
            {error}
          </div>
        )}
        <Card
          title="Create Blog"
          icon="https://cdn.pixabay.com/photo/2019/07/11/14/24/reading-4330761_1280.jpg"
          description={[
            "Share your thoughts with the world.",
            "Connect with readers everywhere.",
            "Kickstart your blogging journey today."
          ]}
        />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 px-6 py-12">
      {error && (
        <div className="p-3 rounded-lg bg-red-100 text-red-700 border border-red-400">
          {error}
        </div>
      )}
      <h2 className="text-3xl font-bold text-center text-purple-700 mb-12">
        Your Blogs
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 max-w-7xl mx-auto">
        {userBlogs.map((userBlog) => (
          userBlog?.$id ? <BlogCard key={userBlog.$id} {...userBlog}/> : null
        ))}
      </div>
    </div>
  )
}

export default HomeUser
