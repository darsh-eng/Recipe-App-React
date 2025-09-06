import React from 'react'
import { Link, Links } from 'react-router-dom'
import logo from "../../assets/logo.png"
export default function Navbar() {
    return (
        <>

<div>
  <button data-drawer-target="default-sidebar" data-drawer-toggle="default-sidebar" aria-controls="default-sidebar" type="button" className="inline-flex items-center p-2 mt-2 ms-3 text-sm text-gray-500 rounded-lg sm:hidden hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-200 dark:text-gray-400 dark:hover:bg-gray-700 dark:focus:ring-gray-600">
    <span className="sr-only">Open sidebar</span>
    <svg className="w-6 h-6" aria-hidden="true" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
      <path clipRule="evenodd" fillRule="evenodd" d="M2 4.75A.75.75 0 012.75 4h14.5a.75.75 0 010 1.5H2.75A.75.75 0 012 4.75zm0 10.5a.75.75 0 01.75-.75h7.5a.75.75 0 010 1.5h-7.5a.75.75 0 01-.75-.75zM2 10a.75.75 0 01.75-.75h14.5a.75.75 0 010 1.5H2.75A.75.75 0 012 10z" />
    </svg>
  </button>
  <aside id="default-sidebar" className="fixed top-0 left-0 z-40 w-64 h-screen transition-transform -translate-x-full sm:translate-x-0" aria-label="Sidebar">
    <div className="h-full px-3 py-6 overflow-y-auto bg-gray-50 ">
      <ul className="space-y-2 font-medium">
        <li>
            <img src={logo} alt="logo" />

        </li>
        <li>
          <Link to={"/"} className="flex items-center p-2 my-4 text-white rounded-xl bg-[#F29724] shadow-[#F29724] shadow-md hover:scale-105 transition-all hover:shadow-blue-50  group">
            <i className="fa-solid fa-plate-wheat"></i>
            <span className="ms-3 text-xl font-semibold ">Meals</span>
          </Link>
        </li>
        <li>
          <Link to={"/"} className="flex items-center p-2 my-4 text-black rounded-xl border-[1px] border-gray-300  shadow-md hover:scale-105 transition-all hover:shadow-[#F29724]  group">
            <i className="fa-solid fa-plate-wheat"></i>
            <span className="ms-3 text-lg font-medium ">Ingredients</span>
          </Link>
        </li>
        <li>
          <Link to={"/"} className="flex items-center p-2 my-4 text-black rounded-xl border-[1px] border-gray-300  shadow-md hover:scale-105 transition-all hover:shadow-[#F29724]  group">
            <i className="fa-solid fa-plate-wheat"></i>
            <span className="ms-3 text-lg font-medium ">Area</span>
          </Link>
        </li>
 
        

      </ul>
    </div>
  </aside>

</div>

        </>
    )
}
