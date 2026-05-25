# E-commerce website (full stack)

## Why products do not load on GitHub Pages

**GitHub Pages only serves static files** (HTML, CSS, JavaScript). It cannot run:

- Node.js (`server.js`)
- PHP
- MySQL (your XAMPP / phpMyAdmin database)

The products live in **MySQL on your computer**. The site loads them through **`/api/products`** in `server.js`, which only works when that server is running and connected to the database.



## Project layout

| Part | Role |
|------|------|
| `server.js` | Express API (`/api/products`, login/signup) |
| `db/connection.js` | MySQL connection (XAMPP) |
| `js/script.js` | Loads products into `products.html` |
| `products.html` | Product listing and category filters |
