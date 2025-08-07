'use client';

import { useEffect, useState } from 'react';
import axios from 'axios';
import Image from 'next/image';
import Link from 'next/link';

export default function FavoritesPage() {
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchFavorites();
  }, []);

  async function fetchFavorites() {
    try {
      const res = await axios.get('/api/favorites');
      setFavorites(res.data.favorites || []);
    } catch (error) {
      console.error('Failed to fetch favorites:', error);
    } finally {
      setLoading(false);
    }
  }

  async function handleRemove(recipeId) {
    try {
      await axios.delete('/api/favorites', { data: { recipeId } });
      setFavorites(prev => prev.filter(f => f.recipeId !== recipeId));
    } catch (error) {
      console.error('Failed to remove favorite:', error);
    }
  }

  if (loading) return <p className="text-center mt-8">Loading...</p>;

  if (favorites.length === 0) {
    return <p className="text-center mt-8 text-lg text-gray-600">No favorite recipes found.</p>;
  }

  return (
    <div className="p-6 sm:p-10 max-w-5xl mx-auto">
      <h1 className="text-3xl font-bold mb-6 text-purple-700">Your Favorite Meals</h1>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {favorites.map((fav) => (
          <div
            key={fav.recipeId}
            className="border rounded-lg p-4 bg-white shadow-md hover:shadow-lg transition"
          >
            <Link href={`/recipe/${fav.recipeId}`}>
              <Image
                src={fav.imageUrl}
                alt={fav.recipeName}
                width={400}
                height={300}
                className="rounded w-full object-cover"
              />
              <h2 className="mt-2 text-lg font-semibold text-indigo-700 hover:underline">
                {fav.recipeName}
              </h2>
            </Link>
            <button
              onClick={() => handleRemove(fav.recipeId)}
              className="mt-3 inline-block text-sm text-red-600 hover:underline"
            >
              Remove from Favorites
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
