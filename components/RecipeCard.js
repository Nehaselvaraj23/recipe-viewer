import Image from 'next/image';
import Link from 'next/link';

export default function RecipeCard({ recipe }) {
  return (
    <Link href={`/recipe/${recipe.idMeal}`} className="block">
      <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
        <Image
          src={recipe.strMealThumb}
          alt={recipe.strMeal}
          width={300}
          height={300}
          className="w-full h-48 object-cover"
        />
        <div className="p-4">
          <h3 className="text-lg font-semibold mb-2 text-gray-800">
            {recipe.strMeal}
          </h3>
          {recipe.strInstructions && (
            <p className="text-gray-600 text-sm line-clamp-3">
              {recipe.strInstructions.substring(0, 100)}...
            </p>
          )}
        </div>
      </div>
    </Link>
  );
}
