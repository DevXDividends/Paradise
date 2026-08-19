# Paradise Nursery

Paradise Nursery is a React + Redux single-page shopping application built as the final project
for IBM's *Developing Front-End Apps with React* course on Coursera. It lets visitors browse
houseplants across multiple categories, add them to a shopping cart, and adjust quantities before
checkout.

## Project name

**Paradise Nursery** — a houseplant e-commerce front end.

## Features

- **Landing page** with a background image, company description, and a "Get Started" button.
- **Product listing page** with 18 houseplants across 3 categories (Air-Purifying, Succulents &
  Cacti, Tropical Plants), each with a thumbnail, name, price, and Add to Cart button.
- **Shopping cart page** showing item totals, per-item cost, quantity controls, delete buttons, a
  checkout button, and a continue shopping link.
- **Header/navbar** on the product and cart pages with a live-updating cart item count.

## Tech stack

- React 18
- Redux Toolkit + React-Redux (`CartSlice.jsx`)
- React Router (`react-router-dom`)
- Create React App (`react-scripts`)

## Getting started locally

```bash
npm install
npm start
```

The app runs at `http://localhost:3000`.

## Build

```bash
npm run build
```

## Deployment (GitHub Pages)

```bash
npm run deploy
```

This publishes the contents of the `build` folder to the `gh-pages` branch using the `gh-pages`
package. Update the `homepage` field in `package.json` with your GitHub username/repo before
deploying.

## Project structure

```
src/
  App.jsx          # Routes + landing page
  App.css          # Landing page styles incl. background image
  AboutUs.jsx       # Company description shown on landing page
  Header.jsx/.css   # Shared navbar with dynamic cart icon
  ProductList.jsx/.css  # Product listing page
  CartItem.jsx/.css     # Shopping cart page
  CartSlice.jsx     # Redux Toolkit slice for cart state
  productsData.js   # Plant catalog data
  store.js          # Redux store configuration
```

## Author

Built as coursework for IBM's Developing Front-End Apps with React (Coursera).
