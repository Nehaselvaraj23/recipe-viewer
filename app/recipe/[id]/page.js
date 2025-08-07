import { use } from 'react';
import RecipeDetails from '@/components/RecipeDetails';

export default function RecipeDetailsPage({ params }) {
  const resolvedParams = use(params);
  const { id } = resolvedParams;

  return <RecipeDetails id={id} />;
}

