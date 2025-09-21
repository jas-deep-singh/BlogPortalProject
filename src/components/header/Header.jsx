import React from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { Button } from '../index'
import { useDispatch } from 'react-redux'
import { logoutUser } from '../../redux/authSlice';

function Header() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const logout = () => {
    dispatch(logoutUser()).then(() => (
      navigate('/')
    ));
  }
  const linkClasses = ({ isActive }) =>
    isActive
      ? "text-white font-medium relative after:content-[''] after:absolute after:left-0 after:-bottom-1 after:w-full after:h-0.5 after:bg-purple-300"
      : "text-gray-300 hover:text-white font-medium transition"

  return (
    <header className="bg-gradient-to-r from-purple-900 via-purple-700 to-indigo-800 shadow-lg">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <h1 className="text-2xl font-extrabold text-white tracking-wide">
          BlogPortal
        </h1>
        <nav className="flex items-center gap-8">
          <NavLink to="/" className={linkClasses}>
            Home
          </NavLink>

          <NavLink to="/all-blogs" className={linkClasses}>
            All Blogs
          </NavLink>

          <NavLink to="/add-blog" className={linkClasses}>
            Add Blog
          </NavLink>

          <NavLink to="/contactus" className={linkClasses}>
            Contact Us
          </NavLink>

          <Button
            className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-semibold rounded-lg px-4 py-2 shadow-md hover:from-purple-700 hover:to-indigo-700 transition"
            onClick={logout}
          >
            Log Out
          </Button>
        </nav>
      </div>
    </header>
  )
}

export default Header
