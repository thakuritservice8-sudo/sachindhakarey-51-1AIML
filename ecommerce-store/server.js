const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

function makeSvgDataUri(label, bgStart, bgEnd, accent) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="240" viewBox="0 0 400 240">
    <defs>
      <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${bgStart}"/>
        <stop offset="100%" stop-color="${bgEnd}"/>
      </linearGradient>
    </defs>
    <rect width="400" height="240" rx="16" fill="url(#g)"/>
    <circle cx="330" cy="48" r="70" fill="${accent}" fill-opacity="0.16"/>
    <circle cx="65" cy="205" r="55" fill="${accent}" fill-opacity="0.12"/>
    <rect x="28" y="28" width="90" height="24" rx="12" fill="#ffffff" fill-opacity="0.18"/>
    <text x="73" y="44" text-anchor="middle" fill="#ffffff" font-family="Arial, sans-serif" font-size="11" font-weight="bold">PRODUCT</text>
    <text x="200" y="132" text-anchor="middle" fill="#ffffff" font-family="Arial, sans-serif" font-size="22" font-weight="bold">${label}</text>
  </svg>`;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

let products = [
  {
    id: 1,
    name: "Wireless Mechanical Keyboard",
    price: 3499,
    stock: 15,
    category: "Peripherals",
    image: makeSvgDataUri("Mechanical Keyboard", "#1e3a8a", "#2563eb", "#93c5fd"),
    description: "Compact wireless mechanical keyboard with tactile switches."
  },
  {
    id: 2,
    name: "USB-C Dock Hub",
    price: 1899,
    stock: 25,
    category: "Accessories",
    image: makeSvgDataUri("USB-C Dock Hub", "#0f766e", "#0d9488", "#99f6e4"),
    description: "7-in-1 aluminum hub with HDMI, USB 3.0, and 100W PD pass-through."
  },
  {
    id: 3,
    name: "Ergonomic Wireless Mouse",
    price: 1299,
    stock: 30,
    category: "Peripherals",
    image: makeSvgDataUri("Wireless Mouse", "#7c2d12", "#ea580c", "#fed7aa"),
    description: "Sculpted optical mouse with quiet clicks and adjustable DPI."
  }
];

let nextProductId = 4;

const orders = [];
let nextOrderId = 1001;

function resolveImage(imageInput, productName) {
  const trimmed = imageInput ? String(imageInput).trim() : "";
  if (trimmed) {
    return trimmed;
  }
  const safeName = (productName || "Item").slice(0, 22).replace(/[<>&"]/g, "");
  return makeSvgDataUri(safeName, "#334155", "#475569", "#cbd5e1");
}

app.get("/api/products", (req, res) => {
  res.status(200).json(products);
});

app.post("/api/products", (req, res) => {
  const { name, price, stock, category, image, description } = req.body;

  if (!name || String(name).trim() === "") {
    return res.status(400).json({ error: "Product name is required." });
  }

  const numericPrice = Number(price);
  const numericStock = Number(stock);

  if (Number.isNaN(numericPrice) || numericPrice <= 0) {
    return res.status(400).json({ error: "Price must be a positive number." });
  }

  if (!Number.isInteger(numericStock) || numericStock < 0) {
    return res.status(400).json({ error: "Stock must be a non-negative integer." });
  }

  const cleanName = String(name).trim();

  const newProduct = {
    id: nextProductId++,
    name: cleanName,
    price: numericPrice,
    stock: numericStock,
    category: category && String(category).trim() ? String(category).trim() : "General",
    image: resolveImage(image, cleanName),
    description: description && String(description).trim() ? String(description).trim() : "Quality product."
  };

  products.push(newProduct);
  res.status(201).json(newProduct);
});

app.put("/api/products/:id", (req, res) => {
  const id = Number(req.params.id);
  const product = products.find((item) => item.id === id);

  if (!product) {
    return res.status(404).json({ error: "Product not found." });
  }

  const { name, price, stock, category, image, description } = req.body;

  if (!name || String(name).trim() === "") {
    return res.status(400).json({ error: "Product name is required." });
  }

  const numericPrice = Number(price);
  const numericStock = Number(stock);

  if (Number.isNaN(numericPrice) || numericPrice <= 0) {
    return res.status(400).json({ error: "Price must be a positive number." });
  }

  if (!Number.isInteger(numericStock) || numericStock < 0) {
    return res.status(400).json({ error: "Stock must be a non-negative integer." });
  }

  const cleanName = String(name).trim();

  product.name = cleanName;
  product.price = numericPrice;
  product.stock = numericStock;
  product.category = category && String(category).trim() ? String(category).trim() : product.category;
  product.image = resolveImage(image || product.image, cleanName);
  product.description = description && String(description).trim() ? String(description).trim() : product.description;

  res.status(200).json(product);
});

app.get("/api/orders", (req, res) => {
  res.status(200).json(orders);
});

app.post("/api/orders", (req, res) => {
  const { customerName, customerEmail, paymentMethod, cardLast4, items } = req.body;

  if (!customerName || String(customerName).trim() === "") {
    return res.status(400).json({ error: "Customer name is required." });
  }

  if (!customerEmail || !String(customerEmail).includes("@")) {
    return res.status(400).json({ error: "Valid customer email is required." });
  }

  if (!Array.isArray(items) || items.length === 0) {
    return res.status(400).json({ error: "Cart cannot be empty." });
  }

  let totalAmount = 0;
  const verifiedItems = [];

  for (const cartItem of items) {
    const product = products.find((p) => p.id === Number(cartItem.productId));
    const quantity = Number(cartItem.quantity);

    if (!product) {
      return res.status(404).json({ error: `Product ID ${cartItem.productId} not found.` });
    }

    if (!Number.isInteger(quantity) || quantity <= 0) {
      return res.status(400).json({ error: "Invalid quantity in cart." });
    }

    if (product.stock < quantity) {
      return res.status(400).json({
        error: `Insufficient stock for "${product.name}". Available: ${product.stock}`
      });
    }

    const lineTotal = product.price * quantity;
    totalAmount += lineTotal;

    verifiedItems.push({
      productId: product.id,
      name: product.name,
      image: product.image,
      price: product.price,
      quantity,
      lineTotal
    });
  }

  for (const vItem of verifiedItems) {
    const product = products.find((p) => p.id === vItem.productId);
    product.stock -= vItem.quantity;
  }

  const order = {
    orderId: `ORD-${nextOrderId++}`,
    status: "PAID",
    customerName: String(customerName).trim(),
    customerEmail: String(customerEmail).trim(),
    paymentMethod: paymentMethod || "Card",
    cardLast4: cardLast4 ? String(cardLast4).slice(-4) : "4242",
    items: verifiedItems,
    totalAmount,
    createdAt: new Date().toISOString()
  };

  orders.unshift(order);
  res.status(201).json(order);
});

app.listen(PORT, () => {
  console.log(`E-commerce server running at http://localhost:${PORT}`);
});