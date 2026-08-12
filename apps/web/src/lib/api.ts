export async function getRecipes() {
  const res = await fetch('http://localhost:4000/api/recipes', { cache: 'no-store' });
  return res.ok ? res.json() : [];
}

export async function getRecipe(id: string) {
  const res = await fetch(`http://localhost:4000/api/recipes/${id}`, { cache: 'no-store' });
  return res.json();
}
