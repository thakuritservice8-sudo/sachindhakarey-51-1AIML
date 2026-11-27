let products = [];
let orders = [];
let cart = [];

const globalBanner = document.getElementById("globalBanner");
const productsList = document.getElementById("productsList");
const catalogSummary = document.getElementById("catalogSummary");
const cartItemsEl = document.getElementById("cartItems");
const cartCountEl = document.getElementById("cartCount");
const cartTotalEl = document.getElementById("cartTotal");
const orderCountBadge = document.getElementById("orderCountBadge");
const ordersList = document.getElementById("ordersList");
const sellerInventoryBody = document.getElementById("sellerInventoryBody");

const checkoutForm = document.getElementById("checkoutForm");
const sellerProductForm = document.getElementById("sellerProductForm");
const sellerFormTitle = document.getElementById("sellerFormTitle");
const editProductId = document.getElementById("editProductId");
const cancelEditBtn = document.getElementById("cancelEditBtn");

function showBanner(message, type = "success") {
  globalBanner.textContent = message;
  globalBanner.className = `banner ${type}`;
}

function formatINR(amount) {
  return `₹${Number(amount).toLocaleString("en-IN")}`;
}

function fallbackSvg(label) {
  const clean = String(label || "Product").slice(0, 18).replace(/[<>&"]/g, "");
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="240" viewBox="0 0 400 240"><rect width="400" height="240" rx="12" fill="#cbd5e1"/><text x="200" y="128" text-anchor="middle" fill="#1e293b" font-family="Arial, sans-serif" font-size="20" font-weight="bold">${clean}</text></svg>`;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

function switchView(viewName) {
  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.view === viewName);
  });

  document.getElementById("shopView").classList.toggle("active", viewName === "shop");
  document.getElementById("ordersView").classList.toggle("active", viewName === "orders");
  document.getElementById("sellerView").classList.toggle("active", viewName === "seller");

  if (viewName === "orders") {
    fetchOrders();
  }
}

document.querySelectorAll(".tab-btn").forEach((btn) => {
  btn.addEventListener("click", () => switchView(btn.dataset.view));
});

async function fetchProducts() {
  const res = await fetch("/api/products");
  products = await res.json();
  syncCartWithInventory();
  renderProducts();
  renderCart();
  renderSellerInventory();
}

async function fetchOrders() {
  const res = await fetch("/api/orders");
  orders = await res.json();
  orderCountBadge.textContent = orders.length;
  renderOrders();
}

function syncCartWithInventory() {
  cart = cart
    .map((item) => {
      const prod = products.find((p) => p.id === item.productId);
      if (!prod || prod.stock <= 0) return null;
      return {
        ...item,
        name: prod.name,
        price: prod.price,
        image: prod.image,
        quantity: Math.min(item.quantity, prod.stock)
      };
    })
    .filter(Boolean);
}

function renderProducts() {
  productsList.innerHTML = "";
  catalogSummary.textContent = `${products.length} products available`;

  if (products.length === 0) {
    productsList.innerHTML = `<p class="muted">No products available.</p>`;
    return;
  }

  products.forEach((product) => {
    const card = document.createElement("article");
    card.className = "product-card";

    const top = document.createElement("div");

    const img = document.createElement("img");
    img.className = "product-img";
    img.src = product.image || fallbackSvg(product.name);
    img.alt = product.name;
    img.addEventListener("error", () => {
      img.src = fallbackSvg(product.name);
    });

    const metaTop = document.createElement("div");
    metaTop.innerHTML = `
      <span class="category-tag">${escapeHtml(product.category)}</span>
      <h3 class="product-title">${escapeHtml(product.name)}</h3>
      <p class="product-desc">${escapeHtml(product.description)}</p>
    `;

    top.append(img, metaTop);

    const footer = document.createElement("div");
    footer.className = "product-footer";

    const priceInfo = document.createElement("div");
    priceInfo.innerHTML = `
      <div class="price">${formatINR(product.price)}</div>
      <div class="stock">${product.stock > 0 ? `${product.stock} in stock` : "Out of stock"}</div>
    `;

    const addBtn = document.createElement("button");
    addBtn.type = "button";
    addBtn.className = "btn btn-primary btn-sm";
    addBtn.textContent = "Add to Cart";
    addBtn.disabled = product.stock <= 0;
    addBtn.addEventListener("click", () => addToCart(product.id));

    footer.append(priceInfo, addBtn);
    card.append(top, footer);
    productsList.appendChild(card);
  });
}

function addToCart(productId) {
  const product = products.find((p) => p.id === productId);
  if (!product || product.stock <= 0) return;

  const existing = cart.find((item) => item.productId === productId);
  if (existing) {
    if (existing.quantity >= product.stock) {
      showBanner(`Maximum stock (${product.stock}) reached for "${product.name}".`, "error");
      return;
    }
    existing.quantity += 1;
  } else {
    cart.push({
      productId: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      quantity: 1
    });
  }

  renderCart();
  showBanner(`Added "${product.name}" to cart.`, "success");
}

function changeCartQty(productId, delta) {
  const item = cart.find((c) => c.productId === productId);
  const product = products.find((p) => p.id === productId);
  if (!item || !product) return;

  const nextQty = item.quantity + delta;
  if (nextQty <= 0) {
    cart = cart.filter((c) => c.productId !== productId);
  } else if (nextQty <= product.stock) {
    item.quantity = nextQty;
  } else {
    showBanner(`Only ${product.stock} units available for "${product.name}".`, "error");
    return;
  }

  renderCart();
}

function renderCart() {
  cartItemsEl.innerHTML = "";
  const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalAmount = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  cartCountEl.textContent = totalCount;
  cartTotalEl.textContent = formatINR(totalAmount);

  if (cart.length === 0) {
    cartItemsEl.innerHTML = `<p class="muted">Your cart is empty.</p>`;
    return;
  }

  cart.forEach((item) => {
    const row = document.createElement("div");
    row.className = "cart-item";

    const left = document.createElement("div");
    left.className = "cart-item-left";

    const thumb = document.createElement("img");
    thumb.className = "cart-thumb";
    thumb.src = item.image || fallbackSvg(item.name);
    thumb.alt = item.name;
    thumb.addEventListener("error", () => {
      thumb.src = fallbackSvg(item.name);
    });

    const info = document.createElement("div");
    info.innerHTML = `
      <div class="cart-item-title">${escapeHtml(item.name)}</div>
      <div class="cart-item-sub">${formatINR(item.price)} × ${item.quantity} = ${formatINR(item.price * item.quantity)}</div>
    `;

    left.append(thumb, info);

    const controls = document.createElement("div");
    controls.className = "qty-controls";

    const minusBtn = document.createElement("button");
    minusBtn.type = "button";
    minusBtn.className = "qty-btn";
    minusBtn.textContent = "−";
    minusBtn.addEventListener("click", () => changeCartQty(item.productId, -1));

    const qtyText = document.createElement("span");
    qtyText.textContent = item.quantity;

    const plusBtn = document.createElement("button");
    plusBtn.type = "button";
    plusBtn.className = "qty-btn";
    plusBtn.textContent = "+";
    plusBtn.addEventListener("click", () => changeCartQty(item.productId, 1));

    controls.append(minusBtn, qtyText, plusBtn);
    row.append(left, controls);
    cartItemsEl.appendChild(row);
  });
}

checkoutForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  if (cart.length === 0) {
    showBanner("Add at least one item to your cart before paying.", "error");
    return;
  }

  const rawCard = document.getElementById("cardNumber").value.replace(/\D/g, "");
  const expiry = document.getElementById("cardExpiry").value.trim();
  const cvv = document.getElementById("cardCvv").value.trim();

  if (rawCard.length < 12 || rawCard.length > 19) {
    showBanner("Please enter a valid card number.", "error");
    return;
  }

  if (!/^\d{2}\/\d{2}$/.test(expiry)) {
    showBanner("Expiry must follow MM/YY format.", "error");
    return;
  }

  if (cvv.length < 3) {
    showBanner("Please enter a valid CVV.", "error");
    return;
  }

  const payBtn = document.getElementById("payBtn");
  payBtn.disabled = true;
  payBtn.textContent = "Processing Payment...";

  try {
    const res = await fetch("/api/orders", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        customerName: document.getElementById("custName").value.trim(),
        customerEmail: document.getElementById("custEmail").value.trim(),
        paymentMethod: document.getElementById("paymentMethod").value,
        cardLast4: rawCard.slice(-4),
        items: cart
      })
    });

    const data = await res.json();
    if (!res.ok) {
      throw new Error(data.error || "Payment failed.");
    }

    cart = [];
    checkoutForm.reset();
    await fetchProducts();
    await fetchOrders();
    showBanner(`Payment successful! Order ${data.orderId} confirmed (${formatINR(data.totalAmount)}).`, "success");
    switchView("orders");
  } catch (err) {
    showBanner(err.message, "error");
  } finally {
    payBtn.disabled = false;
    payBtn.textContent = "Pay & Place Order";
  }
});

function renderOrders() {
  ordersList.innerHTML = "";

  if (orders.length === 0) {
    ordersList.innerHTML = `<div class="card"><p class="muted">No successful orders yet.</p></div>`;
    return;
  }

  orders.forEach((order) => {
    const card = document.createElement("article");
    card.className = "order-card";

    const itemsHtml = order.items
      .map(
        (i) => `
          <li class="order-item-row">
            <img class="order-thumb" src="${escapeHtml(i.image || fallbackSvg(i.name))}" alt="${escapeHtml(i.name)}" />
            <span>${escapeHtml(i.name)} × ${i.quantity} — <strong>${formatINR(i.lineTotal)}</strong></span>
          </li>
        `
      )
      .join("");

    card.innerHTML = `
      <div class="order-header">
        <div>
          <strong>${escapeHtml(order.orderId)}</strong>
          <span class="muted"> • ${escapeHtml(order.customerName)} (${escapeHtml(order.customerEmail)})</span>
        </div>
        <span class="status-paid">${escapeHtml(order.status)}</span>
      </div>
      <ul class="order-items-list">${itemsHtml}</ul>
      <div class="order-footer">
        <span>Paid via ${escapeHtml(order.paymentMethod)} (•••• ${escapeHtml(order.cardLast4)}) • ${new Date(order.createdAt).toLocaleString()}</span>
        <strong>Total: ${formatINR(order.totalAmount)}</strong>
      </div>
    `;

    ordersList.appendChild(card);
  });
}

function renderSellerInventory() {
  sellerInventoryBody.innerHTML = "";

  products.forEach((product) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>#${product.id}</td>
      <td>
        <div class="inv-prod-cell">
          <img class="inv-thumb" src="${escapeHtml(product.image || fallbackSvg(product.name))}" alt="${escapeHtml(product.name)}" />
          <div>
            <strong>${escapeHtml(product.name)}</strong><br />
            <span class="muted">${escapeHtml(product.category)}</span>
          </div>
        </div>
      </td>
      <td>${formatINR(product.price)}</td>
      <td>${product.stock}</td>
      <td></td>
    `;

    const editBtn = document.createElement("button");
    editBtn.type = "button";
    editBtn.className = "btn btn-secondary btn-sm";
    editBtn.textContent = "Edit";
    editBtn.addEventListener("click", () => startEditProduct(product));

    tr.lastElementChild.appendChild(editBtn);
    sellerInventoryBody.appendChild(tr);
  });
}

function startEditProduct(product) {
  editProductId.value = product.id;
  document.getElementById("prodName").value = product.name;
  document.getElementById("prodCategory").value = product.category;
  document.getElementById("prodPrice").value = product.price;
  document.getElementById("prodStock").value = product.stock;
  document.getElementById("prodImage").value = product.image || "";
  document.getElementById("prodDescription").value = product.description;

  sellerFormTitle.textContent = `Edit Product #${product.id}`;
  document.getElementById("saveProductBtn").textContent = "Update Product";
  cancelEditBtn.classList.remove("hidden");
}

function resetSellerForm() {
  editProductId.value = "";
  sellerProductForm.reset();
  sellerFormTitle.textContent = "Add New Product";
  document.getElementById("saveProductBtn").textContent = "Save Product";
  cancelEditBtn.classList.add("hidden");
}

cancelEditBtn.addEventListener("click", resetSellerForm);

sellerProductForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const id = editProductId.value;
  const payload = {
    name: document.getElementById("prodName").value.trim(),
    category: document.getElementById("prodCategory").value.trim(),
    price: Number(document.getElementById("prodPrice").value),
    stock: Number(document.getElementById("prodStock").value),
    image: document.getElementById("prodImage").value.trim(),
    description: document.getElementById("prodDescription").value.trim()
  };

  const url = id ? `/api/products/${id}` : "/api/products";
  const method = id ? "PUT" : "POST";

  try {
    const res = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });

    const data = await res.json();
    if (!res.ok) {
      throw new Error(data.error || "Could not save product.");
    }

    resetSellerForm();
    await fetchProducts();
    showBanner(
      id ? `Updated product "${data.name}".` : `Added new product "${data.name}".`,
      "success"
    );
  } catch (err) {
    showBanner(err.message, "error");
  }
});

function escapeHtml(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

fetchProducts();
fetchOrders();