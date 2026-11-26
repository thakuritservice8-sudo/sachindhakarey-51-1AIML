const productForm = document.getElementById("productForm");
const nameInput = document.getElementById("nameInput");
const priceInput = document.getElementById("priceInput");
const ratingInput = document.getElementById("ratingInput");
const submitBtn = document.getElementById("submitBtn");
const feedbackMsg = document.getElementById("feedbackMsg");
const productGrid = document.getElementById("productGrid");
const productCount = document.getElementById("productCount");

function setFeedback(message, type) {
  feedbackMsg.textContent = message;
  feedbackMsg.className = `feedback ${type || ""}`;
}

function renderProducts(products) {
  productGrid.innerHTML = "";
  productCount.textContent = `${products.length} ${products.length === 1 ? "item" : "items"}`;

  if (products.length === 0) {
    const emptyMsg = document.createElement("p");
    emptyMsg.textContent = "No products available yet.";
    productGrid.appendChild(emptyMsg);
    return;
  }

  products.forEach((product) => {
    const card = document.createElement("article");
    card.className = "product-card";

    const idEl = document.createElement("span");
    idEl.className = "product-id";
    idEl.textContent = `ID #${product.id}`;

    const nameEl = document.createElement("h3");
    nameEl.className = "product-name";
    nameEl.textContent = product.name;

    const metaEl = document.createElement("div");
    metaEl.className = "product-meta";

    const priceEl = document.createElement("span");
    priceEl.className = "product-price";
    priceEl.textContent = `₹${Number(product.price).toLocaleString("en-IN")}`;

    const ratingEl = document.createElement("span");
    ratingEl.className = "product-rating";
    ratingEl.textContent = `★ ${Number(product.rating).toFixed(1)} / 5`;

    metaEl.append(priceEl, ratingEl);
    card.append(idEl, nameEl, metaEl);
    productGrid.appendChild(card);
  });
}

async function fetchAndRenderProducts() {
  try {
    const response = await fetch("/api/products");
    if (!response.ok) {
      throw new Error("Failed to load products.");
    }
    const products = await response.json();
    renderProducts(products);
  } catch (err) {
    setFeedback(err.message, "error");
  }
}

productForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  setFeedback("", "");

  const payload = {
    name: nameInput.value.trim(),
    price: Number(priceInput.value),
    rating: Number(ratingInput.value)
  };

  submitBtn.disabled = true;

  try {
    const response = await fetch("/api/products", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "Could not add product.");
    }

    productForm.reset();
    setFeedback(`Added "${data.name}" (ID #${data.id}).`, "success");
    await fetchAndRenderProducts();
  } catch (err) {
    setFeedback(err.message, "error");
  } finally {
    submitBtn.disabled = false;
  }
});

fetchAndRenderProducts();