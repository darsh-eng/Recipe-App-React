import { useQuery } from '@tanstack/react-query'
import axios from 'axios'
import React from 'react'
import { Link } from 'react-router-dom'

export default function Allcategories() {

  function getAllcatogry() {
    return axios.get("https://www.themealdb.com/api/json/v1/1/list.php?c=list")
  }

  let { data, error, isLoading, isError } = useQuery({
    queryKey: ["allcategory"],
    queryFn: getAllcatogry,
    select: (data) => data.data.meals
  })

  if (isLoading) return <div className='flex justify-center items-center h-screen'><i className="text-7xl fa fa-spinner animate-spin"></i></div>
  if (isError) return <p className='text-red-500 flex justify-center items-center'>Error: {error.message}</p>

  return (
    <div className="flex w-[80%] gap-4 my-5 flex-wrap">
      {data.map((meal) => (
        <Link 
        to={`?c=${meal.strCategory}`}
          key={meal.strCategory}
          className="bg-[#F4F2EE] hover:bg-gray-50   shadow focus:bg-amber-500 transition-all text-gray-500 border-1 border-gray-400 hover:shadow-2xl rounded-full px-4 py-2"
        >
          {meal.strCategory}
        </Link>
      ))}
    </div>
  )
}
