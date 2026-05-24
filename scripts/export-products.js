/**
 * Export products from local XAMPP MySQL to data/products.json for GitHub Pages.
 * Run: npm run export-products  (with XAMPP MySQL started)
 */
const fs = require("fs");
const path = require("path");
const db = require("../db/connection");

const outPath = path.join(__dirname, "..", "data", "products.json");

db.query("SELECT id, name, price, image, category FROM products", (err, rows) => {
  if (err) {
    console.error("Export failed:", err.message);
    console.error("Start XAMPP MySQL and check db/connection.js");
    process.exit(1);
  }

  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, JSON.stringify(rows, null, 2), "utf8");
  console.log(`Exported ${rows.length} products to ${outPath}`);
  process.exit(0);
});
