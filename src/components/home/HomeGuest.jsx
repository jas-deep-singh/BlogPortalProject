import React from 'react'
import { Banner, Card } from '../index'
import { Link } from 'react-router-dom'

function HomeGuest() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 via-purple-50 to-gray-100">
      <section className="mb-16">
        <Banner />
      </section>

      <section className="max-w-4xl mx-auto px-6 text-center mb-20">
        <h1 className="text-5xl font-extrabold text-gray-800 mb-6 tracking-tight">
          Welcome to <span className="text-purple-600">BlogPortal</span>
        </h1>
        <p className="text-lg text-gray-600 leading-relaxed">
          A community-driven platform where ideas come alive. <br />
          Read engaging stories, write your own, and keep them updated anytime.
        </p>
      </section>

      <section className="max-w-6xl mx-auto px-6 pb-20">
        <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">
          What would you like to do today?
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <div className="flex flex-col items-center text-center space-y-4">
            <Card title="Read" icon='https://cdn.pixabay.com/photo/2019/07/11/14/24/reading-4330761_1280.jpg' description={[
              "Discover stories from writers around the world",
              "Stay updated with the latest trends & ideas",
              "Learn new perspectives and insights",
              "Explore blogs that match your interests"
            ]} />
          </div>

          <div className="flex flex-col items-center text-center space-y-4">
            <Card title="Write" icon='https://cdn.pixabay.com/photo/2016/11/22/19/25/new-year-background-1850177_1280.jpg' description={[
              "Share your voice with a global audience",
              "Create engaging and meaningful blog posts",
              "Express your creativity with words and ideas",
              "Publish instantly and inspire others"
            ]} />
          </div>

          <div className="flex flex-col items-center text-center space-y-4">
            <Card title="Edit / Update" icon='https://cdn.pixabay.com/photo/2016/11/29/07/10/hand-1868015_1280.jpg' description={[
              "Update your blogs anytime, anywhere",
              "Refine your ideas with easy editing tools",
              "Keep your content fresh and relevant",
              "Correct mistakes and improve readability"
            ]} />
          </div>
        </div>
      </section>

      <section className="bg-gradient-to-r from-purple-600 to-indigo-600 py-16 text-center text-white">
        <h2 className="text-3xl font-bold mb-4">
          Ready to start your blogging journey?
        </h2>
        <p className="mb-8 text-white/90">
          Join the community today and let your ideas shine.
        </p>
        <Link to={'/signin'}>
          <button className="px-6 py-3 bg-white text-purple-600 font-semibold rounded-lg shadow-lg hover:bg-gray-100 transition">
            Get Started
          </button>
        </Link>
      </section>
    </div>
  )
}

export default HomeGuest
