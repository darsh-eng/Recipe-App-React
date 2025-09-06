import axios from 'axios';
import React from 'react';
import { useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';

export default function Details() {
  const { id } = useParams();

  function getMealDetails(id) {
    return axios.get(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`);
  }

  const { data, isLoading, isError, error } = useQuery({
    queryKey: ['mealDetails', id],
    queryFn: () => getMealDetails(id),
    enabled: !!id,
    select: (res) => res.data.meals[0],
  });

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <i className="fa fa-spinner animate-spin text-7xl"></i>
      </div>
    );
  }

  if (isError) {
    return (
      <p className="text-red-500 flex justify-center items-center">
        Error: {error.message}
      </p>
    );
  }

  if (!data) {
    return <div>Details</div>;
  }

  return (
    <div className="container mx-auto my-8 px-6">
      <h1 className="text-5xl font-bold mb-8">{data.strMeal}</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

        <div className="flex flex-col items-center">
          <img
            src={data.strMealThumb}
            alt={data.strMeal}
            className="w-full rounded-lg shadow-lg mb-6"
          />
          <div className="flex gap-4">
            {data.strYoutube && (
              <a
                href={data.strYoutube}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-red-600 text-white px-4 py-2 rounded-lg shadow hover:bg-red-700 flex items-center gap-2"
              >
                <i className="fab fa-youtube"></i> YouTube
              </a>
            )}
            {data.strSource && (
              <a
                href={data.strSource}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-green-600 text-white px-4 py-2 rounded-lg shadow hover:bg-green-700 flex items-center gap-2"
              >
                <i className="fa fa-link"></i> Source
              </a>
            )}
          </div>
        </div>
        <div>
          <h2 className="text-2xl font-semibold mb-4">Instructions</h2>
          <p className="text-gray-700 leading-7 whitespace-pre-line">
            {data.strInstructions}
          </p>
        </div>
        <div>
          <div className="bg-gray-50 p-6 rounded-lg shadow-md">
            <h3 className="text-xl font-bold mb-4">Ingredients</h3>
            <ul className="space-y-2">
              {Array.from({ length: 20 }, (_, i) => i + 1).map((i) => {
                const ingredient = data[`strIngredient${i}`];
                const measure = data[`strMeasure${i}`];
                return ingredient ? (
                  <li
                    key={i}
                    className="flex justify-between border-b pb-1 text-gray-700"
                  >
                    <span className="font-medium">{ingredient}</span>
                    <span>{measure}</span>
                  </li>
                ) : null;
              })}
            </ul>
          </div>
        </div>

      </div>
    </div>
  );
}
