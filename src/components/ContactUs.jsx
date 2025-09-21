import React from 'react'

function ContactUs() {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-2xl bg-white rounded-2xl shadow-lg p-8 text-center">
        <h2 className="text-3xl font-bold text-purple-700 mb-6">
          Contact Us
        </h2>
        <p className="text-gray-500 mb-8">
          We'd love to hear from you! Reach out to us through any of the following channels:
        </p>

        <div className="space-y-4">
          <div>
            <h3 className="text-lg font-semibold text-gray-700">Email</h3>
            <p className="text-gray-500">jasdeepsi0805@gmail.com</p>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-700">Phone</h3>
            <p className="text-gray-500">+91 9709013417</p>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-700">Follow Us</h3>
            <div className="flex justify-center gap-4 mt-2 text-gray-500">
              <a href="https://www.instagram.com/juicy__thoughts__/" className="hover:text-purple-600 transition text-2xl">
                <i className="fab fa-instagram"></i>
              </a>
              <a href="https://www.linkedin.com/in/jasdeep-singh-25a947323/" className="hover:text-blue-600 transition text-2xl">
                <i className="fab fa-linkedin"></i>
              </a>
            </div>
          </div>
        </div>
        <p className="mt-8 text-sm text-gray-400">
          © {new Date().getFullYear()} BlogPortal. All rights reserved.
        </p>
      </div>
    </div>
  )
}

export default ContactUs;
