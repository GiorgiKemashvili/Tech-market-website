# E-commerce website (full stack)

## Why products do not load on GitHub Pages

**GitHub Pages only serves static files** (HTML, CSS, JavaScript). It cannot run:

- Node.js (`server.js`)
- PHP
- MySQL (my XAMPP / phpMyAdmin database)

My products live in **MySQL on my computer**. The site loads them through **`/api/products`** in `server.js`, which only works when that server is running and connected to the database.

## GitHub Pages (products now load)

GitHub cannot run MySQL directly. My site loads products from **`data/products.json`** on GitHub Pages (TVs, headphones, speakers, filters).

That means the live site does not need my local XAMPP database to display products. Instead, the product list is stored as a static JSON file in `data/products.json`, and the front-end JavaScript reads that file directly.

Optional GitHub Action: add secrets `DB_HOST`, `DB_USER`, `DB_PASSWORD`, `DB_NAME`, then run **Actions → Sync products to GitHub Pages**.

## Project layout

| Part | Role |
|------|------|
| `server.js` | Express API (`/api/products`, login/signup) |
| `db/connection.js` | MySQL connection (XAMPP) |
| `js/script.js` | Loads products into `products.html` |
| `products.html` | Product listing and category filters |
