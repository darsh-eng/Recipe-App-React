import React from 'react'

export default function Footer() {
  return (
    <>
    <footer className="bg-white text-gray-700 py-10 mt-20 border-t border-gray-200">
      <div className="container mx-auto text-center">
        <p className='my-2'>&copy; {new Date().getFullYear()} Recipe App. All rights reserved.</p>
        <p className="my-2">Made with <span className='text-red-500'>&hearts;</span> by Mustafa Adel</p>
        <p>
            <i className="me-2 hover:cursor-pointer text-lg hover:text-gray-500 fab fa-facebook"></i>
            <i className="me-2 hover:cursor-pointer text-lg hover:text-gray-500 fab fa-twitter"></i>
            <i className="me-2 hover:cursor-pointer text-lg hover:text-gray-500 fab fa-instagram"></i>
            <i className="me-2 hover:cursor-pointer text-lg hover:text-gray-500 fab fa-linkedin"></i>
        </p>
      </div>
    </footer>
    </>
  )
}
