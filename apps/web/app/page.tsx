import Link from 'next/link';

const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000';

async function fetchRecipes() {
  const res = await fetch(`${apiUrl}/api/recipes`, { cache: 'no-store' });
  if (!res.ok) {
    return [];
  }
  return res.json();
}

export default async function HomePage() {
  const recipes = await fetchRecipes();

  return (
    <main className="page-shell">
      <header className="hero">
        <div>
          <p className="eyebrow">Food Strava</p>
          <h1>Discover recipes, build meal plans, and shop smarter.</h1>
          <p>Share your best recipe shortcuts, watch quick clips, and add meals to a single shopping list.</p>
          <div className="button-row">
            <Link href="/create" className="button button-primary">Create recipe</Link>
            <Link href="/meal-plan" className="button">View meal plan</Link>
          </div>
        </div>
      </header>

      <section>
        <h2>Recipe feed</h2>
        <div className="grid">
          {recipes.map((recipe: any) => (
            <article key={recipe.id} className="card">
              <div className="card-header">
                <h3>{recipe.title}</h3>
                <span>By {recipe.creatorName}</span>
              </div>
              <p>{recipe.snippet}</p>
              {recipe.videoUrl ? (
                <video controls muted src={recipe.videoUrl} className="preview-video" />
              ) : null}
              <Link href={`/recipes/${recipe.id}`} className="link-button">See recipe</Link>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
