// Festejos de mi tienda — Lógica de la tienda (catálogo, filtros, carrito y pedido por WhatsApp)
// Los datos viven en js/config.js y js/productos.js. Este archivo no necesita editarse para agregar productos.

(() => {
  "use strict";

  const CFG = window.TIENDA || {};
  // Si "mostrarSinPrecio" es false en config.js, los productos sin precio no aparecen en la tienda.
  const PRODUCTOS = (Array.isArray(window.PRODUCTOS) ? window.PRODUCTOS : []).filter(
    (p) => CFG.mostrarSinPrecio !== false || tienePrecio(p)
  );
  const PREFIJO = CFG.claveGuardado || "tienda";
  const KEY_CARRITO = PREFIJO + ".carrito";
  const KEY_ENTREGA = PREFIJO + ".entrega";
  const KEY_DIRECCION = PREFIJO + ".direccion";
  const KEY_EDAD = PREFIJO + ".mayor18";
  const ENTREGAS = Array.isArray(CFG.entregas) && CFG.entregas.length
    ? CFG.entregas
    : [{ nombre: "A coordinar por WhatsApp", detalle: "", icono: "chat", descuento: 0 }];
  const CATEGORIAS = Array.isArray(CFG.categorias) && CFG.categorias.length
    ? CFG.categorias
    : [{ nombre: "Todos", icono: "storefront" }];
  const MAX_CANTIDAD = 99;

  const IMG_RESPALDO =
    "data:image/svg+xml;utf8," +
    encodeURIComponent(
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">' +
        '<rect width="120" height="120" fill="#F1F5F9"/>' +
        '<path d="M60 34c-14 0-24 10-24 24 0 18 24 30 24 30s24-12 24-30c0-14-10-24-24-24z" fill="#BEFFDB" stroke="#10B981" stroke-width="3"/>' +
        "</svg>"
    );

  const porId = new Map(PRODUCTOS.map((p) => [p.id, p]));

  // ---------- Utilidades ----------
  const $ = (selector, root = document) => root.querySelector(selector);

  const almacen = {
    leer(clave) {
      try {
        return JSON.parse(localStorage.getItem(clave));
      } catch (e) {
        return null;
      }
    },
    guardar(clave, valor) {
      try {
        localStorage.setItem(clave, JSON.stringify(valor));
      } catch (e) {
        /* el navegador puede bloquear el almacenamiento; la tienda sigue funcionando */
      }
    }
  };

  function esc(texto) {
    return String(texto == null ? "" : texto)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function normalizar(texto) {
    return String(texto == null ? "" : texto)
      .normalize("NFD")
      .replace(/[̀-ͯ]/g, "")
      .toLowerCase();
  }

  function formatoPrecio(monto) {
    return "$" + Number(monto || 0).toLocaleString("es-UY");
  }

  function descuentoPorcentaje(p) {
    if (p.precioAnterior && p.precioAnterior > p.precio) {
      return Math.round((1 - p.precio / p.precioAnterior) * 100);
    }
    return 0;
  }

  function textoSello(p) {
    if (p.etiqueta) return p.etiqueta;
    const pct = descuentoPorcentaje(p);
    return pct > 0 ? "-" + pct + "%" : "";
  }

  function imagenDe(p) {
    return p.imagen || IMG_RESPALDO;
  }

  // ---------- Estado ----------
  const carrito = new Map();
  const guardado = almacen.leer(KEY_CARRITO);
  if (Array.isArray(guardado)) {
    guardado.forEach((par) => {
      const id = Array.isArray(par) ? par[0] : null;
      const cant = Array.isArray(par) ? Math.floor(Number(par[1])) : 0;
      if (porId.has(id) && cant > 0 && porId.get(id).disponible !== false) {
        carrito.set(id, Math.min(cant, MAX_CANTIDAD));
      }
    });
  }

  const estado = {
    categoria: "Todos",
    busqueda: "",
    entrega: 0,
    direccion: ""
  };
  {
    const dir = almacen.leer(KEY_DIRECCION);
    if (typeof dir === "string") estado.direccion = dir.slice(0, 160);
  }
  const entregaGuardada = almacen.leer(KEY_ENTREGA);
  if (Number.isInteger(entregaGuardada) && entregaGuardada >= 0 && entregaGuardada < ENTREGAS.length) {
    estado.entrega = entregaGuardada;
  }

  // ---------- Referencias al DOM ----------
  const el = {
    categorias: $("#categories-list"),
    menu: $("#menu-drawer"),
    menuLista: $("#menu-list"),
    menuActual: $("#menu-current"),
    combosSeccion: $("#ofertas-relampago"),
    combosGrid: $("#combos-grid"),
    combosMeta: $("#combos-meta"),
    catalogoTitulo: $("#heading-productos"),
    catalogoMeta: $("#catalog-meta"),
    catalogoGrid: $("#products-grid"),
    vacio: $("#empty-state"),
    vacioTexto: $("#empty-text"),
    buscarForm: $("#search-form"),
    buscarInput: $("#search-input"),
    carritoBtn: $("#cart-btn"),
    carritoCantidad: $("#cart-count"),
    carritoTotal: $("#cart-total"),
    panel: $("#cart-drawer"),
    fondo: $("#overlay"),
    panelLineas: $("#cart-lines"),
    panelVacio: $("#cart-empty"),
    panelPie: $("#cart-foot"),
    panelTotal: $("#cart-drawer-total"),
    entregaOpciones: $("#delivery-options"),
    panelSubtotal: $("#cart-drawer-subtotal"),
    filaDescuento: $("#cart-discount-row"),
    etiquetaDescuento: $("#cart-discount-label"),
    panelDescuento: $("#cart-drawer-discount"),
    avisoCatalogo: $("#alcohol-notice"),
    avisoCarrito: $("#cart-alcohol-note"),
    avisoDia: $(".day-text"),
    pedidoLink: $("#checkout-link"),
    soporteLink: $("#support-link"),
    direccionWrap: $("#delivery-address-wrap"),
    direccionInput: $("#delivery-address"),
    envioTexto: $(".delivery-shipping"),
    avisoEntrega: $("#delivery-warning"),
    avisoEntregaTexto: $(".delivery-warning-text"),
    flotante: $("#wa-float"),
    edad: $("#age-gate"),
    edadNo: $("#age-denied")
  };

  let ultimoFoco = null;

  // ---------- Carrito ----------
  function cantidadDe(id) {
    return carrito.get(id) || 0;
  }

  function totales() {
    let unidades = 0;
    let monto = 0;
    carrito.forEach((cant, id) => {
      const p = porId.get(id);
      if (p) {
        unidades += cant;
        monto += p.precio * cant;
      }
    });
    return { unidades, monto };
  }

  // Descuento según la forma de entrega elegida (ej: 5% si retira en el local)
  function resumenPedido() {
    const { monto } = totales();
    const entrega = ENTREGAS[estado.entrega];
    const porcentaje = Math.max(0, Number(entrega.descuento) || 0);
    const descuento = Math.round((monto * porcentaje) / 100);
    const minimo = Math.max(0, Number(entrega.minimo) || 0);
    const falta = Math.max(0, minimo - monto);
    const sinDireccion = !!entrega.pideDireccion && estado.direccion.trim() === "";
    return { subtotal: monto, porcentaje, descuento, total: monto - descuento, entrega, minimo, falta, sinDireccion, puedeEnviar: falta === 0 && !sinDireccion };
  }

  function guardarCarrito() {
    almacen.guardar(KEY_CARRITO, Array.from(carrito.entries()));
  }

  // Un producto sin precio cargado se muestra como "Precio a confirmar" y todavía no se puede pedir.
  function tienePrecio(p) {
    return Number.isFinite(p.precio) && p.precio > 0;
  }

  function cambiarCantidad(id, delta) {
    const p = porId.get(id);
    if (!p || p.disponible === false) return;
    if (delta > 0 && !tienePrecio(p)) return;
    const siguiente = Math.max(0, Math.min(MAX_CANTIDAD, cantidadDe(id) + delta));
    if (siguiente === 0) carrito.delete(id);
    else carrito.set(id, siguiente);
    guardarCarrito();
    actualizarControles(id);
    actualizarResumen();
    dibujarPanel();
  }

  function quitarDelCarrito(id) {
    carrito.delete(id);
    guardarCarrito();
    actualizarControles(id);
    actualizarResumen();
    dibujarPanel();
  }

  function vaciarCarrito() {
    const ids = Array.from(carrito.keys());
    carrito.clear();
    guardarCarrito();
    ids.forEach(actualizarControles);
    actualizarResumen();
    dibujarPanel();
  }

  function actualizarResumen() {
    const { unidades, monto } = totales();
    el.carritoCantidad.textContent = String(unidades);
    el.carritoTotal.textContent = formatoPrecio(monto);
    el.carritoBtn.setAttribute(
      "aria-label",
      "Abrir carrito: " + unidades + (unidades === 1 ? " producto, " : " productos, ") + formatoPrecio(monto)
    );
  }

  // ---------- Controles de cada tarjeta (Agregar / + / −) ----------
  function htmlControl(p, ancho) {
    const clasesAncho = ancho ? " btn-add--full" : "";
    if (!tienePrecio(p)) {
      return '<button type="button" class="btn-add' + clasesAncho + '" disabled>Próximamente</button>';
    }
    if (p.disponible === false) {
      return '<button type="button" class="btn-add' + clasesAncho + '" disabled>Sin stock</button>';
    }
    const cant = cantidadDe(p.id);
    if (cant > 0) {
      const nombre = esc(p.nombre);
      return (
        '<div class="stepper' + (ancho ? " stepper--full" : "") + '">' +
        '<button type="button" class="stepper-btn stepper-btn--dec" data-action="dec" aria-label="Quitar uno de ' + nombre + '">' +
        '<span class="material-symbols-outlined" aria-hidden="true">remove</span></button>' +
        '<span class="qty-val tabular-nums" aria-live="polite">' + cant + "</span>" +
        '<button type="button" class="stepper-btn stepper-btn--inc" data-action="inc" aria-label="Agregar uno de ' + nombre + '">' +
        '<span class="material-symbols-outlined" aria-hidden="true">add</span></button>' +
        "</div>"
      );
    }
    return (
      '<button type="button" class="btn-add' + clasesAncho + '" data-action="inc">' +
      (ancho ? "Agregar al carrito" : "Agregar") +
      "</button>"
    );
  }

  function actualizarControles(id) {
    const p = porId.get(id);
    if (!p) return;
    document.querySelectorAll(".card-control").forEach((contenedor) => {
      const tarjeta = contenedor.closest("[data-id]");
      if (tarjeta && tarjeta.dataset.id === id) {
        contenedor.innerHTML = htmlControl(p, contenedor.dataset.ancho === "1");
      }
    });
  }

  // ---------- Tarjetas ----------
  function htmlPrecio(p) {
    if (!tienePrecio(p)) {
      return '<div class="price-row"><p class="price-text price-text--pending">Precio a confirmar</p></div>';
    }
    const anterior =
      p.precioAnterior && p.precioAnterior > p.precio
        ? '<span class="price-old tabular-nums">' + formatoPrecio(p.precioAnterior) + "</span>"
        : "";
    return (
      '<div class="price-row"><p class="price-text tabular-nums">' + formatoPrecio(p.precio) + "</p>" + anterior + "</div>"
    );
  }

  function htmlSello(p) {
    const texto = textoSello(p);
    if (!texto) return "";
    const variante = p.combo || p.etiqueta ? "solid" : "soft";
    return '<span class="badge-offer badge-offer--' + variante + '">' + esc(texto) + "</span>";
  }

  function htmlTarjetaCombo(p) {
    return (
      '<article class="combo-card" data-id="' + esc(p.id) + '">' +
      '<img class="combo-img" src="' + esc(imagenDe(p)) + '" alt="' + esc(p.nombre) + '" loading="lazy">' +
      '<div class="combo-body">' +
      '<div class="card-meta-row"><span class="brand-label">' + esc(p.marca) + "</span>" + htmlSello(p) + "</div>" +
      '<h3 class="product-title">' + esc(p.nombre) + "</h3>" +
      '<div class="combo-footer">' + htmlPrecio(p) +
      '<div class="card-control" data-ancho="0">' + htmlControl(p, false) + "</div></div>" +
      "</div></article>"
    );
  }

  function htmlTarjetaProducto(p) {
    return (
      '<article class="product-card" data-id="' + esc(p.id) + '">' +
      '<div class="card-meta-row"><span class="brand-label">' + esc(p.marca) + "</span>" + htmlSello(p) + "</div>" +
      '<div class="product-img-box"><img' + (p.imagen ? "" : ' class="img-respaldo"') + ' src="' + esc(imagenDe(p)) + '" alt="' + esc(p.nombre) + '" loading="lazy"></div>' +
      '<div class="product-info"><h3 class="product-title">' + esc(p.nombre) + "</h3>" + htmlPrecio(p) + "</div>" +
      '<div class="product-footer"><div class="card-control" data-ancho="1">' + htmlControl(p, true) + "</div></div>" +
      "</article>"
    );
  }

  // ---------- Catálogo y filtros ----------
  function productosVisibles() {
    const consulta = normalizar(estado.busqueda.trim());
    if (consulta) {
      return PRODUCTOS.filter((p) =>
        [p.nombre, p.marca, p.categoria].some((campo) => normalizar(campo).includes(consulta))
      );
    }
    if (estado.categoria === "Todos") return PRODUCTOS.filter((p) => !p.combo);
    if (estado.categoria === "Ofertas") return PRODUCTOS.filter((p) => p.oferta);
    return PRODUCTOS.filter((p) => p.categoria === estado.categoria);
  }

  function dibujarCategorias() {
    el.categorias.innerHTML = CATEGORIAS.map(
      (c) =>
        '<button type="button" class="category-pill" data-action="categoria" data-categoria="' + esc(c.nombre) + '">' +
        '<span class="material-symbols-outlined" aria-hidden="true">' + esc(c.icono || "category") + "</span>" +
        "<span>" + esc(c.nombre) + "</span></button>"
    ).join("");
  }

  function contarCategoria(nombre) {
    if (nombre === "Ofertas") return PRODUCTOS.filter((p) => p.oferta).length;
    return PRODUCTOS.filter((p) => p.categoria === nombre).length;
  }

  // Panel lateral (hamburguesa): todas las categorías con icono y cantidad de productos
  function dibujarMenu() {
    el.menuLista.innerHTML = CATEGORIAS.map((c) => {
      const cuenta =
        c.nombre === "Todos" ? "" : '<span class="menu-item-count tabular-nums">' + contarCategoria(c.nombre) + "</span>";
      return (
        "<li>" +
        '<button type="button" class="menu-item" data-action="categoria" data-categoria="' + esc(c.nombre) + '">' +
        '<span class="material-symbols-outlined" aria-hidden="true">' + esc(c.icono || "category") + "</span>" +
        "<span>" + esc(c.nombre) + "</span>" + cuenta +
        "</button></li>"
      );
    }).join("");
  }

  function marcarCategoriaActiva() {
    const buscando = estado.busqueda.trim() !== "";
    document.querySelectorAll(".category-pill, .menu-item").forEach((boton) => {
      const activa = !buscando && boton.dataset.categoria === estado.categoria;
      boton.classList.toggle("is-active", activa);
      boton.setAttribute("aria-pressed", activa ? "true" : "false");
    });
    el.menuActual.textContent = buscando ? "Búsqueda" : estado.categoria;
  }

  function dibujarCatalogo() {
    const consulta = estado.busqueda.trim();
    const items = productosVisibles();

    let titulo = "Nuestras bebidas";
    if (consulta) titulo = "Resultados para “" + consulta + "”";
    else if (estado.categoria === "Ofertas") titulo = "Ofertas";
    else if (estado.categoria !== "Todos") titulo = estado.categoria;

    el.catalogoTitulo.textContent = titulo;
    el.catalogoMeta.textContent = items.length + (items.length === 1 ? " producto" : " productos");
    el.catalogoGrid.innerHTML = items.map(htmlTarjetaProducto).join("");

    el.avisoCatalogo.hidden = !items.some((p) => p.alcohol);

    el.vacio.hidden = items.length > 0;
    if (items.length === 0) {
      const sinCatalogo = PRODUCTOS.length === 0;
      el.vacioTexto.textContent = sinCatalogo
        ? "Estamos cargando el catálogo. ¡Muy pronto vas a ver todos los productos!"
        : consulta
          ? "No encontramos productos para “" + consulta + "”. Probá con otra palabra."
          : "Todavía no hay productos en esta categoría. ¡Pronto sumamos más!";
      const verTodos = $("[data-action='categoria']", el.vacio);
      if (verTodos) verTodos.hidden = sinCatalogo;
    }

    const combos = PRODUCTOS.filter((p) => p.combo);
    el.combosSeccion.hidden = !(estado.categoria === "Todos" && !consulta && combos.length > 0);

    marcarCategoriaActiva();
  }

  function dibujarCombos() {
    el.combosGrid.innerHTML = PRODUCTOS.filter((p) => p.combo).map(htmlTarjetaCombo).join("");
    el.combosMeta.textContent = CFG.textoOfertas || "";
  }

  function irACategoria(nombre) {
    estado.categoria = nombre;
    estado.busqueda = "";
    el.buscarInput.value = "";
    dibujarCatalogo();
  }

  // ---------- Panel del carrito ----------
  // Próximo día de entrega (ej: el próximo lunes). Si hoy es ese día, la entrega es hoy mismo.
  function proximoDiaEntrega() {
    const cfg = CFG.diaEntrega || { numero: 1, nombre: "lunes" };
    const hoy = new Date();
    const dias = (cfg.numero - hoy.getDay() + 7) % 7;
    const fecha = new Date(hoy.getFullYear(), hoy.getMonth(), hoy.getDate() + dias);
    const dd = String(fecha.getDate()).padStart(2, "0");
    const mm = String(fecha.getMonth() + 1).padStart(2, "0");
    return { nombre: cfg.nombre, texto: cfg.nombre + " " + dd + "/" + mm };
  }

  function mensajePedido() {
    const r = resumenPedido();
    const lineas = [];
    carrito.forEach((cant, id) => {
      const p = porId.get(id);
      if (p) lineas.push("• " + cant + " x " + p.nombre + " — " + formatoPrecio(p.precio * cant));
    });
    return (
      "¡Hola! Quiero hacer este pedido en " + (CFG.nombre || "la tienda") + ":\n\n" +
      lineas.join("\n") +
      "\n\n" + (r.descuento > 0
        ? "Subtotal: " + formatoPrecio(r.subtotal) + "\nDescuento " + r.porcentaje + "% (" + r.entrega.nombre + "): -" + formatoPrecio(r.descuento) + "\n"
        : "") +
      "Total: " + formatoPrecio(r.total) +
      "\nForma de entrega: " + r.entrega.nombre +
      "\nPara el día: " + proximoDiaEntrega().texto +
      (r.entrega.pideDireccion ? "\nDirección: " + estado.direccion.trim() : "") +
      (hayAlcoholEnCarrito() ? "\nEl pedido incluye bebidas alcohólicas (entrega solo a mayores de 18 años)." : "")
    );
  }

  function hayAlcoholEnCarrito() {
    return Array.from(carrito.keys()).some((id) => porId.get(id) && porId.get(id).alcohol);
  }

  function enlaceWhatsApp(texto) {
    const numero = String(CFG.whatsapp || "").replace(/\D/g, "");
    return "https://wa.me/" + numero + (texto ? "?text=" + encodeURIComponent(texto) : "");
  }

  function dibujarPanel() {
    const vacio = carrito.size === 0;
    el.panelVacio.hidden = !vacio;
    el.panelPie.hidden = vacio;
    el.panelLineas.hidden = vacio;

    el.panelLineas.innerHTML = Array.from(carrito.entries())
      .map(([id, cant]) => {
        const p = porId.get(id);
        if (!p) return "";
        const nombre = esc(p.nombre);
        return (
          '<li class="cart-line" data-id="' + esc(id) + '">' +
          '<img class="cart-line-img" src="' + esc(imagenDe(p)) + '" alt="" loading="lazy">' +
          '<div class="cart-line-info">' +
          '<p class="cart-line-title">' + nombre + "</p>" +
          '<p class="cart-line-unit tabular-nums">' + formatoPrecio(p.precio) + " c/u</p>" +
          '<div class="cart-line-actions">' +
          '<div class="stepper stepper--sm">' +
          '<button type="button" class="stepper-btn stepper-btn--dec" data-action="dec" aria-label="Quitar uno de ' + nombre + '">' +
          '<span class="material-symbols-outlined" aria-hidden="true">remove</span></button>' +
          '<span class="qty-val tabular-nums">' + cant + "</span>" +
          '<button type="button" class="stepper-btn stepper-btn--inc" data-action="inc" aria-label="Agregar uno de ' + nombre + '">' +
          '<span class="material-symbols-outlined" aria-hidden="true">add</span></button></div>' +
          '<button type="button" class="link-btn" data-action="quitar" aria-label="Eliminar ' + nombre + ' del carrito">Quitar</button>' +
          "</div></div>" +
          '<p class="cart-line-subtotal tabular-nums">' + formatoPrecio(p.precio * cant) + "</p></li>"
        );
      })
      .join("");

    el.avisoCarrito.hidden = !hayAlcoholEnCarrito();
    el.avisoDia.textContent = "Entregas y retiros solo los " + proximoDiaEntrega().nombre + (/s$/.test(proximoDiaEntrega().nombre) ? "" : "s") + ". Tu pedido estará listo para el " + proximoDiaEntrega().texto + ".";
    const r = resumenPedido();
    el.panelSubtotal.textContent = formatoPrecio(r.subtotal);
    el.filaDescuento.hidden = r.descuento <= 0;
    el.etiquetaDescuento.textContent = "Descuento " + r.porcentaje + "% por " + r.entrega.nombre.toLowerCase();
    el.panelDescuento.textContent = "-" + formatoPrecio(r.descuento);
    el.panelTotal.textContent = formatoPrecio(r.total);
    dibujarEntrega();

    // Dirección (solo a domicilio) y avisos de compra mínima
    el.direccionWrap.hidden = !r.entrega.pideDireccion;
    el.envioTexto.textContent = CFG.textoEnvio || "";
    el.envioTexto.hidden = !CFG.textoEnvio;
    let aviso = "";
    if (r.falta > 0) {
      aviso = "Para entrega a domicilio la compra mínima es " + formatoPrecio(r.minimo) + ". Te faltan " + formatoPrecio(r.falta) +
        ". También podés retirarlo o elegir un punto de encuentro.";
    } else if (r.sinDireccion) {
      aviso = "Escribí tu dirección para poder enviar el pedido.";
    }
    el.avisoEntrega.hidden = aviso === "";
    el.avisoEntregaTexto.textContent = aviso;
    const bloqueado = !vacio && !r.puedeEnviar;
    el.pedidoLink.classList.toggle("is-disabled", bloqueado);
    el.pedidoLink.setAttribute("aria-disabled", bloqueado ? "true" : "false");
    el.pedidoLink.href = vacio || bloqueado ? enlaceWhatsApp("") : enlaceWhatsApp(mensajePedido());
  }

  // Paneles laterales (carrito a la derecha, categorías a la izquierda) comparten el fondo oscuro
  function abrirCapa(capa) {
    ultimoFoco = document.activeElement;
    capa.classList.add("is-open");
    capa.removeAttribute("inert");
    capa.setAttribute("aria-hidden", "false");
    el.fondo.classList.add("is-open");
    document.body.classList.add("no-scroll");
    const cerrar = $(".icon-btn", capa);
    if (cerrar) cerrar.focus();
  }

  function cerrarCapas() {
    let habiaAbierta = false;
    [el.panel, el.menu].forEach((capa) => {
      if (capa.classList.contains("is-open")) {
        habiaAbierta = true;
        capa.classList.remove("is-open");
        capa.setAttribute("inert", "");
        capa.setAttribute("aria-hidden", "true");
      }
    });
    if (!habiaAbierta) return;
    el.fondo.classList.remove("is-open");
    document.body.classList.remove("no-scroll");
    if (ultimoFoco && typeof ultimoFoco.focus === "function") ultimoFoco.focus();
  }

  function abrirPanel() {
    dibujarPanel();
    abrirCapa(el.panel);
  }

  function cerrarPanel() {
    cerrarCapas();
  }

  // ---------- Forma de entrega ----------
  function dibujarEntrega() {
    el.entregaOpciones.innerHTML = ENTREGAS.map((e, i) => {
      const activa = i === estado.entrega;
      const etiqueta = Number(e.descuento) > 0 ? '<span class="delivery-tag">-' + esc(e.descuento) + "%</span>" : "";
      return (
        '<button type="button" class="delivery-option' + (activa ? " is-active" : "") + '" role="radio" aria-checked="' +
        (activa ? "true" : "false") + '" data-action="entrega" data-indice="' + i + '">' +
        '<span class="material-symbols-outlined" aria-hidden="true">' + esc(e.icono || "local_shipping") + "</span>" +
        '<span class="delivery-option-text"><span class="delivery-option-name">' + esc(e.nombre) + "</span>" +
        (e.detalle ? '<span class="delivery-option-detail">' + esc(e.detalle) + "</span>" : "") + "</span>" +
        etiqueta + "</button>"
      );
    }).join("");
  }

  function elegirEntrega(indice) {
    if (!Number.isInteger(indice) || indice < 0 || indice >= ENTREGAS.length) return;
    estado.entrega = indice;
    almacen.guardar(KEY_ENTREGA, indice);
    dibujarPanel();
  }

  // ---------- Eventos ----------
  document.addEventListener("click", (evento) => {
    const boton = evento.target.closest("[data-action]");

    if (!boton) {
      return;
    }

    const accion = boton.dataset.action;
    const tarjeta = boton.closest("[data-id]");
    const id = tarjeta ? tarjeta.dataset.id : null;

    switch (accion) {
      case "inc":
        if (id) cambiarCantidad(id, 1);
        break;
      case "dec":
        if (id) cambiarCantidad(id, -1);
        break;
      case "quitar":
        if (id) quitarDelCarrito(id);
        break;
      case "categoria":
        irACategoria(boton.dataset.categoria);
        if (boton.closest("#menu-drawer")) {
          cerrarCapas();
          $("#catalogo").scrollIntoView({ behavior: "smooth", block: "start" });
        }
        break;
      case "abrir-menu":
        abrirCapa(el.menu);
        break;
      case "ir-categoria":
        evento.preventDefault();
        irACategoria(boton.dataset.categoria);
        $("#catalogo").scrollIntoView({ behavior: "smooth", block: "start" });
        break;
      case "abrir-carrito":
        abrirPanel();
        break;
      case "cerrar-carrito":
      case "cerrar-menu":
      case "cerrar-capas":
        cerrarCapas();
        break;
      case "vaciar":
        vaciarCarrito();
        break;
      case "edad-si":
        confirmarEdad();
        break;
      case "edad-no":
        el.edadNo.hidden = false;
        break;
      case "entrega":
        elegirEntrega(Number(boton.dataset.indice));
        break;
      case "seguir":
        cerrarPanel();
        break;
      default:
        break;
    }
  });

  document.addEventListener("keydown", (evento) => {
    if (evento.key === "Escape") {
      cerrarPanel();
    }
  });

  // El enlace del pedido no hace nada hasta cumplir el mínimo y la dirección
  el.pedidoLink.addEventListener("click", (evento) => {
    if (el.pedidoLink.getAttribute("aria-disabled") === "true") evento.preventDefault();
  });

  el.direccionInput.addEventListener("input", () => {
    estado.direccion = el.direccionInput.value.slice(0, 160);
    almacen.guardar(KEY_DIRECCION, estado.direccion);
    dibujarPanel();
  });

  // ---------- Verificación de edad ----------
  const zonasBloqueables = () => Array.from(document.querySelectorAll(".site-header, main, .site-footer, #wa-float"));

  function bloquearPagina(bloquear) {
    zonasBloqueables().forEach((nodo) => {
      if (bloquear) nodo.setAttribute("inert", "");
      else nodo.removeAttribute("inert");
    });
    document.body.classList.toggle("no-scroll", bloquear);
  }

  function confirmarEdad() {
    almacen.guardar(KEY_EDAD, true);
    el.edad.hidden = true;
    bloquearPagina(false);
  }

  function pedirEdad() {
    if (almacen.leer(KEY_EDAD) === true) return;
    el.edad.hidden = false;
    bloquearPagina(true);
    const primero = $("[data-action='edad-si']", el.edad);
    if (primero) primero.focus();
  }

  // Imagen que no carga → imagen genérica
  document.addEventListener(
    "error",
    (evento) => {
      const img = evento.target;
      if (img && img.tagName === "IMG" && !img.dataset.respaldo) {
        img.dataset.respaldo = "1";
        img.classList.add("img-respaldo");
        img.src = IMG_RESPALDO;
      }
    },
    true
  );

  let temporizador = null;
  el.buscarInput.addEventListener("input", () => {
    clearTimeout(temporizador);
    temporizador = setTimeout(() => {
      estado.busqueda = el.buscarInput.value;
      dibujarCatalogo();
    }, 150);
  });

  el.buscarForm.addEventListener("submit", (evento) => {
    evento.preventDefault();
    clearTimeout(temporizador);
    estado.busqueda = el.buscarInput.value;
    dibujarCatalogo();
  });

  // ---------- Inicio ----------
  document.querySelectorAll(".alcohol-text").forEach((nodo) => {
    nodo.textContent = CFG.avisoAlcohol || "Venta de bebidas alcohólicas solo a mayores de 18 años.";
  });
  el.soporteLink.href = enlaceWhatsApp("¡Hola! Necesito ayuda con mi pedido.");
  el.flotante.href = enlaceWhatsApp("¡Hola! Tengo una consulta.");
  el.direccionInput.value = estado.direccion;
  el.panel.setAttribute("inert", "");
  el.menu.setAttribute("inert", "");
  dibujarCategorias();
  dibujarMenu();
  dibujarCombos();
  dibujarCatalogo();
  actualizarResumen();
  dibujarPanel();
  pedirEdad();
})();
