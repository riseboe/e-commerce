// Festejos de mi tienda — Configuración general de la tienda
// Editá este archivo para cambiar WhatsApp, zonas de entrega y categorías.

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

  // Zonas y franjas de entrega que puede elegir el cliente.
  zonas: [
    "Pocitos · Hoy 16–18 h",
    "La Blanqueada · Hoy 18–20 h",
    "Cordón · Mañana 09–11 h",
    "Parque Rodó · Mañana 11–13 h"
  ],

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
