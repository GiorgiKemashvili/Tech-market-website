// =======================================
// 🌍 Currency Conversion System
// =======================================

// Conversion rates (base currency: GEL)
const CURRENCY_RATES = {
  'GEL': { rate: 1, symbol: 'ლ' },
  'EUR': { rate: 0.0029, symbol: '€' },
  'USD': { rate: 0.0037, symbol: '$' },
  'GBP': { rate: 0.0029, symbol: '£' }
};

const CURRENCY_CODES = {
  'Georgia': 'GEL',
  'Germany': 'EUR',
  'USA': 'USD',
  'UK': 'GBP'
};

// Get current currency from localStorage, default to GEL
function getCurrentCurrency() {
  return localStorage.getItem('selectedCurrency') || 'GEL';
}

// Convert price from GEL to target currency
function convertPrice(priceInGEL, targetCurrency = null) {
  const currency = targetCurrency || getCurrentCurrency();
  const rate = CURRENCY_RATES[currency]?.rate || 1;
  return (parseFloat(priceInGEL) * rate).toFixed(2);
}

// Get currency symbol
function getCurrencySymbol(currency = null) {
  const curr = currency || getCurrentCurrency();
  return CURRENCY_RATES[curr]?.symbol || '$';
}

// Update all prices on index.html based on current currency
function updateIndexPrices() {
  const currentCurrency = getCurrentCurrency();
  const currencySymbol = getCurrencySymbol(currentCurrency);
  
  // Find all elements with data-price attribute
  const priceElements = document.querySelectorAll('[data-price]');
  priceElements.forEach((element) => {
    const originalPrice = parseFloat(element.dataset.price);
    const convertedPrice = convertPrice(originalPrice, currentCurrency);
    element.textContent = `${currencySymbol}${convertedPrice}`;
  });
}

function updateCountry(country, currency) {
  const countryBtn = document.getElementById("country-btn");
  if (countryBtn) {
    countryBtn.innerHTML = `<strong>${country} (${currency})</strong>`;
  }
  
  // Save currency code to localStorage
  const currencyCode = CURRENCY_CODES[country];
  if (currencyCode) {
    localStorage.setItem('selectedCurrency', currencyCode);
  }
  
  // Re-render products on products.html if present
  const productList = document.getElementById("product-list");
  if (productList && window.currentProducts) {
    renderProducts(productList, window.currentProducts);
  }
  
  // Update prices on index.html if present
  updateIndexPrices();
}

// Initialize currency from localStorage on page load
function initializeCurrency() {
  const savedCurrency = getCurrentCurrency();
  const currencyButton = document.getElementById('country-btn');
  
  if (currencyButton && savedCurrency !== 'GEL') {
    // Find the country name for the saved currency
    for (const [country, code] of Object.entries(CURRENCY_CODES)) {
      if (code === savedCurrency) {
        const currencyDisplay = CURRENCY_RATES[code].symbol;
        currencyButton.innerHTML = `<strong>${country} (${savedCurrency} ${currencyDisplay})</strong>`;
        break;
      }
    }
  }
  
  // Update prices on index.html if present
  updateIndexPrices();
}

// =======================================
// 🌍 ქვეყნის & ვალუტის არჩევა
// =======================================

// Initialize currency on page load (all pages)
document.addEventListener("DOMContentLoaded", () => {
  initializeCurrency();
});

// 🎧 HERO კარუსელის გადაფურცვლა (მხოლოდ ინდექსი)
// =======================================
document.addEventListener("DOMContentLoaded", () => {
  const carousel = document.querySelector("#heroCarousel");
  if (!carousel || !window.bootstrap) return;

  let startX = 0;

  carousel.addEventListener("mousedown", (e) => {
    startX = e.clientX;
  });

  carousel.addEventListener("mouseup", (e) => {
    const endX = e.clientX;
    const diff = startX - endX;
    const bsCarousel = bootstrap.Carousel.getInstance(carousel);

    if (!bsCarousel) return;

    if (diff > 50) {
      bsCarousel.next();
    } else if (diff < -50) {
      bsCarousel.prev();
    }
  });
});

// =======================================
// 🖼 FEATURED COLLECTION CAROUSEL (INDEX)
// =======================================
document.addEventListener("DOMContentLoaded", () => {
  const toggleBtn = document.getElementById("toggleCollection");
  const bsCarouselElement = document.querySelector("#collectionCarousel");
  const customCarousel = document.querySelector(".featured-carousel");

  if (!toggleBtn || !bsCarouselElement || !customCarousel || !window.bootstrap)
    return;

  const bsCarousel = new bootstrap.Carousel(bsCarouselElement);
  let showingFirst = true;
  let isDragging = false;
  let startX = 0;

  toggleBtn.addEventListener("click", (e) => {
    e.preventDefault();

    if (showingFirst) {
      bsCarousel.next();
      customCarousel.style.transform = "translateX(-100%)";
      toggleBtn.textContent = "Back";
    } else {
      bsCarousel.prev();
      customCarousel.style.transform = "translateX(0)";
      toggleBtn.textContent = "View all Sales";
    }

    showingFirst = !showingFirst;
  });

  // Mouse drag on BS carousel
  bsCarouselElement.addEventListener("mousedown", (e) => {
    isDragging = true;
    startX = e.pageX;
  });

  bsCarouselElement.addEventListener("mousemove", (e) => {
    if (!isDragging) return;
    if (e.pageX < startX - 50) {
      bsCarousel.next();
      isDragging = false;
    } else if (e.pageX > startX + 50) {
      bsCarousel.prev();
      isDragging = false;
    }
  });

  bsCarouselElement.addEventListener("mouseup", () => (isDragging = false));
  bsCarouselElement.addEventListener("mouseleave", () => (isDragging = false));

  // Mouse drag on custom carousel
  customCarousel.addEventListener("mousedown", (e) => {
    isDragging = true;
    startX = e.pageX;
  });

  customCarousel.addEventListener("mousemove", (e) => {
    if (!isDragging) return;
    const diff = e.pageX - startX;

    if (diff < -50 && showingFirst) {
      customCarousel.style.transform = "translateX(-100%)";
      bsCarousel.next();
      toggleBtn.textContent = "Back";
      showingFirst = false;
      isDragging = false;
    } else if (diff > 50 && !showingFirst) {
      customCarousel.style.transform = "translateX(0)";
      bsCarousel.prev();
      toggleBtn.textContent = "View all Sales";
      showingFirst = true;
      isDragging = false;
    }
  });

  customCarousel.addEventListener("mouseup", () => (isDragging = false));
  customCarousel.addEventListener("mouseleave", () => (isDragging = false));
});

// =======================================
// ⏮/⏭ FEATURED SLIDER BUTTONS (INDEX)
// =======================================
document.addEventListener("DOMContentLoaded", () => {
  const prevButton = document.querySelector(".prev");
  const nextButton = document.querySelector(".next");
  const slider = document.querySelector(".featured-carousel");
  const slides = document.querySelectorAll(".featured-slide");

  if (!prevButton || !nextButton || !slider || slides.length === 0) return;

  let currentSlide = 0;
  const totalSlides = slides.length;

  function updateSliderPosition() {
    const slideWidth = slides[0].offsetWidth;
    slider.style.transform = `translateX(-${currentSlide * slideWidth}px)`;
  }

  function goToNextSlide() {
    currentSlide = (currentSlide + 1) % totalSlides;
    updateSliderPosition();
  }

  function goToPrevSlide() {
    currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
    updateSliderPosition();
  }

  nextButton.addEventListener("click", goToNextSlide);
  prevButton.addEventListener("click", goToPrevSlide);
});

// =======================================
// 🏷 BRAND SELECTOR (INDEX)
// =======================================
document.addEventListener("DOMContentLoaded", () => {
  const mainContainer = document.getElementById("main-brands");
  const allBrandBoxes = document.querySelectorAll("#all-brands .brand-select");

  if (!mainContainer || allBrandBoxes.length === 0) return;

  allBrandBoxes.forEach((box) => {
    box.addEventListener("click", () => {
      const img = box.querySelector("img");
      if (!img) return;

      const imgSrc = img.src;
      const alreadyExists = Array.from(
        mainContainer.querySelectorAll("img")
      ).some((i) => i.src === imgSrc);

      if (!alreadyExists) {
        const newBox = box.cloneNode(true);
        newBox.classList.remove("brand-select");
        mainContainer.appendChild(newBox);
      }
    });
  });
});

// =======================================
// 🖼 PRODUCT THUMBNAILS + COLOR SWATCHES
// =======================================
function activateThumbnailClicks() {
  document.querySelectorAll(".product-thumbs img").forEach((thumb) => {
    thumb.addEventListener("click", function () {
      const mainImage = document.getElementById("main-image");
      if (mainImage) {
        mainImage.src = this.src;
      }

      document
        .querySelectorAll(".product-thumbs img")
        .forEach((img) => img.classList.remove("active"));
      this.classList.add("active");
    });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  // Run once for existing thumbs
  activateThumbnailClicks();

  // Color swatches -> change images
  document.querySelectorAll(".color-swatch").forEach((swatch) => {
    swatch.addEventListener("click", function () {
      document
        .querySelectorAll(".color-swatch")
        .forEach((s) => s.classList.remove("active"));
      this.classList.add("active");

      const mainImageSrc = this.getAttribute("data-main");
      const thumbImageSrcs = this.getAttribute("data-thumbs");
      const mainImage = document.getElementById("main-image");

      if (mainImage && mainImageSrc) {
        mainImage.src = mainImageSrc;
      }

      const thumbsContainer = document.querySelector(".product-thumbs");
      if (thumbsContainer && thumbImageSrcs) {
        const newThumbs = thumbImageSrcs.split(",");
        thumbsContainer.innerHTML = "";

        newThumbs.forEach((src, index) => {
          const img = document.createElement("img");
          img.src = src.trim();
          img.alt = "thumb";
          if (index === 0) img.classList.add("active");
          thumbsContainer.appendChild(img);
        });

        activateThumbnailClicks();
      }
    });
  });
});

// =======================================
// ➕/➖ QUANTITY (PRODUCT PAGE)
// =======================================
function updateQty(change) {
  const qtyInput = document.getElementById("quantity");
  if (!qtyInput) return;

  let qty = parseInt(qtyInput.value || "1", 10);
  qty += change;
  if (qty < 1) qty = 1;
  qtyInput.value = qty;
}

// =======================================
// 🔍 IMAGE ZOOM (PRODUCT PAGE)
// =======================================
document.addEventListener("DOMContentLoaded", () => {
  const container = document.querySelector(".zoom-container");
  if (!container) return;

  const image = container.querySelector(".zoom-image");
  if (!image) return;

  container.addEventListener("mousemove", (e) => {
    const rect = container.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const xPercent = (x / container.offsetWidth) * 100;
    const yPercent = (y / container.offsetHeight) * 100;

    image.style.transformOrigin = `${xPercent}% ${yPercent}%`;
    image.style.transform = "scale(2)";
  });

  container.addEventListener("mouseleave", () => {
    image.style.transformOrigin = "center center";
    image.style.transform = "scale(1)";
  });
});

// =======================================
// 🔍 SEARCH BAR (DESKTOP + MOBILE)
// =======================================
document.addEventListener("DOMContentLoaded", () => {
  const searchInput = document.getElementById("searchInput");
  const searchButton = document.getElementById("searchButton");
  const mobileSearchInput = document.getElementById("searchInputMobile");
  const mobileSearchButton = document.getElementById("searchButtonMobile");

  function bindSearch(input, button) {
    if (!input || !button) return;
    button.addEventListener("click", () => {
      const query = input.value.trim();
      if (query) {
        window.location.href = `products.html?search=${encodeURIComponent(
          query
        )}`;
      }
    });

    input.addEventListener("keypress", (e) => {
      if (e.key === "Enter") button.click();
    });
  }

  bindSearch(searchInput, searchButton);
  bindSearch(mobileSearchInput, mobileSearchButton);
});

// =======================================
// API base (local Node server vs GitHub Pages)
// =======================================
function getApiBase() {
  if (window.API_BASE) {
    return String(window.API_BASE).replace(/\/$/, "");
  }
  const host = window.location.hostname;
  if (host === "localhost" || host === "127.0.0.1") {
    if (window.location.port === "3000") {
      return window.location.origin;
    }
    return "http://localhost:3000";
  }
  if (host.endsWith("github.io")) {
    return "";
  }
  return window.location.origin;
}

function isGitHubPages() {
  return window.location.hostname.endsWith("github.io");
}

function showProductsMessage(productList, title, detail) {
  productList.innerHTML = `
    <div class="text-center mt-5 col-12">
      <h4 class="text-danger fw-bold">${title}</h4>
      <p class="text-muted">${detail}</p>
    </div>
  `;
  if (window.I18N) window.I18N.translateSubtree(productList);
}

function filterProducts(products, category = "", search = "") {
  let list = Array.isArray(products) ? products : [];

  if (category) {
    const cat = category.toLowerCase();
    list = list.filter(
      (p) => p.category && String(p.category).toLowerCase() === cat
    );
  }

  if (search) {
    const s = search.toLowerCase();
    list = list.filter((p) => {
      const name = p.name ? String(p.name).toLowerCase() : "";
      const cat = p.category ? String(p.category).toLowerCase() : "";
      return (
        name.includes(s) ||
        cat.includes(s) ||
        (s === "tv" && cat === "tvs") ||
        (s === "tvs" && cat === "tvs") ||
        (s === "speaker" && cat === "speakers") ||
        (s === "speakers" && cat === "speakers") ||
        (s === "headphone" && cat === "headphones") ||
        (s === "headphones" && cat === "headphones")
      );
    });
  }

  return list;
}

function renderProducts(productList, products) {
  productList.innerHTML = "";

  if (products.length === 0) {
    productList.innerHTML = `
      <div class="text-center mt-5">
        <h4 class="text-danger fw-bold">პროდუქტი ვერ მოიძებნა</h4>
        <p class="text-muted">სცადეთ სხვა ძიება ან კატეგორია.</p>
      </div>
    `;
    if (window.I18N) window.I18N.translateSubtree(productList);
    return;
  }

  // Store current products for currency re-rendering
  window.currentProducts = products;
  
  const currentCurrency = getCurrentCurrency();
  const currencySymbol = getCurrencySymbol(currentCurrency);

  products.forEach((product) => {
    const card = document.createElement("div");
    card.className = "card m-2";
    card.style.width = "18rem";
    
    // Convert price based on current currency
    const convertedPrice = convertPrice(product.price, currentCurrency);

    card.innerHTML = `
      <img src="${product.image}" class="card-img-top" alt="${product.name}">
      <div class="card-body text-center">
        <h5 class="card-title">${product.name}</h5>
        <p class="card-text">${currencySymbol}${convertedPrice}</p>
        <button class="btn btn-info purchase-btn text-white">კალათაში დამატება</button>
      </div>
    `;

    productList.appendChild(card);
  });

  if (window.I18N) window.I18N.translateSubtree(productList);
}

async function loadProductsFromApi(apiBase, category, search) {
  const params = new URLSearchParams();
  if (category) params.set("category", category);
  if (search) params.set("q", search);

  const url = `${apiBase}/api/products${params.toString() ? `?${params}` : ""}`;
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`API error: ${response.status}`);
  }

  const contentType = response.headers.get("content-type") || "";
  if (!contentType.includes("application/json")) {
    throw new Error("Server did not return JSON (is the API running?)");
  }

  const products = await response.json();
  return Array.isArray(products) ? products : [];
}

function getRepoBaseUrl() {
  const { origin, pathname } = window.location;
  const dir = pathname.replace(/\/[^/]*$/, "/");
  return origin + dir;
}

function getStaticProductsUrls() {
  const base = getRepoBaseUrl();
  return [
    base + "data/products.json",
    new URL("data/products.json", window.location.href).href,
  ];
}

async function loadProductsFromStatic(category, search) {
  if (Array.isArray(window.PRODUCTS_CATALOG) && window.PRODUCTS_CATALOG.length) {
    return filterProducts(window.PRODUCTS_CATALOG, category, search);
  }

  let lastError;
  for (const url of getStaticProductsUrls()) {
    try {
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error(`HTTP ${response.status} for ${url}`);
      }
      const products = await response.json();
      if (!Array.isArray(products)) {
        throw new Error("Invalid products data");
      }
      return filterProducts(products, category, search);
    } catch (err) {
      lastError = err;
    }
  }

  throw lastError || new Error("Could not load products");
}

// =======================================
// 🛒პროდუქტების ჩატვირთვა (გამოიყენება ღილაკების + ძიების მიერ)
// =======================================
async function loadProducts(category = "", search = "") {
  const productList = document.getElementById("product-list");
  if (!productList) return;

  const apiBase = getApiBase();

  try {
    let products;

    if (apiBase) {
      products = await loadProductsFromApi(apiBase, category, search);
    } else if (isGitHubPages()) {
      products = await loadProductsFromStatic(category, search);
    } else {
      showProductsMessage(
        productList,
        "პროდუქტები აქ ხელმისაწვდომი არ არის",
        "გაუშვით npm start ან გახსენით GitHub Pages საიტი."
      );
      return;
    }

    renderProducts(productList, products);
  } catch (err) {
    console.error("Error loading products:", err);
    showProductsMessage(
      productList,
      "პროდუქტების ჩატვირთვა ვერ მოხერხდა",
      apiBase
        ? "შეამოწმეთ API და ბაზა ჩართულია თუ არა."
        : "გაუშვით: npm run export-products (XAMPP-ით), შემდეგ commit და push data/products.json."
    );
  }
}

// When on products.html, auto-load using URL params
document.addEventListener("DOMContentLoaded", () => {
  // Initialize currency from saved preference
  initializeCurrency();
  
  const productList = document.getElementById("product-list");
  if (!productList) return; // not on products page

  const params = new URLSearchParams(window.location.search);
  const search = params.get("search") || "";
  const category = params.get("category") || "";

  loadProducts(category, search);
});

// =======================================
// ✉ წერილის გამოწერა (INDEX)
// =======================================
document.addEventListener("DOMContentLoaded", () => {
  const subscribeBtn = document.querySelector(".subscribe-btn");
  const subscribeStatus = document.getElementById("subscribe-status");

  if (!subscribeBtn || !subscribeStatus) return;

  // მიიღე მომხმარებლის სახელი ადგილობრივი საცავიდან
  const username = localStorage.getItem("username");

  // უნიკალური გასაღების შექმა მომხმარებლისთვის
  const userKey = username ? `newsletter_${username}` : "newsletter_guest";

  // შეინახე ბმული ღილაკის თავდაპირველი ტექსტი
  const defaultSubscribeText = subscribeBtn.dataset.defaultText || subscribeBtn.innerHTML;
  subscribeBtn.dataset.defaultText = defaultSubscribeText;

  // ჩატვირთე სტატუსი ადგილობრივი საცავიდან
  const isSubscribed = localStorage.getItem(userKey) === "true";
  if (isSubscribed) {
    subscribeBtn.disabled = true;
    subscribeBtn.innerHTML = "Joined ✅";
    subscribeStatus.style.display = "inline";
  } else {
    subscribeBtn.disabled = false;
    subscribeBtn.innerHTML = defaultSubscribeText;
    subscribeStatus.style.display = "none";
  }

  // დაწკაპუნების დამუშავება
  subscribeBtn.addEventListener("click", () => {
    subscribeBtn.disabled = true;
    subscribeBtn.innerHTML = "Joined ✅";
    subscribeStatus.style.display = "inline";

    localStorage.setItem(userKey, "true");
  });
});


// =======================================
// 🔐 LOGIN / SIGNUP MODAL + ACCOUNT POPUP
// =======================================
document.addEventListener("DOMContentLoaded", () => {
  const modal = document.getElementById("loginModal");
  const loginBtn = document.getElementById("loginBtn");
  const closeModal = document.getElementById("closeModal");
  const accountLink = document.querySelector(".my-account");
  const accountPopup = document.getElementById("accountPopup");
  const displayUsername = document.getElementById("displayUsername");

  if (!modal || !loginBtn || !closeModal) return;

  // Open modal
  loginBtn.addEventListener("click", () => {
    modal.style.display = "block";
  });

  // Close modal
  closeModal.addEventListener("click", () => {
    modal.style.display = "none";
  });

  window.addEventListener("click", (e) => {
    if (e.target === modal) modal.style.display = "none";
  });

  // Signup
  const signupForm = document.getElementById("signupForm");
  if (signupForm) {
    signupForm.addEventListener("submit", async (e) => {
      e.preventDefault();

      const username = document.getElementById("signupUsername").value;
      const email = document.getElementById("signupEmail").value;
      const password = document.getElementById("signupPassword").value;

      const res = await fetch("http://localhost:3000/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, email, password }),
      });

      const data = await res.json();
      alert(data.message);

      if (data.success) {
        modal.style.display = "none";
        localStorage.setItem("username", username);
        if (displayUsername) displayUsername.textContent = username;
      }
    });
  }

  // Login
  const loginForm = document.getElementById("loginForm");
  if (loginForm) {
    loginForm.addEventListener("submit", async (e) => {
      e.preventDefault();

      const email = document.getElementById("loginEmail").value;
      const password = document.getElementById("loginPassword").value;

      const res = await fetch("http://localhost:3000/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();
      alert(data.message);

      if (data.success) {
        modal.style.display = "none";
        localStorage.setItem("username", data.username);
        if (displayUsername) displayUsername.textContent = data.username;
      }
    });
  }

  // Account popup
  if (accountLink && accountPopup && displayUsername) {
    accountLink.addEventListener("click", (e) => {
      e.preventDefault();
      const username = localStorage.getItem("username");

      if (username) {
        displayUsername.textContent = username;
        accountPopup.style.display =
          accountPopup.style.display === "block" ? "none" : "block";
      } else {
        alert("Please login first!");
      }
    });

    const saved = localStorage.getItem("username");
    if (saved) displayUsername.textContent = saved;
  }
});

// =======================================
// 🛒 CART COUNTER + CLEAR BUTTON
// =======================================
let cartItems = 0;

document.addEventListener("DOMContentLoaded", () => {
  const cartCount = document.getElementById("cart-count");
  const clearBtn = document.getElementById("clear-cart");

  cartItems = parseInt(localStorage.getItem("cartItems") || "0", 10);

  if (cartCount) {
    cartCount.textContent = cartItems;
  }

  if (clearBtn) {
    clearBtn.style.display = cartItems > 0 ? "inline-block" : "none";
  }

  // Global click handler for all .purchase-btn
  document.addEventListener("click", (e) => {
    const btn =
      e.target.classList.contains("purchase-btn") ?
        e.target :
        e.target.closest(".purchase-btn");

    if (!btn || !cartCount) return;

    cartItems++;
    cartCount.textContent = cartItems;
    localStorage.setItem("cartItems", String(cartItems));

    if (clearBtn) {
      clearBtn.style.display = "inline-block";
    }
  });

  if (clearBtn && cartCount) {
    clearBtn.addEventListener("click", () => {
      cartItems = 0;
      localStorage.setItem("cartItems", "0");
      cartCount.textContent = "0";
      clearBtn.style.display = "none";

      clearBtn.innerHTML = "Cleared ✓";
      setTimeout(() => {
        clearBtn.innerHTML = "Clear";
      }, 1000);
    });
  }
});

// =======================================
// 🌐 NAVBAR FADE & SMOOTH SCROLL (INDEX)
// =======================================
document.addEventListener("DOMContentLoaded", () => {
  const navMenu = document.getElementById("navMenu");
  const toggler = document.querySelector(".navbar-toggler");

  if (!navMenu || !toggler || !window.bootstrap) return;

  navMenu.classList.add("fade-enabled");
  const bsCollapse = new bootstrap.Collapse(navMenu, { toggle: false });

  toggler.addEventListener("click", () => {
    if (navMenu.classList.contains("show")) {
      navMenu.classList.add("is-fading");
      const onEnd = (ev) => {
        if (ev.propertyName !== "opacity") return;
        navMenu.removeEventListener("transitionend", onEnd);
        navMenu.classList.remove("is-fading");
        bsCollapse.hide();
      };
      navMenu.addEventListener("transitionend", onEnd);
    } else {
      bsCollapse.show();
    }
  });
});

document.addEventListener("DOMContentLoaded", () => {
  const navLinks = document.querySelectorAll(
    '.navbar-nav .nav-link[href^="#"]'
  );
  const navbarCollapse = document.querySelector(".navbar-collapse");
  const offset = 100;

  if (!navLinks.length || !navbarCollapse || !window.bootstrap) return;

  navLinks.forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const targetId = link.getAttribute("href").substring(1);
      const target = document.getElementById(targetId);

      if (target) {
        const topPos =
          target.getBoundingClientRect().top +
          window.pageYOffset -
          offset;
        window.scrollTo({ top: topPos, behavior: "smooth" });
      }

      if (navbarCollapse.classList.contains("show")) {
        const bsCollapse = new bootstrap.Collapse(navbarCollapse, {
          toggle: false,
        });
        bsCollapse.hide();
      }
    });
  });
});

// =======================================
// ℹ მეტის წაკითხვა / დახურვა (ჩვენს შესახებ)
// =======================================
document.addEventListener("DOMContentLoaded", () => {
  const readMoreBtn = document.getElementById("readMoreBtn");
  const closeMoreBtn = document.getElementById("closeMore");
  const moreInfo = document.getElementById("moreInfo");

  if (!readMoreBtn || !closeMoreBtn || !moreInfo) return;

  readMoreBtn.addEventListener("click", () => {
    moreInfo.classList.add("show");
    readMoreBtn.style.display = "inline-block";
  });

  closeMoreBtn.addEventListener("click", () => {
    moreInfo.classList.remove("show");
    readMoreBtn.style.display = "inline-block";
  });
});
