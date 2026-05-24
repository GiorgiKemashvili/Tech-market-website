# E-commerce website (full stack)

## Why products do not load on GitHub Pages

**GitHub Pages only serves static files** (HTML, CSS, JavaScript). It cannot run:

- Node.js (`server.js`)
- PHP
- MySQL (your XAMPP / phpMyAdmin database)

Your products live in **MySQL on your computer**. The site loads them through **`/api/products`** in `server.js`, which only works when that server is running and connected to the database.

## Run locally (recommended for development)

1. Start **Apache/MySQL** in XAMPP.
2. In phpMyAdmin, use database **`shopifydb`** and ensure the `products` table has a **`category`** column (`headphones`, `speakers`, `tvs`, etc.). See `db/init.sql`.
3. Match credentials in `db/connection.js` (user `root`, password as in XAMPP).
4. Install and start the API:

```bash
npm install
npm start
```

5. Open **http://localhost:3000/products.html** (not the file directly in the browser).

Category links like `products.html?category=headphones` will load filtered products from MySQL.

## GitHub Pages

You can host the **frontend** on GitHub Pages, but you still need the **API + database** hosted elsewhere (e.g. Render, Railway, a VPS). Then set your deployed API URL in `js/config.js`:

```javascript
window.API_BASE = "https://your-node-app.onrender.com";
```

Without that, the products page will explain that the database is not reachable from GitHub alone.

## Project layout

| Part | Role |
|------|------|
| `server.js` | Express API (`/api/products`, login/signup) |
| `db/connection.js` | MySQL connection (XAMPP) |
| `js/script.js` | Loads products into `products.html` |
| `products.html` | Product listing and category filters |
