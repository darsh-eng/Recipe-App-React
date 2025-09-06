import React from 'react'
import Navbar from '../Navbar/Navbar'
import Footer from '../Footer/Footer'
import { Outlet } from 'react-router-dom'

export default function Layout() {
  return (
    <>
        <Navbar/>
        <div className="sm:ml-72 my-8">
            <Outlet/>
        </div>
        <Footer/>
    </>
  )
}
