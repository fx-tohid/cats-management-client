import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter, RouterProvider } from 'react-router'
import Main from './components/Main.jsx'
import Cats from './components/Cats.jsx'

const router = createBrowserRouter([
  {
    path: '/',
    Component: Main,
    children: [
      {
        path: '/cats',
        Component: Cats,
        loader: () => fetch('http://localhost:3423/cats'),
        hydrateFallbackElement: <h1>Loading...</h1>
      }
    ]
  }
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
