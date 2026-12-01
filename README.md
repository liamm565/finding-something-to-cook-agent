# Finding something to cook

The cook path. It lists recipes and opens one by its slug.

Part of [Little Works](https://little-works.com). This repository is a small sample of that product. It is not the production service.

## Run the sample

Node.js 22 or newer. From this directory:

```
npm run demo
```

No install. The demo uses two made-up recipes.

You should see both titles, then Bean stew with its three ingredients, then `missing` for an unknown slug.

## Files

- `src/recipes.ts` — list titles, then open one slug.
- `src/demo.ts` — runs a hit and a miss.
