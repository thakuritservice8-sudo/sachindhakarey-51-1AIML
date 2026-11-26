const express = require("express");
const path = require("path");

const app = express();
const PORT = 8080;

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

let products = [
  { id: 1, name: "Wireless Mechanical Keyboard", price: 3499, rating: 4.6 },
  { id: 2, name: "Ergonomic Vertical Mouse", price: 1499, rating: 4.4 },
  { id: 3, name: "27-Inch IPS Monitor", price: 16999, rating: 4.8 }
];

let nextId = 4;

app.get("/api/products", (req, res) => {
  res.status(200).json(products);
});

app.post("/api/products", (req, res) => {
  const { name, price, rating } = req.body;

  if (!name || String(name).trim() === "") {
    return res.status(400).json({ error: "Product name is required." });
  }

  const numericPrice = Number(price);
  const numericRating = Number(rating);

  if (Number.isNaN(numericPrice) || numericPrice < 0) {
    return res.status(400).json({ error: "Price must be a valid number greater than or equal to 0." });
  }

  if (Number.isNaN(numericRating) || numericRating < 0 || numericRating > 5) {
    return res.status(400).json({ error: "Rating must be a number between 0 and 5." });
  }

  const newProduct = {
    id: nextId++,
    name: String(name).trim(),
    price: numericPrice,
    rating: Number(numericRating.toFixed(1))
  };

  products.push(newProduct);
  res.status(201).json(newProduct);
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});