import RecipeCard from '../components/RecipeCard';

async function getRecipes() {
  try {
    const res = await fetch('https://www.themealdb.com/api/json/v1/1/search.php?s=chicken');
    if (!res.ok) {
      throw new Error(`HTTP error! status: ${res.status}`);
    }
    const data = await res.json();
    return data.meals || [];
  } catch (error) {
    console.error("Failed to fetch recipes:", error);
    return [];
  }
}

export default async function HomePage() {
  const recipes = await getRecipes();

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold text-center mb-8 text-gray-800">
        All Meals
      </h1>
      {recipes.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {recipes.map((recipe) => (
            <RecipeCard key={recipe.idMeal} recipe={recipe} />
          ))}
        </div>
      ) : (
        <p className="text-center text-gray-600">
          No recipes found. Try refreshing or checking your internet connection.
        </p>
      )}
    </div>
  );
}
