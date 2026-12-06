// MercadoFresco — Catálogo de productos
// Para agregar un producto, copiá un bloque { ... } y cambiá los datos. Es el único archivo que necesitás editar.
//
// Campos:
//   id              (obligatorio) Único para cada producto, sin espacios. Ej: "yogur-griego-500"
//   nombre          (obligatorio) Nombre que ve el cliente.
//   marca           Marca o proveedor. Opcional.
//   categoria       (obligatorio) Debe coincidir EXACTO con una categoría de config.js.
//   precio          (obligatorio) Número, sin signo ni puntos. Ej: 1450
//   precioAnterior  Precio antes del descuento. Si es mayor que "precio", se tacha y se muestra el -% automáticamente.
//   etiqueta        Texto del sello de oferta (ej: "2x1", "Oferta"). Si lo ponés, reemplaza al -% automático.
//   oferta          true si debe aparecer en la categoría "Ofertas".
//   combo           true para mostrarlo en la sección "Ofertas Relámpago y Combos" de la portada.
//   alcohol         true si es una bebida alcohólica: muestra el aviso de venta a mayores de 18 años.
//   disponible      false para mostrarlo como "Sin stock". Si no lo ponés, se considera disponible.
//   imagen          URL o ruta de la foto. Ej: "img/yogur.jpg". Si falta o no carga, se muestra una imagen genérica.

window.PRODUCTOS = [
  // ---------- Combos y ofertas relámpago ----------
  {
    id: "combo-1",
    nombre: "Bolsón Estación 5 kg (Frutas y Verduras)",
    marca: "Huerta Directa",
    categoria: "Frutas y Verduras",
    precio: 3200,
    precioAnterior: 4267,
    oferta: true,
    combo: true,
    imagen: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: "combo-2",
    nombre: "Pack Desayuno: Pan Masa Madre + Café",
    marca: "Panadería Central",
    categoria: "Panadería",
    precio: 2450,
    etiqueta: "2x1",
    oferta: true,
    combo: true,
    imagen: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: "combo-3",
    nombre: "Pack x6 Jugos Naturales Exprimidos 1 L",
    marca: "Pack Ahorro",
    categoria: "Bebidas",
    precio: 1890,
    precioAnterior: 2400,
    etiqueta: "Ahorrá $510",
    oferta: true,
    combo: true,
    imagen: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&w=400&q=80"
  },

  // ---------- Esenciales de la semana ----------
  {
    id: "prod-1",
    nombre: "Yogur Griego Natural Sin Azúcar 500 g",
    marca: "La Serenísima",
    categoria: "Lácteos y Frescos",
    precio: 1450,
    precioAnterior: 1706,
    oferta: true,
    imagen: "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=500&q=80"
  },
  {
    id: "prod-2",
    nombre: "Huevos Colorados de Campo Maple x12 u.",
    marca: "Granja del Sol",
    categoria: "Lácteos y Frescos",
    precio: 980,
    imagen: "https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?auto=format&fit=crop&w=500&q=80"
  },
  {
    id: "prod-3",
    nombre: "Palta Hass Seleccionada (Bandeja 500 g)",
    marca: "Huerta Fresca",
    categoria: "Frutas y Verduras",
    precio: 1120,
    etiqueta: "Oferta",
    oferta: true,
    imagen: "https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?auto=format&fit=crop&w=500&q=80"
  },
  {
    id: "prod-4",
    nombre: "Aceite de Oliva Virgen Extra Botella 500 ml",
    marca: "Olivos del Sur",
    categoria: "Almacén",
    precio: 1690,
    imagen: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&w=500&q=80"
  },

  // ---------- Bebidas alcohólicas (EJEMPLOS: reemplazalos por tus productos y fotos reales) ----------
  {
    id: "alc-1",
    nombre: "Vino Tinto Tannat Reserva 750 ml",
    marca: "Bodega del Sur",
    categoria: "Bebidas Alcohólicas",
    alcohol: true,
    precio: 690
  },
  {
    id: "alc-2",
    nombre: "Cerveza Rubia Lager Pack x6 Lata 473 ml",
    marca: "Cervecería Costa",
    categoria: "Bebidas Alcohólicas",
    alcohol: true,
    precio: 540
  },
  {
    id: "alc-3",
    nombre: "Espumante Brut Nature 750 ml",
    marca: "Bodega del Sur",
    categoria: "Bebidas Alcohólicas",
    alcohol: true,
    precio: 850
  },
  {
    id: "alc-4",
    nombre: "Gin Premium Botella 700 ml",
    marca: "Destilería Rambla",
    categoria: "Bebidas Alcohólicas",
    alcohol: true,
    precio: 1890
  }
];
