// Festejos de mi tienda — Configuración general de la tienda
// Editá este archivo para cambiar WhatsApp, formas de entrega y categorías.

window.TIENDA = {
  nombre: "Festejos de mi tienda",

  // Número de WhatsApp que recibe los pedidos.
  // Formato: código de país + número, sin "+", espacios ni guiones.
  // Ejemplo Uruguay: "59899123456". Si lo dejás vacío, WhatsApp pide elegir el contacto.
  whatsapp: "",

  // Texto que aparece junto al título de "Ofertas Relámpago y Combos".
  textoOfertas: "Válido hoy hasta las 22:00 h",

  // Aviso que se muestra junto a los productos con alcohol: true (catálogo y carrito).
  avisoAlcohol: "Venta de bebidas alcohólicas solo a mayores de 18 años. Se puede pedir documento al momento de la entrega.",

  // Formas de recibir el pedido. El cliente elige una en el carrito.
  // "descuento" es el % que se resta del total si elige esa opción (0 = sin descuento).
  entregas: [
    {
      nombre: "Te lo llevamos a tu casa",
      detalle: "Compra mínima $1.000 · Envío gratis según tu dirección",
      icono: "home",
      descuento: 0,
      minimo: 1000,          // compra mínima para esta opción (0 = sin mínimo)
      pideDireccion: true    // muestra el campo de dirección en el carrito
    },
    { nombre: "Retiro en el local", detalle: "Pasás a buscarlo y tenés 5% de descuento", icono: "storefront", descuento: 5, minimo: 0 },
    { nombre: "Punto de encuentro", detalle: "Nos encontramos en un lugar a convenir", icono: "pin_drop", descuento: 0, minimo: 0 }
  ],

  // Texto que se muestra cuando elige entrega a domicilio (el costo se confirma por WhatsApp).
  textoEnvio: "Envío gratis según tu dirección. Te confirmamos por WhatsApp si tu zona lo incluye.",

  // Categorías del menú. "Todos" y "Ofertas" son especiales: no cambies su nombre.
  // El nombre de cada categoría debe coincidir EXACTO con el campo "categoria" de productos.js.
  // Iconos disponibles: https://fonts.google.com/icons
  categorias: [
    { nombre: "Todos", icono: "storefront" },
    { nombre: "Ofertas", icono: "local_offer" },
    { nombre: "Cervezas", icono: "sports_bar" },
    { nombre: "Vinos", icono: "wine_bar" },
    { nombre: "Espumantes y Champagne", icono: "celebration" },
    { nombre: "Whiskys", icono: "local_bar" },
    { nombre: "Rones", icono: "liquor" },
    { nombre: "Fernet y Aperitivos", icono: "nightlife" },
    { nombre: "Otros Destilados y Licores", icono: "liquor" },
    { nombre: "Gaseosas", icono: "local_drink" },
    { nombre: "Energizantes", icono: "bolt" }
  ],

  // Prefijo para guardar el carrito en el navegador. No hace falta tocarlo.
  claveGuardado: "festejos"
};
