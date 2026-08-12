'use client';

import { useState, type FormEvent } from 'react';
import { Ingredient, RecipeStep } from '@foodstrava/shared';

export default function CreateRecipePage() {
  const [title, setTitle] = useState('');
  const [snippet, setSnippet] = useState('');
  const [videoUrl, setVideoUrl] = useState('');
  const [ingredients, setIngredients] = useState<Ingredient[]>([{ name: '', quantity: '' }]);
  const [instructions, setInstructions] = useState<RecipeStep[]>([{ title: '', description: '' }]);
  const [message, setMessage] = useState('');

  const updateIngredient = (index: number, field: keyof Ingredient, value: string) => {
    setIngredients((current) => current.map((item, idx) => idx === index ? { ...item, [field]: value } : item));
  };

  const updateStep = (index: number, field: keyof RecipeStep, value: string) => {
    setInstructions((current) => current.map((item, idx) => idx === index ? { ...item, [field]: value } : item));
  };

  const addIngredient = () => setIngredients((current) => [...current, { name: '', quantity: '' }]);
  const addStep = () => setInstructions((current) => [...current, { title: '', description: '' }]);

  const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000';

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setMessage('Saving recipe...');

    const res = await fetch(`${apiUrl}/api/recipes`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title, snippet, videoUrl, ingredients, instructions })
    });

    if (res.ok) {
      setMessage('Recipe created successfully.');
      setTitle('');
      setSnippet('');
      setVideoUrl('');
      setIngredients([{ name: '', quantity: '' }]);
      setInstructions([{ title: '', description: '' }]);
    } else {
      const data = await res.json();
      setMessage(data?.error || 'Unable to save recipe.');
    }
  };

  return (
    <main className="page-shell">
      <h1>Create a new recipe</h1>
      <form onSubmit={handleSubmit} className="form-grid">
        <label>
          Title
          <input value={title} onChange={(e) => setTitle(e.target.value)} required />
        </label>
        <label>
          Short snippet
          <textarea value={snippet} onChange={(e) => setSnippet(e.target.value)} required />
        </label>
        <label>
          Video URL
          <input value={videoUrl} onChange={(e) => setVideoUrl(e.target.value)} placeholder="Optional" />
        </label>

        <section>
          <h2>Ingredients</h2>
          {ingredients.map((ingredient, idx) => (
            <div key={idx} className="form-row">
              <input value={ingredient.quantity} onChange={(e) => updateIngredient(idx, 'quantity', e.target.value)} placeholder="Quantity" required />
              <input value={ingredient.name} onChange={(e) => updateIngredient(idx, 'name', e.target.value)} placeholder="Ingredient" required />
            </div>
          ))}
          <button type="button" className="button-secondary" onClick={addIngredient}>Add ingredient</button>
        </section>

        <section>
          <h2>Steps</h2>
          {instructions.map((step, idx) => (
            <div key={idx} className="form-row">
              <input value={step.title} onChange={(e) => updateStep(idx, 'title', e.target.value)} placeholder="Step title" required />
              <textarea value={step.description} onChange={(e) => updateStep(idx, 'description', e.target.value)} placeholder="Instructions" required />
            </div>
          ))}
          <button type="button" className="button-secondary" onClick={addStep}>Add step</button>
        </section>

        <button type="submit" className="button button-primary">Save recipe</button>
        <div className="status-message">{message}</div>
      </form>
    </main>
  );
}
