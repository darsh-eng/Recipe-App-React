import React from 'react'
import Allcategories from '../Allcategories/Allcategories'
import axios from 'axios'
import { useQuery } from '@tanstack/react-query'
import { useSearchParams, Link } from 'react-router-dom'

export default function Home() {
    let [searchParams] = useSearchParams();
    let category = searchParams.get('c') || 'Beef';

    function AllMeals() {
        return axios.get(`https://www.themealdb.com/api/json/v1/1/filter.php?c=${category}`);
    }

    let { data, error, isLoading, isError } = useQuery({
        queryKey: ['allmeals', category],
        queryFn: AllMeals,
        select: (data) => data.data.meals
    })

    if (isLoading) return <div className='flex justify-center items-center h-screen'><i className="text-7xl fa fa-spinner animate-spin"></i></div>
    if (isError) return <p className='text-red-500 flex justify-center items-center'>Error: {error.message}</p>

    return (
        <>
            <h1 className='text-4xl font-bold my-12 text-transparent bg-clip-text bg-gradient-to-r from-amber-500 to-amber-700 '>
                Learn, Cook, Eat Your Food
            </h1>
            <div className='my-3 border-b-2 border-gray-200'>
                <Allcategories />
            </div>
            
            <div className='grid  mt-16 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8'>
                {data?.map((meal) => (
                    <div 
                        key={meal.idMeal} 
                        className='relative bg-white border my-4 border-gray-200 rounded-2xl shadow-lg hover:shadow-2xl transition duration-300 flex flex-col items-center p-6 group'
                    >
                      
                        <div className='relative -mt-16'>
                            <img 
                                src={meal.strMealThumb} 
                                alt={meal.strMeal} 
                                className='w-[270px] h-[270px] rounded-full object-cover shadow-lg transition-transform duration-700 group-hover:rotate-[350deg]'
                            />
                        </div>

                        
                        <h2 className='text-lg font-semibold mt-6 text-center'>{meal.strMeal}</h2>
                        <Link 
                            to={`/meal/${meal.idMeal}`}
                            className='mt-4 px-5 py-2 bg-green-500 text-white font-medium rounded-full hover:bg-green-600 transition'
                        >
                            View Recipe
                        </Link>
                    </div>
                ))}
            </div>
        </>
    )
}
