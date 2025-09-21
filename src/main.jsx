import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import store from './redux/store.js'
import { Provider } from 'react-redux'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { AddBlog, BlogPage, Signin, Home, Login, ContactUs, AuthLayout, Header, Footer, EditBlog, AllBlogs } from './components/index.js'

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      {
        path: '/',
        element: <Home />
      },
      {
        path: '/login',
        element: (
          <AuthLayout authentication={false}>
            <Login />
          </AuthLayout>
        )
      },
      {
        path: '/signin',
        element: (
          <AuthLayout authentication={false}>
            <Signin />
          </AuthLayout>
        )
      },
      {
        path: '/add-blog',
        element: (
          <AuthLayout authentication={true}>
            <Header />
              <AddBlog />
            <Footer />
          </AuthLayout>
        )
      },
      {
        path: '/edit-post/:slug',
        element: (
          <AuthLayout authentication={true}>
            <Header />
              <EditBlog />
            <Footer />
          </AuthLayout>
        )
      },
      {
        path: '/blog/:slug',
        element: (
          <AuthLayout authentication={true}>
            <Header />
              <BlogPage />
            <Footer />
          </AuthLayout>
        )
      },
      {
        path: '/contactus',
        element: (
          <AuthLayout authentication={true}>
            <Header />
              <ContactUs />
            <Footer />
          </AuthLayout>
        )
      },
      {
        path: '/all-blogs',
        element: (
          <AuthLayout authentication={true}>
            <Header />
              <AllBlogs />
            <Footer />
          </AuthLayout>
        )
      }
    ]
  }
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={store}>
      <RouterProvider router={router} />
    </Provider>
  </StrictMode>
)
