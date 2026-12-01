# Finding something to cook

A short list of recipes. Open one by its slug.

[Little Works](https://little-works.com).

Node 22+. `npm run demo` prints Bean stew and Green salad, then Bean stew's ingredients (beans, onion, stock), then `missing` for a slug that isn't there.

`src/recipes.ts` is the list and the lookup. `src/demo.ts` tries one real slug and one bad one.
