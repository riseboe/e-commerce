// MercadoFresco — Lógica interactiva del catálogo y carrito

(() => {
  // Catálogo inicial sincronizado con las tarjetas del HTML
  const CATALOG = [
    {
      id: "combo-1",
      title: "Bolsón Estación 5 kg (Frutas y Verduras)",
      brand: "Huerta Directa",
      category: "Frutas y Verduras",
      isOffer: true,
      price: 3200
    },
    {
      id: "combo-2",
      title: "Pack Desayuno: Pan Masa Madre + Café",
      brand: "Panadería Central",
      category: "Panadería",
      isOffer: true,
      price: 2450
    },
    {
      id: "combo-3",
      title: "Pack x6 Jugos Naturales Exprimidos 1 L",
      brand: "Pack Ahorro",
      category: "Bebidas",
      isOffer: true,
      price: 1890
    },
    {
      id: "prod-1",
      title: "Yogur Griego Natural Sin Azúcar 500 g",
      brand: "La Serenísima",
      category: "Lácteos y Frescos",
      isOffer: true,
      price: 1450
    },
    {
      id: "prod-2",
      title: "Huevos Colorados de Campo Maple x12 u.",
      brand: "Granja del Sol",
      category: "Lácteos y Frescos",
      isOffer: false,
      price: 980
    },
    {
      id: "prod-3",
      title: "Palta Hass Seleccionada (Bandeja 500 g)",
      brand: "Huerta Fresca",
      category: "Frutas y Verduras",
      isOffer: true,
      price: 1120
    },
    {
      id: "prod-4",
      title: "Aceite de Oliva Virgen Extra Botella 500 ml",
      brand: "Olivos del Sur",
      category: "Almacén",
      isOffer: false,
      price: 1690
    }
  ];

  const DELIVERY_ZONES = [
    "Pocitos · Hoy 16–18 h",
    "La Blanqueada · Hoy 18–20 h",
    "Cordón · Mañana 09–11 h",
    "Parque Rodó · Mañana 11–13 h"
  ];

  // Estado inicial del carrito (coincide con el ejemplo visual de prod-1 x 1)
  const cart = new Map([["prod-1", 1]]);
  let activeCategory = "Ofertas";
  let searchQuery = "";
  let zoneIndex = 0;

  // Referencias del DOM
  const cartCountEl = document.getElementById("cart-count");
  const cartTotalEl = document.getElementById("cart-total");
  const cartBtnEl = document.getElementById("cart-btn");
  const deliveryBtnEl = document.getElementById("delivery-zone-btn");
  const deliveryLabelEl = document.getElementById("delivery-zone-label");
  const categoryPills = Array.from(document.querySelectorAll(".category-pill"));
  const searchFormEl = document.getElementById("search-form");
  const searchInputEl = document.getElementById("search-input");
  const productCards = Array.from(document.querySelectorAll("[data-product-id]"));

  function formatPrice(amount) {
    return "$" + Number(amount || 0).toLocaleString("es-UY");
  }

  function getItemById(id) {
    return CATALOG.find((item) => item.id === id);
  }

  function updateCartSummary() {
    let totalQty = 0;
    let totalAmount = 0;

    cart.forEach((qty, id) => {
      const item = getItemById(id);
      if (item && qty > 0) {
        totalQty += qty;
        totalAmount += item.price * qty;
      }
    });

    if (cartCountEl) cartCountEl.textContent = String(totalQty);
    if (cartTotalEl) cartTotalEl.textContent = formatPrice(totalAmount);
  }

  function renderCardControl(card) {
    const id = card.dataset.productId;
    const isCombo = card.classList.contains("combo-card");
    const qty = cart.get(id) || 0;
    const container = isCombo
      ? card.querySelector(".combo-footer")
      : card.querySelector(".product-footer");

    if (!container) return;

    if (isCombo) {
      const item = getItemById(id);
      const priceHtml = `<p class="price-text tabular-nums">${formatPrice(item ? item.price : card.dataset.price)}</p>`;
      if (qty > 0) {
        container.innerHTML = `
          ${priceHtml}
          <div class="stepper" data-action-group="${id}">
            <button type="button" class="stepper-btn stepper-btn--dec" data-step="dec" aria-label="Quitar uno">
              <span class="material-symbols-outlined">remove</span>
            </button>
            <span class="qty-val tabular-nums">${qty}</span>
            <button type="button" class="stepper-btn stepper-btn--inc" data-step="inc" aria-label="Agregar uno">
              <span class="material-symbols-outlined">add</span>
            </button>
          </div>
        `;
      } else {
        container.innerHTML = `
          ${priceHtml}
          <button type="button" class="btn-add" data-step="inc">Agregar</button>
        `;
      }
    } else {
      if (qty > 0) {
        container.innerHTML = `
          <div class="stepper stepper--full" data-action-group="${id}">
            <button type="button" class="stepper-btn stepper-btn--dec" data-step="dec" aria-label="Quitar uno">
              <span class="material-symbols-outlined">remove</span>
            </button>
            <span class="qty-val tabular-nums">${qty}</span>
            <button type="button" class="stepper-btn stepper-btn--inc" data-step="inc" aria-label="Agregar uno">
              <span class="material-symbols-outlined">add</span>
            </button>
          </div>
        `;
      } else {
        container.innerHTML = `
          <button type="button" class="btn-add btn-add--full" data-step="inc">Agregar al carrito</button>
        `;
      }
    }
  }

  function changeQuantity(id, delta) {
    const current = cart.get(id) || 0;
    const next = Math.max(0, current + delta);

    if (next === 0) {
      cart.delete(id);
    } else {
      cart.set(id, next);
    }

    const card = document.querySelector(`[data-product-id="${id}"]`);
    if (card) renderCardControl(card);
    updateCartSummary();
  }

  function applyFilters() {
    const normalizedQuery = searchQuery.trim().toLowerCase();

    productCards.forEach((card) => {
      const id = card.dataset.productId;
      const item = getItemById(id);
      if (!item) return;

      const matchesCategory =
        normalizedQuery.length > 0 ||
        activeCategory === "Ofertas"
          ? activeCategory === "Ofertas" && normalizedQuery.length === 0
            ? true
            : item.category === activeCategory || (activeCategory === "Ofertas" && item.isOffer)
          : item.category === activeCategory;

      const matchesSearch =
        normalizedQuery.length === 0 ||
        item.title.toLowerCase().includes(normalizedQuery) ||
        item.brand.toLowerCase().includes(normalizedQuery) ||
        item.category.toLowerCase().includes(normalizedQuery);

      const shouldShow = normalizedQuery.length > 0 ? matchesSearch : matchesCategory;
      card.style.display = shouldShow ? "" : "none";
    });
  }

  // Delegación de eventos para botones "Agregar", "+" y "-"
  document.addEventListener("click", (event) => {
    const actionBtn = event.target.closest("[data-step]");
    if (!actionBtn) return;

    const card = actionBtn.closest("[data-product-id]");
    if (!card) return;

    const id = card.dataset.productId;
    const step = actionBtn.dataset.step;

    if (step === "inc") {
      changeQuantity(id, 1);
    } else if (step === "dec") {
      changeQuantity(id, -1);
    }
  });

  // Cambio de pasillo / categoría
  categoryPills.forEach((pill) => {
    pill.addEventListener("click", () => {
      activeCategory = pill.dataset.category || "Ofertas";
      categoryPills.forEach((p) => p.classList.toggle("is-active", p === pill));
      applyFilters();
    });
  });

  // Búsqueda en tiempo real y envío de formulario
  if (searchInputEl) {
    searchInputEl.addEventListener("input", (e) => {
      searchQuery = e.target.value;
      applyFilters();
    });
  }

  if (searchFormEl) {
    searchFormEl.addEventListener("submit", (e) => {
      e.preventDefault();
      searchQuery = searchInputEl ? searchInputEl.value : "";
      applyFilters();
    });
  }

  // Alternar zona y franja horaria de entrega
  if (deliveryBtnEl && deliveryLabelEl) {
    deliveryBtnEl.addEventListener("click", () => {
      zoneIndex = (zoneIndex + 1) % DELIVERY_ZONES.length;
      deliveryLabelEl.textContent = DELIVERY_ZONES[zoneIndex];
    });
  }

  // Resumen rápido del carrito
  if (cartBtnEl) {
    cartBtnEl.addEventListener("click", () => {
      if (cart.size === 0) {
        alert("Tu carrito está vacío. Agregá algún producto para comenzar.");
        return;
      }

      const lines = [];
      let total = 0;
      cart.forEach((qty, id) => {
        const item = getItemById(id);
        if (item) {
          const subtotal = item.price * qty;
          total += subtotal;
          lines.push(`• ${qty}x ${item.title} — ${formatPrice(subtotal)}`);
        }
      });

      alert(`Resumen de tu pedido:\n\n${lines.join("\n")}\n\nTotal: ${formatPrice(total)}`);
    });
  }

  // Inicialización
  productCards.forEach(renderCardControl);
  updateCartSummary();
  applyFilters();
})();