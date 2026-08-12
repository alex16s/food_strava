export type Ingredient = {
  name: string;
  quantity: string;
};

export type RecipeStep = {
  title: string;
  description: string;
};

export type Recipe = {
  id: string;
  title: string;
  snippet: string;
  videoUrl?: string;
  instructions: RecipeStep[];
  ingredients: Ingredient[];
  creatorId: string;
  createdAt: string;
};

export type MealPlanItem = {
  recipeId: string;
  ingredient: Ingredient;
};

export type MealPlan = {
  id: string;
  userId: string;
  recipes: Recipe[];
  shoppingList: Ingredient[];
};

export type UserProfile = {
  id: string;
  name: string;
  email: string;
};
