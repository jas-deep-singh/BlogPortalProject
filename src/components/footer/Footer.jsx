import React from 'react'
import { NavLink } from 'react-router-dom'

function Footer() {
  const linkClasses = "text-gray-300 hover:text-white transition"

  return (
    <footer className="bg-gradient-to-r from-purple-900 via-purple-700 to-indigo-800 shadow-inner mt-10">
      <div className="max-w-7xl mx-auto px-6 py-8 flex flex-col md:flex-row justify-between items-center gap-6">
        <h2 className="text-xl font-bold text-white tracking-wide">
          BlogPortal
        </h2>
        <nav className="flex gap-6">
          <NavLink to="/" className={linkClasses}>
            Home
          </NavLink>
          <NavLink to="/all-blogs" className={linkClasses}>
            All Blogs
          </NavLink>
          <NavLink to="/add-blog" className={linkClasses}>
            Add Blog
          </NavLink>
          <NavLink to="/contact" className={linkClasses}>
            Contact Us
          </NavLink>
        </nav>

        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css"
        />

        <div className="flex gap-4 text-gray-300">
          <a href="https://www.instagram.com/juicy__thoughts__/" className="hover:text-white transition">
            <i className="fab fa-instagram text-xl"></i>
          </a>
          <a href="https://www.linkedin.com/in/jasdeep-singh-25a947323/" className="hover:text-white transition">
            <i className="fab fa-linkedin text-xl"></i>
          </a>
          <a href="https://github.com/jas-deep-singh">
            <i className='fab fa-github text-xl'></i>
          </a>
        </div>
      </div>

      <div className="border-t border-purple-600 mt-6 py-4">
        <p className="text-sm text-gray-400 text-center">
          © {new Date().getFullYear()} BlogPortal. All rights reserved.
        </p>
      </div>
    </footer>
  )
}

export default Footer
