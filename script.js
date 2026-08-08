const products = [
  {
    slug: "washed-black-oversized-tee",
    name: "Washed Black Oversized Tee",
    category: "apparel",
    collection: "NO LABELS",
    price: 499,
    currency: "HKD",
    colors: [{ name: "Washed Black", hex: "#080808", text: "#f4f0e8" }],
    sizes: ["XS", "S", "M", "L", "XL"],
    badge: "First Drop",
    code: "UN/01",
    description: "A heavyweight oversized tee with a quiet chest mark and coded back print.",
    details: ["Heavyweight cotton jersey", "Oversized fit", "Small chest logo", "Back print: NO LABEL REQUIRED"],
  },
  {
    slug: "warm-white-boxy-tee",
    name: "Warm White Boxy Tee",
    category: "apparel",
    collection: "NO LABELS",
    price: 459,
    currency: "HKD",
    colors: [{ name: "Warm White", hex: "#f4f0e8", text: "#080808" }],
    sizes: ["XS", "S", "M", "L", "XL"],
    badge: "Core",
    code: "U/M",
    description: "A clean boxy tee with tiny U/M embroidery and tonal neck detail.",
    details: ["Boxy fit", "Tiny U/M embroidery", "Tonal neck print", "Soft cotton jersey"],
  },
  {
    slug: "charcoal-hoodie-un01",
    name: "Charcoal Hoodie UN/01",
    category: "apparel",
    collection: "NO LABELS",
    price: 899,
    currency: "HKD",
    colors: [{ name: "Charcoal", hex: "#202020", text: "#f4f0e8" }],
    sizes: ["S", "M", "L", "XL"],
    badge: "Signature",
    code: "UN/02",
    description: "A washed fleece hoodie with quiet front branding and a sleeve label coded UN/01.",
    details: ["Washed fleece", "Relaxed fit", "Sleeve label UN/01", "Minimal front mark"],
  },
  {
    slug: "navy-overshirt",
    name: "Navy Overshirt",
    category: "utility",
    collection: "NO LABELS",
    price: 799,
    currency: "HKD",
    colors: [{ name: "Soft Navy", hex: "#0e1a26", text: "#f4f0e8" }],
    sizes: ["S", "M", "L", "XL"],
    badge: "Utility",
    code: "UN/M",
    description: "A relaxed overshirt with a small woven hem label. Built for weekday layering.",
    details: ["Relaxed workwear cut", "Small woven label", "Layering piece", "Soft navy finish"],
  },
  {
    slug: "stone-grey-cap",
    name: "Stone Grey Cap",
    category: "accessories",
    collection: "NO LABELS",
    price: 299,
    currency: "HKD",
    colors: [{ name: "Stone Grey", hex: "#8d8981", text: "#080808" }],
    sizes: ["OS"],
    badge: "Accessory",
    code: "UMKD",
    description: "An unstructured cap with small UMKD embroidery.",
    details: ["Unstructured fit", "UMKD embroidery", "Adjustable strap", "Stone grey cotton twill"],
  },
  {
    slug: "canvas-tote-unmarked-goods",
    name: "Canvas Tote",
    category: "accessories",
    collection: "NO LABELS",
    price: 259,
    currency: "HKD",
    colors: [{ name: "Natural Canvas", hex: "#c7baa8", text: "#080808" }],
    sizes: ["OS"],
    badge: "Accessory",
    code: "/",
    description: "A natural canvas tote with UNMARKED GOODS typography and slash detail.",
    details: ["Natural canvas", "Large typographic print", "Slash detail", "Everyday carry"],
  },
];

const productGrid = document.querySelector("[data-product-grid]");
const filterButtons = document.querySelectorAll("[data-filter]");
const focusVisual = document.querySelector("[data-focus-visual]");
const focusCode = document.querySelector("[data-focus-code]");
const focusBadge = document.querySelector("[data-focus-badge]");
const focusName = document.querySelector("[data-focus-name]");
const focusPrice = document.querySelector("[data-focus-price]");
const focusDescription = document.querySelector("[data-focus-description]");
const focusSwatches = document.querySelector("[data-focus-swatches]");
const focusSizes = document.querySelector("[data-focus-sizes]");
const focusDetails = document.querySelector("[data-focus-details]");
const menuToggle = document.querySelector("[data-menu-toggle]");
const mobileMenu = document.querySelector("[data-menu]");
const waitlistForm = document.querySelector("[data-waitlist-form]");
const formMessage = document.querySelector("[data-form-message]");

let selectedSlug = products[0].slug;

function renderProducts(filter = "all") {
  const filteredProducts = products.filter((product) => filter === "all" || product.category === filter);

  productGrid.innerHTML = filteredProducts
    .map((product) => {
      const color = product.colors[0];
      const isSelected = product.slug === selectedSlug ? " is-selected" : "";

      return `
        <button class="product-card${isSelected}" type="button" data-slug="${product.slug}">
          <span class="product-art" style="--product-color: ${color.hex}; --product-text: ${color.text};">
            <span class="product-code">${product.code}</span>
            <span class="product-code">${product.badge}</span>
          </span>
          <span>
            <h3>${product.name}</h3>
            <span class="product-meta">
              <span>${product.collection}</span>
              <span>${product.currency} ${product.price}</span>
            </span>
          </span>
        </button>
      `;
    })
    .join("");

  productGrid.querySelectorAll("[data-slug]").forEach((card) => {
    card.addEventListener("click", () => selectProduct(card.dataset.slug));
  });
}

function selectProduct(slug) {
  const product = products.find((item) => item.slug === slug) || products[0];
  const color = product.colors[0];
  selectedSlug = product.slug;

  focusVisual.style.setProperty("--focus-color", color.hex);
  focusVisual.style.setProperty("--focus-text", color.text);
  focusCode.textContent = product.code;
  focusBadge.textContent = product.badge;
  focusName.textContent = product.name;
  focusPrice.textContent = `${product.currency} ${product.price}`;
  focusDescription.textContent = product.description;

  focusSwatches.innerHTML = product.colors
    .map(
      (item) =>
        `<button class="swatch" type="button" aria-label="${item.name}" title="${item.name}" style="background: ${item.hex};"></button>`
    )
    .join("");

  focusSizes.innerHTML = product.sizes
    .map((size, index) => `<button class="${index === 1 ? "is-active" : ""}" type="button">${size}</button>`)
    .join("");

  focusDetails.innerHTML = product.details
    .map(
      (detail, index) => `
      <div>
        <dt>${String(index + 1).padStart(2, "0")}</dt>
        <dd>${detail}</dd>
      </div>
    `
    )
    .join("");

  document.querySelectorAll("[data-slug]").forEach((card) => {
    card.classList.toggle("is-selected", card.dataset.slug === product.slug);
  });

  focusSizes.querySelectorAll("button").forEach((button) => {
    button.addEventListener("click", () => {
      focusSizes.querySelectorAll("button").forEach((sizeButton) => sizeButton.classList.remove("is-active"));
      button.classList.add("is-active");
    });
  });
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((item) => item.classList.remove("is-active"));
    button.classList.add("is-active");
    renderProducts(button.dataset.filter);
  });
});

menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  mobileMenu.classList.toggle("is-open", !isOpen);
  document.body.classList.toggle("menu-open", !isOpen);
});

mobileMenu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menuToggle.setAttribute("aria-expanded", "false");
    mobileMenu.classList.remove("is-open");
    document.body.classList.remove("menu-open");
  });
});

waitlistForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(waitlistForm);
  const city = data.get("city");
  formMessage.textContent = `You are on the early list${city ? ` for ${city}` : ""}.`;
  waitlistForm.reset();
});

renderProducts();
selectProduct(selectedSlug);
