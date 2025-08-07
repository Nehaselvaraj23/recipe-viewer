'use client';

import { useEffect, useState } from 'react';
import axios from 'axios';
import Image from 'next/image';

export default function RecipeDetails({ id }) {
  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isFavorite, setIsFavorite] = useState(false);
  const [message, setMessage] = useState('');
  const [ingredients, setIngredients] = useState([]);

  useEffect(() => {
    async function fetchRecipe() {
      try {
        const res = await axios.get(
          `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`
        );
        const meal = res.data.meals?.[0];
        setRecipe(meal);

        // Extract ingredients and measurements
        const ingredientsList = [];
        for (let i = 1; i <= 20; i++) {
          const ingredient = meal[`strIngredient${i}`];
          const measure = meal[`strMeasure${i}`];
          if (ingredient && ingredient.trim() !== '') {
            ingredientsList.push(`${ingredient} - ${measure}`);
          }
        }
        setIngredients(ingredientsList);
      } catch (error) {
        console.error('Error fetching recipe:', error);
      } finally {
        setLoading(false);
      }
    }

    async function checkFavorite() {
      try {
        const res = await axios.get('/api/favorites');
        const favoriteIds = (res.data?.favorites || []).map(f => f.recipeId);
        setIsFavorite(favoriteIds.includes(id));
      } catch (error) {
        console.error('Error checking favorite:', error);
      }
    }

    fetchRecipe();
    checkFavorite();
  }, [id]);

  async function handleAddFavorite() {
    try {
      const res = await axios.post('/api/favorites', {
        recipeId: id,
        recipeName: recipe.strMeal,
        imageUrl: recipe.strMealThumb,
      });
      if (res.status === 200) {
        setIsFavorite(true);
        setMessage('Added to favorites!');
      }
    } catch (error) {
      console.error('Failed to add favorite', error);
      setMessage('Error adding to favorites');
    }
  }

  if (loading) return <p>Loading...</p>;
  if (!recipe) return <p>Recipe not found</p>;

  return (
    <div className="p-4 sm:p-8 max-w-3xl mx-auto bg-white shadow-lg rounded-lg">
      <h1 className="text-2xl font-bold mb-4 text-gray-900">{recipe.strMeal}</h1>

      <Image
        src={recipe.strMealThumb}
        alt={recipe.strMeal}
        width={600}
        height={400}
        className="rounded w-full"
      />

      {/* Ingredients */}
      <div className="mt-6">
        <h2 className="text-xl font-semibold text-red-800">Ingredients</h2>
        <ul className="list-disc pl-6 space-y-1 text-black">
          {ingredients.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
      </div>

      {/* Instructions */}
      <div className="mt-6">
        <h2 className="text-xl font-semibold text-blue-800">Instructions:</h2>
        <ol className="list-decimal pl-6 space-y-1 text-black">
          {recipe.strInstructions
            .split('.')
            .filter(step => step.trim())
            .map((step, index) => (
              <li key={index}>{step.trim()}.</li>
            ))}
        </ol>
      </div>

      {/* Favorites Button */}
      <div className="mt-6">
        {!isFavorite ? (
          <button
            onClick={handleAddFavorite}
            className="bg-green-600 hover:bg-green-700 text-white px-5 py-2 rounded transition duration-200"
          >
            Add to Favorites
          </button>
        ) : (
          <p className="text-green-700 font-semibold">Already in favorites</p>
        )}
        {message && <p className="mt-2 text-sm text-gray-700">{message}</p>}
      </div>
    </div>
  );
}
