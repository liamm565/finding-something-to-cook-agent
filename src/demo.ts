import { listRecipes, openRecipe } from './recipes.ts';

const recipes = [
  { slug: 'bean-stew', title: 'Bean stew', ingredients: ['beans', 'onion', 'stock'] },
  { slug: 'green-salad', title: 'Green salad', ingredients: ['leaves', 'oil'] },
];

console.log(listRecipes(recipes).map((item) => item.title).join(', '));
const opened = openRecipe(recipes, 'bean-stew');
console.log(opened ? `${opened.title}: ${opened.ingredients.join(', ')}` : 'missing');
console.log(openRecipe(recipes, 'no-such-dish') ? 'found' : 'missing');
