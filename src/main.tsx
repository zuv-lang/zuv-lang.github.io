import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles.css'
import { RouterProvider } from '@tanstack/react-router'
import { getRouter } from './router.js'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={getRouter()} />
  </StrictMode>,
)
