(function () {
  const store = window.StudentSmartMarket;
  const themeKey = "ssm-theme";
  const cartKey = "ssm-cart";
  const wishlistKey = "ssm-wishlist";
  if (!store) return;

  const rupee = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 });

  const readState = (key, fallback) => {
    try {
      return JSON.parse(localStorage.getItem(key)) || fallback;
    } catch {
      return fallback;
    }
  };
  const writeState = (key, value) => localStorage.setItem(key, JSON.stringify(value));
  const getCart = () => readState(cartKey, []);
  const getWishlist = () => readState(wishlistKey, []);
  const setCart = (cart) => { writeState(cartKey, cart); syncCounts(); };
  const setWishlist = (wishlist) => writeState(wishlistKey, wishlist);
  const findProduct = (id) => store.products.find((product) => product.id === id);

  function syncCounts() {
    const count = getCart().reduce((sum, item) => sum + item.quantity, 0);
    document.querySelectorAll("[data-cart-count]").forEach((node) => { node.textContent = count; });
  }

  function toast(message) {
    document.querySelector(".toast")?.remove();
    const node = document.createElement("div");
    node.className = "toast";
    node.textContent = message;
    document.body.appendChild(node);
    setTimeout(() => node.remove(), 2200);
  }

  function applyTheme() {
    const saved = localStorage.getItem(themeKey) || "light";
    document.body.classList.toggle("dark-theme", saved === "dark");
  }

  function ratingStars(value) {
    const fullStars = Math.round(value);
    return "&#9733;".repeat(fullStars) + "&#9734;".repeat(5 - fullStars);
  }

  function addToCart(id) {
    const cart = getCart();
    const existing = cart.find((item) => item.id === id);
    if (existing) existing.quantity += 1;
    else cart.push({ id, quantity: 1 });
    setCart(cart);
    toast("Added to cart");
  }

  function toggleWishlist(id) {
    const wishlist = getWishlist();
    const index = wishlist.indexOf(id);
    if (index >= 0) {
      wishlist.splice(index, 1);
      toast("Removed from wishlist");
    } else {
      wishlist.push(id);
      toast("Added to wishlist");
    }
    setWishlist(wishlist);
    renderHome();
    renderProductsPage();
    renderProductDetail();
    renderWishlistPage();
  }

  function updateQuantity(id, delta) {
    const cart = getCart().map((item) => item.id === id ? { ...item, quantity: item.quantity + delta } : item).filter((item) => item.quantity > 0);
    setCart(cart);
    renderCartPage();
    renderCheckoutPage();
  }

  function productCard(product, recommended = false) {
    const saved = getWishlist().includes(product.id);
    const wrapper = document.createElement("article");
    wrapper.className = recommended ? "recommended-card" : "product-card";
    wrapper.innerHTML = `
      <img src="${product.image}" alt="${product.name}" />
      <div class="${recommended ? "recommended-card-body" : "product-card-body"}">
        <div class="product-badges">
          <span class="badge badge-sale">${product.promo}</span>
          <span class="badge badge-budget">${product.badge}</span>
          <span class="badge badge-top">${product.highlight}</span>
        </div>
        <h3>${product.name}</h3>
        <p>${product.description}</p>
        <div class="rating-row"><strong>${product.rating}</strong><span>${ratingStars(product.rating)}</span></div>
        <div class="price-row">
          <div><span class="price">${rupee.format(product.price)}</span> <span class="old-price">${rupee.format(product.oldPrice)}</span></div>
        </div>
        <div class="product-actions">
          <a class="ghost-button" href="product.html?id=${product.id}">View Details</a>
          <button class="primary-button" type="button" data-add-cart="${product.id}">Add to Cart</button>
          <button class="icon-button" type="button" data-wishlist-toggle="${product.id}" aria-label="Toggle wishlist">${saved ? "&#9829;" : "&#9825;"}</button>
        </div>
      </div>
    `;
    return wrapper;
  }

  function renderHome() {
    const categoryGrid = document.querySelector("[data-category-grid]");
    const deals = document.querySelector("[data-student-deals]");
    const recommended = document.querySelector("[data-recommended-grid]");
    const testimonials = document.querySelector("[data-testimonials]");
    if (!categoryGrid || !deals || !recommended || !testimonials) return;

    categoryGrid.innerHTML = "";
    store.categories.forEach((category) => {
      const card = document.createElement("article");
      card.className = "category-card";
      card.innerHTML = `<div class="eyebrow">${category.icon} ${category.name}</div><h3>${category.name}</h3><p>${category.description}</p><a class="text-link" href="products.html?category=${category.id}">Explore category</a>`;
      categoryGrid.appendChild(card);
    });

    deals.innerHTML = "";
    store.products.filter((product) => product.tag === "deal").slice(0, 4).forEach((product) => deals.appendChild(productCard(product)));

    recommended.innerHTML = "";
    store.products.filter((product) => product.tag === "recommended").slice(0, 4).forEach((product) => recommended.appendChild(productCard(product, true)));

    testimonials.innerHTML = "";
    store.testimonials.forEach((item) => {
      const card = document.createElement("article");
      card.className = "testimonial-card";
      card.innerHTML = `<div class="rating-row"><span>${ratingStars(5)}</span><strong>Verified Student</strong></div><h3>${item.title}</h3><p>${item.text}</p><strong>${item.name}</strong>`;
      testimonials.appendChild(card);
    });
  }

  function renderProductsPage() {
    const grid = document.querySelector("[data-products-grid]");
    if (!grid) return;

    const searchInput = document.querySelector("[data-product-search]");
    const categorySelect = document.querySelector("[data-category-filter]");
    const priceSelect = document.querySelector("[data-price-filter]");
    const resultsText = document.querySelector("[data-results-text]");

    if (categorySelect && categorySelect.options.length === 1) {
      store.categories.forEach((category) => {
        const option = document.createElement("option");
        option.value = category.id;
        option.textContent = category.name;
        categorySelect.appendChild(option);
      });
    }

    const params = new URLSearchParams(window.location.search);
    const initialSearch = params.get("search") || "";
    const initialCategory = params.get("category") || "all";
    const initialTag = params.get("tag") || "all";
    if (searchInput) searchInput.value = initialSearch;
    if (categorySelect) categorySelect.value = initialCategory;

    function render() {
      const term = (searchInput?.value || "").toLowerCase().trim();
      const category = categorySelect?.value || "all";
      const priceLimit = priceSelect?.value || "all";
      const filtered = store.products.filter((product) => {
        const matchesSearch = [product.name, product.description, product.category].join(" ").toLowerCase().includes(term);
        const matchesCategory = category === "all" || product.category === category;
        const matchesPrice = priceLimit === "all" || product.price <= Number(priceLimit);
        const matchesTag = initialTag === "all" || product.tag === initialTag;
        return matchesSearch && matchesCategory && matchesPrice && matchesTag;
      });

      grid.innerHTML = "";
      filtered.forEach((product) => grid.appendChild(productCard(product)));
      if (!filtered.length) grid.innerHTML = `<div class="empty-state">No matching products found. Try changing your filters.</div>`;
      if (resultsText) resultsText.textContent = `${filtered.length} products found`;
    }

    [searchInput, categorySelect, priceSelect].forEach((control) => {
      if (!control || control.dataset.bound === "true") return;
      control.dataset.bound = "true";
      control.addEventListener("input", render);
      control.addEventListener("change", render);
    });
    render();
  }

  function renderProductDetail() {
    const container = document.querySelector("[data-product-detail]");
    if (!container) return;
    const params = new URLSearchParams(window.location.search);
    const product = findProduct(params.get("id")) || store.products[0];
    const saved = getWishlist().includes(product.id);
    const categoryName = store.categories.find((item) => item.id === product.category)?.name || "Product";

    container.innerHTML = `
      <section class="detail-grid">
        <div class="detail-media"><img src="${product.image}" alt="${product.name}" /></div>
        <div class="detail-copy">
          <span class="eyebrow">${categoryName}</span>
          <div class="product-badges">
            <span class="badge badge-sale">${product.promo}</span>
            <span class="badge badge-budget">${product.badge}</span>
            <span class="badge badge-top">${product.highlight}</span>
          </div>
          <h1>${product.name}</h1>
          <div class="rating-row"><strong>${product.rating}</strong><span>${ratingStars(product.rating)}</span><span>${product.reviews.length + 16} reviews</span></div>
          <p>${product.description}</p>
          <div class="price-row"><div><span class="price">${rupee.format(product.price)}</span> <span class="old-price">${rupee.format(product.oldPrice)}</span></div></div>
          <div class="product-badges">${product.features.map((feature) => `<span class="badge badge-budget">${feature}</span>`).join("")}</div>
          <div class="hero-actions">
            <button class="primary-button" type="button" data-add-cart="${product.id}">Add to Cart</button>
            <button class="secondary-button" type="button" data-wishlist-toggle="${product.id}">${saved ? "Remove from Wishlist" : "Add to Wishlist"}</button>
          </div>
        </div>
      </section>
      <section class="section">
        <div class="section-heading"><div><span class="eyebrow">Ratings & reviews</span><h2>What students are saying</h2></div></div>
        <div class="review-grid">
          ${product.reviews.map((review) => `<article class="review-card"><div class="rating-row"><strong>${review.name}</strong><span>${ratingStars(review.rating)}</span></div><p>${review.text}</p></article>`).join("")}
        </div>
      </section>
    `;
  }

  function cartDetails() {
    return getCart().map((item) => {
      const product = findProduct(item.id);
      return product ? { ...product, quantity: item.quantity } : null;
    }).filter(Boolean);
  }

  function renderCartPage() {
    const cartNode = document.querySelector("[data-cart-items]");
    const summaryNode = document.querySelector("[data-cart-summary]");
    if (!cartNode || !summaryNode) return;
    const items = cartDetails();

    if (!items.length) {
      cartNode.innerHTML = `<div class="empty-state">Your cart is empty. Add some student essentials to continue.</div>`;
      summaryNode.innerHTML = `<span class="eyebrow">Summary</span><h2>Nothing to checkout yet</h2><p>Add products from the catalog to see your total here.</p><a class="primary-button full-width" href="products.html">Browse Products</a>`;
      return;
    }

    cartNode.innerHTML = "";
    items.forEach((item) => {
      const card = document.createElement("article");
      card.className = "cart-item";
      card.innerHTML = `
        <img src="${item.image}" alt="${item.name}" />
        <div>
          <div class="product-badges"><span class="badge badge-budget">${item.badge}</span><span class="badge badge-top">${item.highlight}</span></div>
          <h3>${item.name}</h3>
          <p>${item.description}</p>
          <div class="qty-control">
            <button type="button" data-qty="${item.id}" data-delta="-1">-</button>
            <span>${item.quantity}</span>
            <button type="button" data-qty="${item.id}" data-delta="1">+</button>
          </div>
        </div>
        <strong>${rupee.format(item.price * item.quantity)}</strong>
      `;
      cartNode.appendChild(card);
    });

    const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const delivery = subtotal > 999 ? 0 : 79;
    const discount = Math.round(subtotal * 0.1);
    summaryNode.innerHTML = `
      <span class="eyebrow">Order summary</span>
      <h2>${items.length} items selected</h2>
      <div class="summary-line"><span>Subtotal</span><strong>${rupee.format(subtotal)}</strong></div>
      <div class="summary-line"><span>Delivery</span><strong>${delivery ? rupee.format(delivery) : "Free"}</strong></div>
      <div class="summary-line"><span>Student discount</span><strong>- ${rupee.format(discount)}</strong></div>
      <div class="summary-line total"><span>Total</span><strong>${rupee.format(subtotal + delivery - discount)}</strong></div>
      <a class="primary-button full-width" href="checkout.html">Proceed to Checkout</a>
    `;
  }

  function renderCheckoutPage() {
    const node = document.querySelector("[data-checkout-summary]");
    if (!node) return;
    const items = cartDetails();
    const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
    node.innerHTML = `
      <span class="eyebrow">Order summary</span>
      <h2>${items.length ? "Ready to place your demo order" : "Your cart is empty"}</h2>
      ${items.length ? items.map((item) => `<div class="summary-line"><span>${item.name} x${item.quantity}</span><strong>${rupee.format(item.price * item.quantity)}</strong></div>`).join("") : "<p>Add items to your cart before checkout.</p>"}
      <div class="summary-line total"><span>Total</span><strong>${rupee.format(subtotal)}</strong></div>
    `;
  }

  function renderWishlistPage() {
    const node = document.querySelector("[data-wishlist-grid]");
    if (!node) return;
    const items = getWishlist().map(findProduct).filter(Boolean);
    node.innerHTML = "";
    if (!items.length) {
      node.innerHTML = `<div class="empty-state">Your wishlist is empty. Save products you want to revisit later.</div>`;
      return;
    }
    items.forEach((product) => node.appendChild(productCard(product)));
  }

  function bindEvents() {
    const checkoutForm = document.querySelector("[data-checkout-form]");
    const paymentRadios = document.querySelectorAll('input[name="payment"]');
    const upiBox = document.querySelector("[data-upi-box]");
    const cardFields = document.querySelector("[data-card-fields]");

    function syncPaymentMethod() {
      const selected = document.querySelector('input[name="payment"]:checked')?.value;
      if (upiBox) upiBox.style.display = selected === "UPI QR" ? "block" : "none";
      if (cardFields) cardFields.style.display = selected === "Credit Card" ? "grid" : "none";
    }

    document.querySelectorAll("[data-theme-toggle]").forEach((button) => {
      if (button.dataset.bound === "true") return;
      button.dataset.bound = "true";
      button.addEventListener("click", () => {
        const next = document.body.classList.contains("dark-theme") ? "light" : "dark";
        localStorage.setItem(themeKey, next);
        applyTheme();
        toast(`Switched to ${next} mode`);
      });
    });

    document.addEventListener("click", (event) => {
      const addCartButton = event.target.closest("[data-add-cart]");
      const wishlistButton = event.target.closest("[data-wishlist-toggle]");
      const qtyButton = event.target.closest("[data-qty]");
      if (addCartButton) addToCart(addCartButton.dataset.addCart);
      if (wishlistButton) toggleWishlist(wishlistButton.dataset.wishlistToggle);
      if (qtyButton) updateQuantity(qtyButton.dataset.qty, Number(qtyButton.dataset.delta));
    });

    paymentRadios.forEach((radio) => radio.addEventListener("change", syncPaymentMethod));
    syncPaymentMethod();

    checkoutForm?.addEventListener("submit", (event) => {
      event.preventDefault();
      toast("Demo order placed successfully");
      setCart([]);
      setTimeout(() => { window.location.href = "index.html"; }, 800);
    });

    document.querySelectorAll("form").forEach((form) => {
      if (form.dataset.bound === "true" || form === checkoutForm) return;
      form.dataset.bound = "true";
      form.addEventListener("submit", (event) => {
        event.preventDefault();
        toast("Demo form submitted");
      });
    });
  }

  applyTheme();
  syncCounts();
  renderHome();
  renderProductsPage();
  renderProductDetail();
  renderCartPage();
  renderCheckoutPage();
  renderWishlistPage();
  bindEvents();
})();
