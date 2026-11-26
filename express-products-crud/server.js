const express = require("express");
const app = express();
const PORT = 3000;

app.use(express.json());

let products = [
  {
    id: 1,
    name: "Mechanical Keyboard",
    price: 3499,
    description: "Compact wireless keyboard with tactile switches."
  },
  {
    id: 2,
    name: "USB-C Hub",
    price: 1899,
    description: "7-in-1 adapter with HDMI, USB 3.0, and PD charging."
  }
];

let nextId = 3;

// GET /api/products - Read all products
app.get("/api/products", function (req, res) {
  res.status(200).json(products);
});

// GET /api/products/:id - Read a single product by ID
app.get("/api/products/:id", function (req, res) {
  const id = Number(req.params.id);
  const product = products.find(function (item) {
    return item.id === id;
  });

  if (!product) {
    return res.status(404).json({ error: "Product not found" });
  }

  res.status(200).json(product);
});

// POST /api/products - Create a new product
app.post("/api/products", function (req, res) {
  const { name, price, description } = req.body;

  if (!name || price === undefined || !description) {
    return res.status(400).json({
      error: "name, price, and description are required"
    });
  }

  const numericPrice = Number(price);
  if (Number.isNaN(numericPrice) || numericPrice < 0) {
    return res.status(400).json({
      error: "price must be a valid non-negative number"
    });
  }

  const newProduct = {
    id: nextId++,
    name: String(name).trim(),
    price: numericPrice,
    description: String(description).trim()
  };

  products.push(newProduct);
  res.status(201).json(newProduct);
});

// PUT /api/products/:id - Replace/update an existing product
app.put("/api/products/:id", function (req, res) {
  const id = Number(req.params.id);
  const index = products.findIndex(function (item) {
    return item.id === id;
  });

  if (index === -1) {
    return res.status(404).json({ error: "Product not found" });
  }

  const { name, price, description } = req.body;

  if (!name || price === undefined || !description) {
    return res.status(400).json({
      error: "name, price, and description are required"
    });
  }

  const numericPrice = Number(price);
  if (Number.isNaN(numericPrice) || numericPrice < 0) {
    return res.status(400).json({
      error: "price must be a valid non-negative number"
    });
  }

  products[index] = {
    id: id,
    name: String(name).trim(),
    price: numericPrice,
    description: String(description).trim()
  };

  res.status(200).json(products[index]);
});

// PATCH /api/products/:id - Partially update product fields
app.patch("/api/products/:id", function (req, res) {
  const id = Number(req.params.id);
  const product = products.find(function (item) {
    return item.id === id;
  });

  if (!product) {
    return res.status(404).json({ error: "Product not found" });
  }

  const { name, price, description } = req.body;

  if (name !== undefined) {
    product.name = String(name).trim();
  }

  if (price !== undefined) {
    const numericPrice = Number(price);
    if (Number.isNaN(numericPrice) || numericPrice < 0) {
      return res.status(400).json({
        error: "price must be a valid non-negative number"
      });
    }
    product.price = numericPrice;
  }

  if (description !== undefined) {
    product.description = String(description).trim();
  }

  res.status(200).json(product);
});

// DELETE /api/products/:id - Delete a product by ID
app.delete("/api/products/:id", function (req, res) {
  const id = Number(req.params.id);
  const index = products.findIndex(function (item) {
    return item.id === id;
  });

  if (index === -1) {
    return res.status(404).json({ error: "Product not found" });
  }

  const deleted = products.splice(index, 1)[0];
  res.status(200).json({ message: "Product deleted", product: deleted });
});

app.listen(PORT, function () {
  console.log(`Server running at http://localhost:${PORT}`);
});