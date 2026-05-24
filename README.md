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

## GitHub Pages (products now load)

GitHub cannot run MySQL directly. The site loads products from **`data/products.json`** on GitHub Pages (TVs, headphones, speakers, filters).

### Sync your real database to GitHub

1. Start XAMPP MySQL.
2. Run:

```bash
npm run export-products
```

3. Commit and push `data/products.json`.

Repeat whenever you change products in phpMyAdmin.

### Optional: live database on GitHub (advanced)

1. Host MySQL online (Railway, Aiven, etc.) and import `db/init.sql` + your data.
2. Deploy `server.js` on [Render](https://render.com) using `render.yaml` and set `DB_*` env vars.
3. In `js/config.js`, set `window.API_BASE` to your Render URL.

Optional GitHub Action: add secrets `DB_HOST`, `DB_USER`, `DB_PASSWORD`, `DB_NAME`, then run **Actions → Sync products to GitHub Pages**.

## Project layout

| Part | Role |
|------|------|
| `server.js` | Express API (`/api/products`, login/signup) |
| `db/connection.js` | MySQL connection (XAMPP) |
| `js/script.js` | Loads products into `products.html` |
| `products.html` | Product listing and category filters |
