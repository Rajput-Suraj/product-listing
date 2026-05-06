# Product listing

A small React app that fetches products from a public API and shows them in a responsive card grid. Each card includes the image, title, short description, brand, category, price (USD), discount badge, rating, and stock status.

## Tech stack

- [React](https://react.dev/) 19
- [Vite](https://vite.dev/) 8
- Plain CSS (no UI framework)

## What it does

1. On load, requests product data from the FreeAPI **random products** endpoint.
2. Parses the JSON response and reads the product array from `result.data.data`.
3. Renders a grid of product cards. Thumbnails use `thumbnail`, with a fallback to the first entry in `images` when needed.

Expected fields per product (as returned by the API) include: `id`, `title`, `description`, `price`, `discountPercentage`, `rating`, `stock`, `brand`, `category`, `thumbnail`, and `images`.

## API

- **Endpoint:** `https://api.freeapi.app/api/v1/public/randomproducts`
- The app needs network access to load data. If the API is down or the response shape changes, the UI shows an error message.

## Getting started

```bash
npm install
npm run dev
```

Then open the URL Vite prints (usually `http://localhost:5173`).

### Other scripts

| Command        | Description              |
| -------------- | ------------------------ |
| `npm run build` | Production build to `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | Run ESLint |

## Project structure

- `src/App.jsx` — fetch logic and product grid UI
- `src/App.css` — layout and card styles
- `src/main.jsx` — app entry
- `index.html` — HTML shell

## License

Private project (`"private": true` in `package.json`).
