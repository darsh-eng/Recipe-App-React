import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Layout from './components/Layout/Layout'
import Home from './components/Home/Home'
import Notfound from './components/Notfound/Notfound'
import Details from './components/Details/Details'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'

function App() {
  const queryClient = new QueryClient()

  const router = createBrowserRouter([{
    path:"",element:<Layout/>,children:[
      {index:true,element:<Home/>},
      {path:"meal/:id",element:<Details/>},
      {path:"*",element:<Notfound/>}
    ]
  }])

  return (
    <>
    <QueryClientProvider client={queryClient}>
    <RouterProvider router={router}></RouterProvider>
    </QueryClientProvider>
    </>
  )
}

export default App
