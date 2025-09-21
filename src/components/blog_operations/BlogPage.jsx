import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import blogServices from "../../appwrite/blogServices";
import { Button } from "../index";
import { useNavigate, useParams, Link } from "react-router-dom";
import parse from "html-react-parser"; 
import { deleteUserBlog, deleteUserBlogImage, getUserBlog } from "../../redux/blogSlice";

export default function BlogPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [blog, setBlog] = useState(null);
  const { slug } = useParams();

  const userData = useSelector((state) => state.auth.userData);

  const isAuthor = blog && userData ? blog.userId === userData.$id : false;

  useEffect(() => {
    if (slug) {
      dispatch(getUserBlog(slug)).then((result) => {
        if (result.payload) {
          setBlog(result.payload);
        } else {
          navigate("/");
        }
      });
    }
  }, [slug, navigate]);

  const deletePost = () => {
    dispatch(deleteUserBlog(blog.$id)).then(() => {
      dispatch(deleteUserBlogImage(blog.coverImageId)).then(() =>
        navigate("/")
      );
    });
  };

  return blog ? (
    <div className="min-h-screen bg-gray-50 px-4 sm:px-6 lg:px-8 py-10">
      <div className="max-w-4xl mx-auto bg-white shadow-lg rounded-2xl overflow-hidden">
        <div className="relative">
          <img
            src={blogServices.previewBlog(blog.coverImageId)}
            alt={blog.title}
            className="w-full h-72 object-cover"
          />
          {isAuthor && (
            <div className="absolute top-4 right-4 flex space-x-2">
              <Link to={`/edit-post/${slug}`}>
                <Button className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-xl shadow">
                  Edit
                </Button>
              </Link>
              <Button
                onClick={deletePost}
                className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-xl shadow"
              >
                Delete
              </Button>
            </div>
          )}
        </div>

        <div className="p-6 sm:p-10">
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-4">
            {blog.title}
          </h1>
          <p className="text-sm text-gray-500 mb-6">
            {new Date(blog.$createdAt).toLocaleDateString()}
          </p>
          <div className="prose prose-lg max-w-none text-black">
            {parse(blog.content)}
          </div>
        </div>
      </div>
    </div>
  ) : null;
}
