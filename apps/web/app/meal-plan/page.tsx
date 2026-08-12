import Link from 'next/link';

const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000';

async function fetchShoppingList() {
  const res = await fetch(`${apiUrl}/api/meal-plans/shopping-list`, { cache: 'no-store' });
  if (!res.ok) {
    return { shoppingList: [] };
  }
  return res.json();
}

export default async function MealPlanPage() {
  const data = await fetchShoppingList();

  return (
    <main className="page-shell">
      <Link href="/" className="back-link">← Back to feed</Link>
      <h1>Meal plan shopping list</h1>
      {data.shoppingList.length === 0 ? (
        <p>No recipes added yet. Add a recipe to your meal plan from the feed.</p>
      ) : (
        <ul className="shopping-list">
          {data.shoppingList.map((item: any) => (
            <li key={item.name}>{item.quantity} {item.name}</li>
          ))}
        </ul>
      )}
      <button className="button button-primary">Order from King Soopers</button>
    </main>
  );
}
