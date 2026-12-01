/**
 * A cook list. Opening a recipe is a lookup by its slug.
 */

export type Recipe = {
  slug: string;
  title: string;
  ingredients: string[];
};

export function listRecipes(recipes: Recipe[]): { slug: string; title: string }[] {
  return recipes.map((recipe) => ({ slug: recipe.slug, title: recipe.title }));
}

export function openRecipe(recipes: Recipe[], slug: string): Recipe | null {
  return recipes.find((recipe) => recipe.slug === slug) ?? null;
}
