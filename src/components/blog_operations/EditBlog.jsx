import React from 'react'
import { useState, useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { useParams, useNavigate } from 'react-router-dom'
import { getUserBlog } from '../../redux/blogSlice';
import { AddBlog } from '..';

function EditBlog() {
    const { isLoading } = useSelector((state) => state.blog);
    const { slug } = useParams();
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const [ blog, setBlog ] = useState(null);
    useEffect(() => {
        if(slug) {
            dispatch(getUserBlog(slug)).then((result) => {
                if(result.payload) {
                    setBlog(result.payload);
                }
            })
        }
    }, [slug, navigate])

    if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-gray-800 to-purple-900">
        <div className="flex flex-col items-center gap-4">
          <span className="animate-spin border-4 border-purple-500 border-t-transparent rounded-full w-12 h-12"></span>
          <p className="text-lg font-semibold text-white">Loading blog...</p>
        </div>
      </div>
    )
  }
  return blog ? (
    <>
        <AddBlog blog={blog}/>
    </>
  ) : null;
}

export default EditBlog
