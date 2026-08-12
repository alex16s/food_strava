import Link from 'next/link';

type RecipeDetailProps = {
  params: { id: string };
};

const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000';

async function fetchRecipe(id: string) {
  const res = await fetch(`${apiUrl}/api/recipes/${id}`, { cache: 'no-store' });
  if (!res.ok) {
    throw new Error('Recipe not found');
  }
  return res.json();
}

export default async function RecipeDetail({ params }: RecipeDetailProps) {
  const recipe = await fetchRecipe(params.id);

  return (
    <main className="page-shell">
      <Link href="/" className="back-link">← Back to feed</Link>
      <div className="detail-header">
        <div>
          <p className="eyebrow">Recipe</p>
          <h1>{recipe.title}</h1>
          <span>By {recipe.creatorName}</span>
        </div>
        <Link href="/create" className="button">Share your own</Link>
      </div>

      <p className="detail-snippet">{recipe.snippet}</p>
      {recipe.videoUrl ? <video controls src={recipe.videoUrl} className="detail-video" /> : null}

      <section>
        <h2>Ingredients</h2>
        <ul>
          {recipe.ingredients.map((ingredient: any) => (
            <li key={`${ingredient.name}-${ingredient.quantity}`}>{ingredient.quantity} {ingredient.name}</li>
          ))}
        </ul>
      </section>

      <section>
        <h2>Steps</h2>
        <ol>
          {recipe.instructions.map((step: any, idx: number) => (
            <li key={idx}>
              <strong>{step.title}</strong>
              <p>{step.description}</p>
            </li>
          ))}
        </ol>
      </section>
    </main>
  );
}
