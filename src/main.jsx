import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { RouterProvider } from 'react-router'
import { router } from './Root/Routes.jsx'
import AuthProvider from './Provider/AuthProvider.jsx'
import { HelmetProvider } from 'react-helmet-async'
import { ToastContainer } from 'react-toastify'

createRoot(document.getElementById('root')).render(
  <HelmetProvider>
  <StrictMode>
    <AuthProvider><RouterProvider router={router} ></RouterProvider></AuthProvider>
     <ToastContainer
  position="top-center"
  reverseOrder={false}
  toastOptions={{
    success: {
      style: {
        background: '#e6f4ea',
        color: '#1a7f37',
        border: '1px solid #cce3d1',
        borderRadius: '12px',
        padding: '12px 16px',
      },
      iconTheme: {
        primary: '#1a7f37',
        secondary: '#e6f4ea',
      },
    },
    error: {
      style: {
        background: '#fbeaea',
        color: '#b91c1c',
        border: '1px solid #f5c2c2',
        borderRadius: '12px',
        padding: '12px 16px',
      },
      iconTheme: {
        primary: '#b91c1c',
        secondary: '#fbeaea',
      },
    },
  }}
/>
   
  </StrictMode>
  </HelmetProvider>
)
